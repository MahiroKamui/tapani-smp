"use client"

import { useRouter } from "next/navigation"
import { LogOut } from "lucide-react"
import { authClient } from "@/lib/auth-client"

export function LogoutButton() {
    const router = useRouter()

    async function logout() {
        await authClient.signOut()
        router.push("/")
        router.refresh()
    }

    return (
        <button
            type="button"
            onClick={logout}
            className="flex cursor-pointer items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-300 transition hover:border-red-500/50 hover:text-red-400"
        >
            <LogOut className="size-4" />
            Sign out
        </button>
    )
}
