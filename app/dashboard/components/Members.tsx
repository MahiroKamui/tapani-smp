import { count, desc } from "drizzle-orm"
import { UserRound } from "lucide-react"
import { db } from "@/db"
import { user } from "@/db/schema"

const joinedFormat = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
})

export async function MembersCard() {
    const [totalRows, latest] = await Promise.all([
        db.select({ value: count() }).from(user),
        db
            .select({ id: user.id, name: user.name, createdAt: user.createdAt })
            .from(user)
            .orderBy(desc(user.createdAt))
            .limit(5),
    ])

    const total = totalRows[0]?.value ?? 0

    return (
        <section className="flex flex-col gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
            <div className="flex items-center gap-3">
                <UserRound className="size-5 text-green-400" />
                <h2 className="text-lg font-medium">Members</h2>
                <span className="ml-auto text-sm text-zinc-400">{total} registered</span>
            </div>

            {latest.length > 0 ? (
                <ul className="flex flex-col gap-2">
                    {latest.map((member) => (
                        <li
                            key={member.id}
                            className="flex items-center gap-3 rounded-lg border border-zinc-800 bg-zinc-950/60 px-3 py-2"
                        >
                            <span className="flex size-7 items-center justify-center rounded-full bg-green-500/20 text-xs font-bold text-green-400">
                                {member.name.charAt(0).toUpperCase()}
                            </span>
                            <span className="truncate text-sm text-zinc-200">{member.name}</span>
                            <span className="ml-auto shrink-0 text-xs text-zinc-500">
                                {joinedFormat.format(member.createdAt)}
                            </span>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="text-sm text-zinc-500">No members have registered yet.</p>
            )}

            <p className="text-xs text-zinc-500">Latest people to register on the site.</p>
        </section>
    )
}
