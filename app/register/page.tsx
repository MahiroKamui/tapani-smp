"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { authClient } from "@/lib/auth-client"
import { AuthButton, AuthField, AuthShell } from "@/app/components/AuthShell"

export default function Register() {
    const router = useRouter()
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [pending, setPending] = useState(false)

    const register = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (pending) return
        setPending(true)

        const { error } = await authClient.signUp.email({
            name,
            email,
            password,
        })

        if (error) {
            alert(error.message)
            setPending(false)
            return
        }

        router.push("/")
        router.refresh()
    }

    return (
        <AuthShell
            title="Join TapaniSMP"
            subtitle="Create an account and start building with us"
            footer={
                <>
                    Already have an account?{" "}
                    <Link href="/login" className="font-medium text-green-400 transition hover:text-green-300">
                        Log in
                    </Link>
                </>
            }
        >
            <form onSubmit={register} className="flex flex-col gap-5">
                <AuthField
                    label="Username"
                    type="text"
                    autoComplete="nickname"
                    placeholder="Your minecraft name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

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
                    autoComplete="new-password"
                    placeholder="At least 8 characters"
                    minLength={8}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <div className="pt-2">
                    <AuthButton pending={pending}>
                        {pending ? "Creating account..." : "Create account"}
                    </AuthButton>
                </div>
            </form>
        </AuthShell>
    )
}
