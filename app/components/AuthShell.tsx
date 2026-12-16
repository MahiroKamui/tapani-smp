import type { InputHTMLAttributes, ReactNode } from "react"

export function AuthShell({
    title,
    subtitle,
    children,
    footer,
}: {
    title: string
    subtitle: string
    children: ReactNode
    footer: ReactNode
}) {
    return (
        <div className="flex flex-1 items-center justify-center bg-zinc-950 px-4 py-16 font-sans text-white">
            <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-zinc-900/60 p-8 shadow-2xl shadow-black/40">
                <div className="mb-1 flex justify-center">
                    <span className="h-1.5 w-12 rounded-full bg-green-500" />
                </div>
                <h1 className="mt-4 text-center text-3xl font-semibold">{title}</h1>
                <p className="mt-2 text-center text-sm text-zinc-400">{subtitle}</p>

                <div className="mt-8">{children}</div>

                <div className="mt-8 border-t border-zinc-800 pt-6 text-center text-sm text-zinc-400">
                    {footer}
                </div>
            </div>
        </div>
    )
}

export function AuthField({
    label,
    ...props
}: { label: string } & InputHTMLAttributes<HTMLInputElement>) {
    return (
        <label className="flex flex-col gap-1.5">
            <span className="text-sm font-medium text-zinc-300">{label}</span>
            <input
                {...props}
                className="rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 text-zinc-100 placeholder:text-zinc-600 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-500/20 hover:border-zinc-600"
            />
        </label>
    )
}

export function AuthButton({
    children,
    pending,
}: {
    children: ReactNode
    pending?: boolean
}) {
    return (
        <button
            type="submit"
            disabled={pending}
            className="w-full cursor-pointer rounded-full bg-green-500 px-6 py-2.5 font-medium text-white transition hover:bg-green-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
            {children}
        </button>
    )
}
