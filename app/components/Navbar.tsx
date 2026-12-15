import {Button1} from "@/app/components/Button";


export function Navbar() {
    return (
        <div className="flex w-full pl-4 h-20 bg-zinc-800 items-center **:justify-center ">
            <div>
                <Button1 title={"TapaniSMP"}
                         buttonStyle="w-fit px-5 bg-green-500 h-16 rounded-4xl "
                         textStyle="text-black "
                         redirect={"/"}
                />
            </div>
            <div className="flex ml-auto px-4 justify-end">
                <Button1 title={"Login"}
                    buttonStyle="w-fit px-5 bg-green-500 h-16 rounded-4xl "
                         textStyle="text-black "
                         redirect={"/login"}
                />
            </div>

        </div>
    )
}