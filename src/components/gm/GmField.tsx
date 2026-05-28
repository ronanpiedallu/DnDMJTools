import type { ReactNode } from 'react'

export function GmField({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-[10px] font-semibold uppercase tracking-wide text-purple-400">
        {label}
      </span>
      {children}
    </label>
  )
}

export function GmInput({
  className = '',
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={`w-full rounded-lg border border-purple-500/40 bg-black/40 px-2 py-1.5 text-sm text-purple-50 outline-none focus:border-cyan-400/60 ${className}`}
    />
  )
}

export function GmTextarea({
  className = '',
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={`w-full resize-y rounded-lg border border-purple-500/40 bg-black/40 px-2 py-1.5 text-sm text-purple-50 outline-none focus:border-cyan-400/60 ${className}`}
    />
  )
}

export function GmSelect({
  className = '',
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      className={`w-full rounded-lg border border-purple-500/40 bg-black/40 px-2 py-1.5 text-sm text-purple-50 outline-none focus:border-cyan-400/60 ${className}`}
    >
      {children}
    </select>
  )
}

export function GmButton({
  variant = 'primary',
  className = '',
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'danger' | 'ghost'
}) {
  const styles = {
    primary:
      'border-cyan-400/50 bg-cyan-500/15 text-cyan-100 hover:bg-cyan-500/25',
    danger: 'border-red-400/50 bg-red-500/15 text-red-200 hover:bg-red-500/25',
    ghost:
      'border-purple-500/30 bg-transparent text-purple-200 hover:bg-purple-500/15',
  }
  return (
    <button
      type="button"
      {...props}
      className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors disabled:opacity-40 ${styles[variant]} ${className}`}
    />
  )
}

export const linesToList = (text: string) =>
  text
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean)

export const listToLines = (list: string[]) => list.join('\n')
