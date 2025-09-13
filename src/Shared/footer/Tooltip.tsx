"use client"

import {  useState, type ReactNode } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface TooltipProps {
    content: ReactNode      // Tooltip text or element
    children: ReactNode      // Wrapped element
    position?: "top" | "bottom" | "left" | "right"  // Tooltip position
    delay?: number           // Hover delay in ms
}

export default function Tooltip({
    content,
    children,
    position = "top",
    delay = 100,
}: TooltipProps) {
    const [visible, setVisible] = useState(false)

    // Position classes for Tailwind
    let translateClass = ""
    switch (position) {
        case "top":
            translateClass = "-translate-y-2 bottom-full left-1/2 -translate-x-1/2 mb-2"
            break
        case "bottom":
            translateClass = "translate-y-2 top-full left-1/2 -translate-x-1/2 mt-2"
            break
        case "left":
            translateClass = "-translate-x-2 right-full top-1/2 -translate-y-1/2 mr-2"
            break
        case "right":
            translateClass = "translate-x-2 left-full top-1/2 -translate-y-1/2 ml-2"
            break
    }

    return (
        <div
            className="relative inline-block"
            onMouseEnter={() => setTimeout(() => setVisible(true), delay)}
            onMouseLeave={() => setVisible(false)}
        >
            {children}
            <AnimatePresence>
                {visible && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.85 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        className={`absolute z-50 px-2 py-1 bg-gray-800 text-white text-xs rounded shadow-lg whitespace-nowrap ${translateClass}`}
                    >
                        {content}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
