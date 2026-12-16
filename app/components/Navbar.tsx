import { Suspense } from "react"
import { headers } from "next/headers"
import { Button1 } from "@/app/components/Button"
import { auth } from "@/lib/auth"


export function Navbar() {
    return (
        <div className="flex w-full pl-4 h-20 bg-zinc-800 items-center **:justify-center ">
            <div>
                <Button1 title={"TapaniSMP"}
                         buttonStyle="w-fit px-5 bg-green-500 h-16 rounded-4xl "
                         textStyle="text-white text-4xl "
                         redirect={"/"}
                />
            </div>
            <div className="flex ml-auto px-4 justify-end gap-4 ">
                <Button1 title={"How to join?"}
                         buttonStyle="w-fit px-5 bg-green-500 h-16 rounded-4xl "
                         textStyle="text-white text-4xl "
                         redirect={"/details"}
                />
                <Suspense fallback={<div className="h-16 w-28 animate-pulse rounded-4xl bg-zinc-700" />}>
                    <SessionButton />
                </Suspense>

            </div>

        </div>
    )
}

async function SessionButton() {
    const session = await auth.api.getSession({ headers: await headers() })

    return session ? (
        <Button1 title={"Dashboard"}
                 buttonStyle="w-fit px-5 bg-green-500 h-16 rounded-4xl "
                 textStyle="text-white text-4xl "
                 redirect={"/dashboard"}

        />
    ) : (
        <Button1 title={"Login"}
                 buttonStyle="w-fit px-5 bg-green-500 h-16 rounded-4xl "
                 textStyle="text-white text-4xl "
                 redirect={"/login"}
        />
    )
}
