'use client'
import { Field } from 'formik'
import { useState } from 'react'
import LayoutField from './LayoutField'
import { cn } from '@/utilities/functions'
type TextFieldProps = {
  name: string
  type?: string
  hasError?: boolean
  className?: string
  label: string
  unit?: string
  placeholder?: string
  isPassword?: boolean
  required?: boolean
  [props: string]: any
  disabled?: boolean
}
export default function TextField({
  name,
  type = 'text',
  className,
  label,
  unit,
  isPassword,
  required = false,
  disabled = false,
  hasError = false,
  ...props
}: TextFieldProps) {
  return (
    <LayoutField required={required} label={label} name={name} key={props.key}>
      <Field
        name={name}
        type={type ?? 'text'}
        {...props}
        disabled={disabled}
        className={cn(
          'w-full rounded-lg border px-3 py-2 transition-all',
          className,
          { 'border-danger-500': hasError },
        )}
      />
    </LayoutField>
  )
}
