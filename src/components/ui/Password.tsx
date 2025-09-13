import React, { useState } from "react"
import { cn } from "@/lib/utils"
import { Eye, EyeOff } from "lucide-react"

export const Password = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
    ({ className, ...props }, ref) => {
        const [show, setShow] = useState(false)
        return (
            <div className="relative">
                <input
                    ref={ref}
                    type={show ? "text" : "password"}
                    className={cn(
                        "w-full bg-gray-100 dark:bg-gray-800 rounded-xl border-0 focus:ring-2 focus:ring-teal-400 placeholder-gray-400 dark:placeholder-gray-500 px-4 py-2 pr-10",
                        className
                    )}
                    {...props}
                />
                <button
                    type="button"
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                    onClick={() => setShow(!show)}
                >
                    {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
            </div>
        )
    }
)

Password.displayName = "Password"
