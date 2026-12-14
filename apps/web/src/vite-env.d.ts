/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Base URL of the Code Connect API. Defaults to `/api`, proxied by Vite. */
  readonly VITE_API_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
