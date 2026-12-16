import {Button1} from "@/app/components/Button";


export default function Details() {
    return (
        <div className="flex flex-col flex-1 bg-zinc-950 font-sans text-white ">
            <div className="flex flex-col items-center m-40 ">
                Join our discord server for information on how to join the minecraft server
                <Button1 title={"Join the server"}
                         buttonStyle="bg-green-600 hover:bg-green-800 w-fit p-4"
                         textStyle=""
                         redirect={"https://discord.gg/VXZWeAq5Nq"} newTab={true}

                />
            </div>

        </div>
    )
    // https://discord.gg/VXZWeAq5Nq
}