import React, { useState } from 'react'
import logo from "../assets/logo.png"
import { NAVIGATION_LINKS } from "../constants"
import { FaTimes, FaBars, FaSun, FaMoon } from 'react-icons/fa'

const Navbar = () => {
    const [isMobileMenuOpen, setMobileMenuOpen] = useState(false)
    const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'))

    const toggleTheme = () => {
        const next = !isDark
        document.documentElement.classList.toggle('dark', next)
        localStorage.setItem('theme', next ? 'dark' : 'light')
        setIsDark(next)
    }

    const themeButton = (
        <button type="button" onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className='rounded-full border border-stone-300 p-2 transition hover:bg-stone-200/70 dark:border-white/20 dark:hover:bg-white/10'>
            {isDark ? <FaSun className='h-4 w-4 text-yellow-400' /> : <FaMoon className='h-4 w-4 text-stone-700' />}
        </button>
    )

    const toggleMobileMenu = () => {
        setMobileMenuOpen(!isMobileMenuOpen)
    }

    const handleLinkClick = (e, href) => {
        e.preventDefault();
        const targetElement = document.querySelector(href);
        if (targetElement) {
            const offset = -85;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.scrollY + offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            })
        }
        setMobileMenuOpen(false)
    }
    return (
        <div>
            <nav className="fixed left-0 right-0 top-4 z-50">
                {/* Desktop Menu */}
                <div className="mx-auto hidden max-w-3xl items-center justify-center rounded-lg border border-stone-200 bg-white/70 py-3 shadow-sm backdrop-blur-lg lg:flex dark:border-transparent dark:bg-black/20 dark:shadow-none">
                    <div className='flex items-center justify-between gap-6'>
                        <div>
                            <a href="#">
                                <img src={logo} width={90} alt="logo" className="invert dark:invert-0" />
                            </a>
                        </div>
                        <div>
                            <ul className="flex items-center gap-4">
                                {NAVIGATION_LINKS.map((item, index) => (
                                    <li key={index}>
                                        <a className='text-sm hover:text-amber-600 dark:hover:text-yellow-400'
                                            href={item.href}
                                            onClick={(e) => handleLinkClick(e, item.href)}>
                                            {item.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        {themeButton}
                    </div>
                </div>

                {/* Mobile Menu */}
                 <div className="rounded-lg bg-white/70 backdrop-blur-md lg:hidden dark:bg-transparent">  {/* by default you'll see this section  */}
                    <div className='flex items-center justify-between '>
                        <div>
                            <a href="#">
                                <img src={logo} width={90} alt="logo"
                                    className="m-2 invert dark:invert-0" />
                            </a>
                        </div>
                        <div className="flex items-center gap-2">
                            {themeButton}
                            <button className='focus:outline-none lg:hidden '
                                onClick={toggleMobileMenu}>
                                {isMobileMenuOpen ? (
                                    <FaTimes className="m-2 h-6 w-5" />
                                ) : (
                                    <FaBars className="m-2 h-5 w-5" />
                                )}

                            </button>
                        </div>
                    </div>
                    {isMobileMenuOpen && (
                        <ul className="ml-4 mt-4 flex flex-col gap-4 backdrop-blur-md">
                            {NAVIGATION_LINKS.map((item, index) => (
                                <li key={index}>
                                    <a className="block w-full text-xl
                                     font-semibold" href={item.href} onClick={(e) =>
                                            handleLinkClick(e, item.href)}>
                                        {item.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </nav>
        </div>
    )
}

export default Navbar
