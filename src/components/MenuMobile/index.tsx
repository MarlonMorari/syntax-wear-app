import IconMenu from "@/assets/images/icone-menu.png"
import { Link } from "@tanstack/react-router"
import { useState } from "react"
import { FaRegUserCircle } from "react-icons/fa"
import type { NavLink } from "../Header"
import { IoMdClose } from "react-icons/io"

interface MenuMobileProps {
    navLinks: NavLink[]
}

export const MenuMobile = ({ navLinks }: MenuMobileProps) => {

    const [menuIsOpen, setMenuIsOpen] = useState<boolean>(false)

    return (
        <>
            <button className="cursor-pointer" onClick={() => setMenuIsOpen(!menuIsOpen)}>
                <img src={IconMenu} alt="icone menu" />
            </button>

            <div className={`${menuIsOpen ? 'w-full bg-black/70 visible' : 'bg-transparent invisible'} fixed top-0 bottom-0 left-0 right-0 z-30`}
                onClick={() => setMenuIsOpen(!menuIsOpen)}>

                <div className={`${menuIsOpen ? 'translate-x-0' : '-translate-x-full'} absolute top-0 bottom-0 bg-white pt-6 transition-all duration-500 ease-in-out w-75`} onClick={(e) => e.stopPropagation()}>

                    <header className="bg-black text-white py-5 px-5">
                        <nav className="flex justify-between">
                            <Link to="/sign-in" className="flex items-center gap-3">
                                <FaRegUserCircle className="h-6 w-6" />
                                <p>Olá! Faça seu login</p>
                            </Link>
                            <IoMdClose className="cursor-pointer text-2xl" onClick={() => setMenuIsOpen(!menuIsOpen)} />
                        </nav>
                    </header>

                    <ul className="px-4 overflow-y-auto scrollbar-hide h-[calc(100%-140px)] flex flex-col gap-3">
                        {navLinks.map((link) => (
                            <Link to={link.href} key={link.name} onClick={() => setMenuIsOpen(!menuIsOpen)}>
                                {link.name}
                            </Link>
                        ))}

                        <li>
                            <Link to='/our-stores'>Nossas Lojas</Link>
                        </li>
                        <li>
                            <Link to='/about'>Sobre</Link>
                        </li>
                    </ul>
                </div>

            </div>
        </>
    )
}