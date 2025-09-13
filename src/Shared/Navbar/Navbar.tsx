"use client"

import { useState } from "react"
import { NavLink } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import {
    Menu,
    X,
    Home,
    Map,
    DollarSign,
    Info,
    LogIn,
    Plane,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import Tooltip from "./Tooltip"
import { ModeToggle } from "@/Layout/modeTroggler"

const navigationLinks = [
    { to: "/", label: "Home", icon: Home, tooltip: "Go to Home" },
    { to: "/features", label: "Features", icon: Map, tooltip: "Check Features" },
    { to: "/login", label: "Pricing", icon: DollarSign, tooltip: "View Pricing" },
    { to: "/about", label: "About", icon: Info, tooltip: "About Us" },
]

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false)

    return (
        <header className="border-b bg-white/90 backdrop-blur-md dark:bg-gray-900/80 sticky top-0 z-50">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
                {/* Logo */}
                <Tooltip content="TravelGo Home" position="bottom">
                    <a href="/" className="flex items-center gap-2 font-bold text-teal-600">
                        <Plane className="h-6 w-6" />
                        <span className="text-lg">TravelGo</span>
                    </a>
                </Tooltip>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-6">
                    {navigationLinks.map(({ to, label, icon: Icon, tooltip }) => (
                        <NavLink key={to} to={to}>
                            {({ isActive }) => {
                                const iconScale = isActive ? 1.3 : 1
                                const iconFill = isActive ? "#0d9488" : "none"
                                return (
                                    <Tooltip content={tooltip} position="bottom">
                                        <div
                                            className={`flex items-center gap-1 text-sm font-medium transition-colors ${isActive
                                                    ? "text-teal-600 border-b-2 border-teal-600"
                                                    : "text-gray-600 hover:text-teal-500"
                                                }`}
                                        >
                                            <motion.span
                                                animate={{ scale: iconScale }}
                                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                            >
                                                <Icon className="h-4 w-4" fill={iconFill} stroke="currentColor" />
                                            </motion.span>
                                            {label}
                                        </div>
                                    </Tooltip>
                                )
                            }}
                        </NavLink>
                    ))}
                </nav>

                {/* Right buttons */}
                <div className="hidden md:flex items-center gap-3">
                    <Tooltip content="Toggle Light / Dark Mode" position="bottom">
                        <ModeToggle />
                    </Tooltip>

                    <Tooltip content="Sign In to your account" position="bottom">
                        <Button
                            asChild
                            variant="outline"
                            className="relative px-5 py-2 rounded-xl font-medium text-teal-600 border-2 border-teal-500 overflow-hidden"
                        >
                            <NavLink to="/signin" className="relative z-10 flex items-center gap-2">
                                <LogIn className="h-4 w-4" />
                                Sign In
                            </NavLink>
                        </Button>
                    </Tooltip>

                    <Tooltip content="Get Started with TravelGo" position="bottom">
                        <Button
                            asChild
                            className="relative px-5 py-2 rounded-xl text-white font-medium overflow-hidden
                         bg-gradient-to-r from-teal-400 via-sky-500 to-cyan-400
                         animate-[gradient_5s_linear_infinite] shadow-lg hover:shadow-xl hover:scale-105 transition-transform duration-300"
                        >
                            <NavLink to="/get-started" className="relative z-10 flex items-center gap-2">
                                <Plane className="h-4 w-4" />
                                Get Started
                            </NavLink>
                        </Button>
                    </Tooltip>
                </div>

                {/* Mobile menu button */}
                <Tooltip content={mobileOpen ? "Close Menu" : "Open Menu"} position="bottom">
                    <button
                        className="md:hidden rounded-md p-2 hover:bg-gray-100 dark:hover:bg-gray-800"
                        onClick={() => setMobileOpen(!mobileOpen)}
                    >
                        {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </Tooltip>
            </div>

            {/* Mobile dropdown menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        key="mobile-menu"
                        initial={{ opacity: 0, y: -15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        transition={{ type: "spring", stiffness: 300, damping: 25 }}
                        className="md:hidden border-t bg-white dark:bg-gray-900 px-4 py-3 space-y-3 rounded-b-xl shadow-lg"
                    >
                        {navigationLinks.map(({ to, label, icon: Icon, tooltip }) => (
                            <NavLink key={to} to={to} onClick={() => setMobileOpen(false)}>
                                {({ isActive }) => {
                                    const iconScale = isActive ? 1.3 : 1
                                    const iconFill = isActive ? "#0d9488" : "none"
                                    return (
                                        <Tooltip content={tooltip} position="right">
                                            <motion.div
                                                className={`flex items-center gap-2 rounded-md px-2 py-2 text-sm font-medium ${isActive
                                                        ? "bg-teal-50 text-teal-600 dark:bg-teal-900/30"
                                                        : "text-gray-700 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-800"
                                                    }`}
                                                whileHover={{ scale: 1.05 }}
                                            >
                                                <motion.span
                                                    animate={{ scale: iconScale }}
                                                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                                >
                                                    <Icon className="h-4 w-4 stroke-current" fill={iconFill} />
                                                </motion.span>
                                                {label}
                                            </motion.div>
                                        </Tooltip>
                                    )
                                }}
                            </NavLink>
                        ))}

                        {/* Mobile Buttons */}
                        <div className="flex flex-col gap-2 pt-2 border-t">
                            <Tooltip content="Sign In to your account" position="bottom">
                                <Button
                                    asChild
                                    variant="outline"
                                    className="relative px-5 py-2 rounded-xl font-medium text-teal-600 border-2 border-teal-500 overflow-hidden"
                                >
                                    <NavLink to="/signin" className="relative z-10 flex items-center gap-2">
                                        <LogIn className="h-4 w-4" />
                                        Sign In
                                    </NavLink>
                                </Button>
                            </Tooltip>

                            <Tooltip content="Toggle Light / Dark Mode" position="bottom">
                                <ModeToggle />
                            </Tooltip>

                            <Tooltip content="Get Started with TravelGo" position="bottom">
                                <Button
                                    asChild
                                    className="relative px-5 py-2 rounded-xl text-white font-medium overflow-hidden
                             bg-gradient-to-r from-teal-400 via-sky-500 to-cyan-400
                             animate-[gradient_5s_linear_infinite] shadow-lg hover:shadow-xl hover:scale-105 transition-transform duration-300"
                                >
                                    <NavLink to="/get-started" className="relative z-10 flex items-center gap-2">
                                        <Plane className="h-4 w-4" />
                                        Get Started
                                    </NavLink>
                                </Button>
                            </Tooltip>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    )
}
