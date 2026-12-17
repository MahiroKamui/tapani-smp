import { Suspense } from "react"
import Link from "next/link"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { ArrowUpRight, Compass, Images as ImagesIcon, MessagesSquare } from "lucide-react"
import { auth } from "@/lib/auth"
import { isDashboardAdmin } from "@/lib/admin"
import { isRconConfigured } from "@/lib/rcon"
import { ServerStatusCard } from "./components/ServerStatus"
import { ChatFeed } from "./components/ChatFeed"
import { MembersCard } from "./components/Members"
import { LogoutButton } from "./components/LogoutButton"
import { ConsoleCard } from "./components/ConsoleCard"

const DISCORD_URL = "https://discord.gg/VXZWeAq5Nq"

export default function DashboardPage() {
    return (
        <div className="flex flex-1 flex-col bg-zinc-950 font-sans text-white">
            <main className="mx-auto w-full max-w-6xl px-4 py-10">
                <Suspense fallback={<DashboardSkeleton />}>
                    <Dashboard />
                </Suspense>
            </main>
        </div>
    )
}

async function Dashboard() {
    const session = await auth.api.getSession({ headers: await headers() })
    if (!session) {
        redirect("/login")
    }

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-4">
                <div>
                    <h1 className="text-3xl font-semibold">Dashboard</h1>
                    <p className="text-sm text-zinc-400">
                        Welcome back, <span className="text-green-400">{session.user.name}</span>
                    </p>
                </div>
                <div className="ml-auto">
                    <LogoutButton />
                </div>
            </div>

            <div className="grid gap-5 lg:grid-cols-3">
                <div className="lg:col-span-2">
                    <ServerStatusCard />
                </div>

                <MembersCard />

                <div className="lg:col-span-2">
                    <ChatFeed />
                </div>

                <section className="flex flex-col gap-3 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
                    <h2 className="text-lg font-medium">Quick links</h2>

                    <a
                        href={DISCORD_URL}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-3 rounded-lg border border-zinc-800 bg-zinc-950/60 px-4 py-3 text-sm text-zinc-200 transition hover:border-green-500/50 hover:text-green-400"
                    >
                        <MessagesSquare className="size-4" />
                        Join the Discord
                        <ArrowUpRight className="ml-auto size-4 text-zinc-500" />
                    </a>

                    <Link
                        href="/"
                        className="flex items-center gap-3 rounded-lg border border-zinc-800 bg-zinc-950/60 px-4 py-3 text-sm text-zinc-200 transition hover:border-green-500/50 hover:text-green-400"
                    >
                        <ImagesIcon className="size-4" />
                        Build gallery
                    </Link>

                    <Link
                        href="/details"
                        className="flex items-center gap-3 rounded-lg border border-zinc-800 bg-zinc-950/60 px-4 py-3 text-sm text-zinc-200 transition hover:border-green-500/50 hover:text-green-400"
                    >
                        <Compass className="size-4" />
                        How to join the server
                    </Link>
                </section>

                {isDashboardAdmin(session.user) && (
                    <div className="lg:col-span-3">
                        <ConsoleCard configured={isRconConfigured()} />
                    </div>
                )}
            </div>
        </div>
    )
}

function DashboardSkeleton() {
    return (
        <div className="flex animate-pulse flex-col gap-6">
            <div className="h-12 w-48 rounded-lg bg-zinc-800" />
            <div className="grid gap-5 lg:grid-cols-3">
                <div className="h-80 rounded-2xl bg-zinc-900 lg:col-span-2" />
                <div className="h-80 rounded-2xl bg-zinc-900" />
                <div className="h-64 rounded-2xl bg-zinc-900 lg:col-span-2" />
                <div className="h-64 rounded-2xl bg-zinc-900" />
            </div>
        </div>
    )
}
