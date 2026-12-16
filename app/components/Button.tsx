"use client"
import { useRouter } from "next/navigation"

export function Button1({ title, redirect, textStyle, buttonStyle, newTab }:
        { title: string, redirect?: string, textStyle?: string, buttonStyle?: string, newTab?: boolean }) {
    const router = useRouter()
    return (
        <div
            className={"flex flex-row pt-2 hover:brightness-85  " + (buttonStyle?buttonStyle:"")}
            onClick={() => {
                if(redirect == undefined) return;
                if(newTab) {
                    window.open('https://discord.gg/VXZWeAq5Nq', '_blank')
                    return
                }
                router.push(redirect);
            }}
        >
            <div className={"" + (textStyle?textStyle:"")} >
                {title}
            </div>
        </div>
    )
}