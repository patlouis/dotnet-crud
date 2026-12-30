import type { ButtonHTMLAttributes } from 'react'

const variantClasses = {
  primary: 'border-transparent bg-blue-600 text-white hover:bg-blue-700',
  secondary: 'border-gray-300 bg-white text-gray-900 hover:bg-gray-50',
  danger: 'border-gray-300 bg-white text-red-700 hover:bg-red-50',
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof variantClasses
}

// Defaults to type="button", so a button inside a form only submits it when you ask for type="submit".
export function Button({ variant = 'primary', type = 'button', className = '', ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={`cursor-pointer rounded-md border px-3.5 py-2 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${variantClasses[variant]} ${className}`}
      {...props}
    />
  )
}
