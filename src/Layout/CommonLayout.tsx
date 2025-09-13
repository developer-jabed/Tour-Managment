import Footer from "@/Shared/footer/Footer"
import Navbar from "@/Shared/Navbar/Navbar"
import type { ReactNode } from "react"

interface IProps {
    children: ReactNode
}
export default function CommonLayout({ children }: IProps) {
    return (
        <div>
            <Navbar></Navbar>
            {children}
            <Footer></Footer>
        </div>
    )
}
