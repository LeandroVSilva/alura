import type { ComponentProps } from 'react'
import { Checkbox } from '../../atoms/Checkbox'

type CheckboxFieldProps = ComponentProps<typeof Checkbox> & {
  label: string
}

export function CheckboxField({ label, className = '', ...checkboxProps }: CheckboxFieldProps) {
  return (
    <label className={`inline-flex cursor-pointer items-center gap-2 text-base text-cinza-medio ${className}`}>
      <Checkbox {...checkboxProps} />
      {label}
    </label>
  )
}
