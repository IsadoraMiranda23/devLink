import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {}

export function Input(props: InputProps) {
    return (
        <input 
            className="w-full h-9 rounded-md px-2 mb-3 bg-white text-black border border-gray-300 focus:outline-none focus:border-blue-500"
            {...props}
        />
    )
}