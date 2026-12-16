"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { authClient } from "@/lib/auth-client"
import { AuthButton, AuthField, AuthShell } from "@/app/components/AuthShell"

export default function Login() {
    const router = useRouter()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [pending, setPending] = useState(false)

    const login = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (pending) return
        setPending(true)

        await authClient.signIn.email(
            {
                email,
                password,
                rememberMe: true,
            },
            {
                onRequest: () => console.log("One second..."),

                onSuccess: () => router.push("/"),

                onError: (ctx) => {
                    alert(ctx.error.message)
                    setPending(false)
                },
            }
        )
    }

    return (
        <AuthShell
            title="Welcome back"
            subtitle="Log in to your TapaniSMP account"
            footer={
                <>
                    New here?{" "}
                    <Link href="/register" className="font-medium text-green-400 transition hover:text-green-300">
                        Create an account
                    </Link>
                </>
            }
        >
            <form onSubmit={login} className="flex flex-col gap-5">
                <AuthField
                    label="Email"
                    type="email"
                    autoComplete="email"
                    placeholder="example@eg.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <AuthField
                    label="Password"
                    type="password"
                    autoComplete="current-password"
                    placeholder="Don't put 'password'"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <div className="pt-2">
                    <AuthButton pending={pending}>
                        {pending ? "Logging in..." : "Log in"}
                    </AuthButton>
                </div>
            </form>
        </AuthShell>
    )
}
