# Página de Login — Code Connect (apps/web)

## Contexto
O app web (React 19 + Vite 8 + Tailwind v4 + Vitest) tem só um `App` placeholder e um atom `Button`. Vamos criar a página de Login conforme o layout anexado, usando atomic design (pastas `atoms/molecules/organisms/templates/pages` já existem). A página de Cadastro vem a seguir com o mesmo layout (banner diferente, formulário diferente), então o layout vira um **template** parametrizável e as partes comuns (social login, rodapé "ainda não tem conta?") ficam em organisms/molecules reutilizáveis.

Decisão do usuário: adicionar **react-router**.

## Observações sobre os assets
- `public/banner-login.png` (407×636) já contém o logo "code connect" — não renderizar logo separado.
- `public/github.png` (33×32) é só o ícone.
- `public/gmail.png` (66×102) tem o "G" **e o texto "Gmail" embutido**. Para os dois botões ficarem iguais (ícone 32px + rótulo em texto), o `<img>` do Gmail usa `object-cover object-top` num quadrado, cortando o texto da imagem; o rótulo vem do componente.

## Design tokens (`src/index.css`, `@theme` do Tailwind v4)
- Fonte **Prompt** (Google Fonts, pesos 400/600) via `<link>` no `index.html`; `--font-sans: "Prompt", sans-serif`.
- Cores: `--color-page: #00090E` (fundo), `--color-surface: #171D1F` (card), `--color-primary: #81FE88` (verde), `--color-input: #888888`, `--color-text: #E1E1E1`, `--color-muted: #BCBCBC`, `--color-dark: #132E35` (texto do botão).
- `index.html`: `lang="pt-BR"`, `<title>Code Connect</title>`.

## Componentes
Cada um em `src/components/<nível>/<Nome>/{Nome.tsx, index.ts, Nome.test.tsx}`, seguindo o padrão do `Button` existente (props estendem os atributos HTML nativos, `className` mesclável).

**Atoms**
- `Button` (atualizar): verde `bg-primary`, texto `text-dark`, `font-semibold`, aceita `icon` opcional à direita e `fullWidth`. Manter o teste existente.
- `Heading`: `level` (1/2) → `h1` "Login" grande, subtítulo como `p` estilizado.
- `Label`, `Input` (fundo cinza, `rounded`, placeholder), `Checkbox` (borda arredondada, check verde via `accent-primary` ou SVG).
- `TextLink`: wrapper do `Link` do react-router com variantes `underline` (Esqueci a senha) e `primary` (verde, Crie seu cadastro).
- `Icon`: SVGs inline `arrow-right` e `clipboard` (`aria-hidden`).

**Molecules**
- `FormField`: `Label` + `Input` ligados por `id` (`useId`). Reusado no cadastro (nome, email, senha).
- `CheckboxField`: `Checkbox` + texto "Lembrar-me".
- `TextDivider`: linha — texto — linha ("ou entre com outras contas").
- `SocialLoginButton`: `{ iconSrc, label, onClick }` → botão com imagem 32px + rótulo.
- `AuthPrompt`: `{ question, linkText, to, icon }` → "Ainda não tem conta?" / "Crie seu cadastro!" (no cadastro vira "Já tem conta? Faça seu login!").

**Organisms**
- `LoginForm`: estado controlado (`email`, `password`, `remember`), `FormField`×2, linha Lembrar-me / Esqueci a senha, botão "Login →". Prop `onSubmit(data)`; campos `required`.
- `SocialLogin`: `TextDivider` + GitHub + Gmail. Prop `onProviderClick(provider)`. Reusado no cadastro.

**Templates**
- `AuthLayout`: `{ bannerSrc, bannerAlt, title, subtitle, children, footer }`. Fundo `bg-page`, card `bg-surface rounded-3xl` centralizado (máx ~1000px), grid de 2 colunas: banner à esquerda (`object-cover`, oculto abaixo de `md`), à direita título + subtítulo + `children` (formulário) + `footer`. Login e Cadastro só trocam banner/textos/children.

**Pages**
- `src/pages/LoginPage/LoginPage.tsx`: `AuthLayout` com `/banner-login.png`, "Login", "Boas-vindas! Faça seu login.", `<LoginForm>`, `<SocialLogin>`, `<AuthPrompt to="/cadastro">`. Handlers só fazem `console.info` por ora (sem API ainda) — marcar com TODO.

## Roteamento
- `pnpm --filter web add react-router` (v7).
- `src/routes.tsx`: `createBrowserRouter` com `/` → `<Navigate to="/login" replace />`, `/login` → `LoginPage`. `/cadastro` fica para a próxima etapa.
- `App.tsx` passa a renderizar `<RouterProvider router={router} />`.
- Testes de componentes que usam `TextLink` envolvem em `MemoryRouter` (helper `renderWithRouter` em `src/test/utils.tsx`).

## Arquivos alterados/criados (principais)
- `apps/web/package.json` (react-router), `index.html`, `src/index.css`, `src/App.tsx`, `src/App.test.tsx` (agora verifica que `/` mostra o heading "Login")
- `src/routes.tsx`, `src/test/utils.tsx`
- `src/components/atoms/{Button,Heading,Label,Input,Checkbox,TextLink,Icon}/`
- `src/components/molecules/{FormField,CheckboxField,TextDivider,SocialLoginButton,AuthPrompt}/`
- `src/components/organisms/{LoginForm,SocialLogin}/`
- `src/components/templates/AuthLayout/`
- `src/pages/LoginPage/`
- remover os `.gitkeep` das pastas que passarem a ter conteúdo

## Testes (Vitest + Testing Library)
- Atoms/molecules: renderização e acessibilidade básica (label associado ao input, link com `href` correto).
- `LoginForm`: digitar email/senha, marcar Lembrar-me, enviar → `onSubmit` chamado com `{ email, password, remember: true }`.
- `SocialLogin`: clicar em GitHub/Gmail → `onProviderClick('github'|'gmail')`.
- `AuthLayout`: renderiza banner (alt), título, subtítulo, children e footer.
- `App`: rota `/` redireciona e mostra "Login".

## Verificação
1. `pnpm --filter web test` — todos passam.
2. `pnpm --filter web lint` e `pnpm --filter web build` (tsc + vite) sem erros.
3. `pnpm dev:web`, abrir `http://localhost:5173/` → redireciona para `/login`; comparar visualmente com o layout (cores, fonte Prompt, ícones GitHub/Gmail alinhados, botão verde com seta), testar em largura mobile (banner oculto, formulário ocupando a largura).
