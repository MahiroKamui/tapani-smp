"use client"
import { useRouter } from "next/navigation"

export function Button1({ title, redirect, textStyle, buttonStyle }:
        { title: string, redirect?: string, textStyle?: string, buttonStyle?: string }) {
    const router = useRouter()
    return (
        <div
            className={"flex flex-row pt-2 hover:brightness-85  " + (buttonStyle?buttonStyle:"")}
            onClick={() => {
                if(redirect != undefined) router.push(redirect);
            }}
        >
            <div className={"text-4xl " + (textStyle?textStyle:"")} >
                {title}
            </div>
        </div>
    )
}