"use client"

import { motion } from "framer-motion"
import {
    Home,
    Map,
    DollarSign,
    Info,
    Plane,
    Facebook,
    Twitter,
    Instagram,
    Linkedin,
} from "lucide-react"
import { NavLink } from "react-router-dom"
import { Button } from "@/components/ui/button"

const footerLinks = [
    { to: "/", label: "Home", icon: Home },
    { to: "/features", label: "Features", icon: Map },
    { to: "/pricing", label: "Pricing", icon: DollarSign },
    { to: "/about", label: "About", icon: Info },
]

const socialLinks = [
    { href: "https://facebook.com", icon: Facebook },
    { href: "https://twitter.com", icon: Twitter },
    { href: "https://instagram.com", icon: Instagram },
    { href: "https://linkedin.com", icon: Linkedin },
]

export default function Footer() {
    return (
        <footer className="bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300 pt-10">
            <div className="mx-auto max-w-7xl px-4 md:px-6 flex flex-col md:flex-row justify-between gap-8">
                {/* Logo & Description */}
                <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-2 font-bold text-teal-600 text-lg">
                        <Plane className="h-6 w-6" />
                        TravelGo
                    </div>
                    <p className="text-sm max-w-xs">
                        Explore the world with us! Plan your perfect trip, find best deals, and travel with comfort.
                    </p>
                    <div className="flex items-center gap-3 mt-2">
                        {socialLinks.map(({ href, icon: Icon }) => (
                            <a
                                key={href}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-teal-500 transition-colors"
                            >
                                <Icon className="h-5 w-5" />
                            </a>
                        ))}
                    </div>
                </div>

                {/* Navigation Links */}
                <div className="flex flex-col gap-2">
                    <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Quick Links</h4>
                    {footerLinks.map(({ to, label, icon: Icon }) => (
                        <NavLink key={to} to={to} className={({ isActive }) => `flex items-center gap-2 text-sm transition-colors ${isActive ? "text-teal-600 font-semibold" : "hover:text-teal-500"
                            }`}>
                            {({ isActive }) => {
                                const iconScale = isActive ? 1.3 : 1
                                const iconFill = isActive ? "#0d9488" : "none"
                                return (
                                    <>
                                        <motion.span
                                            animate={{ scale: iconScale }}
                                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                        >
                                            <Icon className="h-4 w-4 stroke-current" fill={iconFill} />
                                        </motion.span>
                                        {label}
                                    </>
                                )
                            }}
                        </NavLink>
                    ))}
                </div>

                {/* Newsletter / CTA */}
                <div className="flex flex-col gap-3">
                    <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Subscribe</h4>
                    <p className="text-sm">Join our newsletter for latest travel deals!</p>
                    <div className="flex flex-col sm:flex-row gap-2 mt-2">
                        <input
                            type="email"
                            placeholder="Your email"
                            className="px-3 py-2 rounded-xl border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-teal-400 w-full sm:w-auto"
                        />
                        <Button
                            className="relative px-5 py-2 rounded-xl text-white font-medium overflow-hidden
                         bg-gradient-to-r from-teal-400 via-sky-500 to-cyan-400
                         animate-[gradient_5s_linear_infinite] shadow-lg hover:shadow-xl w-full sm:w-auto"
                        >
                            Subscribe
                        </Button>
                    </div>
                </div>
            </div>

            <div className="border-t border-gray-300 dark:border-gray-700 mt-10 py-4 text-center text-sm">
                &copy; {new Date().getFullYear()} TravelGo. All rights reserved.
            </div>
        </footer>
    )
}
