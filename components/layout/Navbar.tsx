
'use client';

import { useState } from "react";
import Link from "next/link";
import Container from "../ui/Container";
import { Menu, X } from "lucide-react";

const navItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
];

export default function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <header className="relative z-50 border-b border-gray-200 bg-white">
            <Container>
                <nav
                    aria-label="Main navigation"
                    className="flex flex-wrap items-center justify-between py-4"
                >
                    <Link
                        href="/"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="text-2xl font-bold text-blue-600"
                    >
                        BitVistar
                    </Link>

                    <button
                        type="button"
                        aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                        aria-expanded={isMobileMenuOpen}
                        aria-controls="main-navigation-links"
                        onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
                        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg text-gray-700 transition-colors hover:bg-gray-100 hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 md:hidden"
                    >
                        {isMobileMenuOpen ? (
                            <X aria-hidden="true" size={24} />
                        ) : (
                            <Menu aria-hidden="true" size={24} />
                        )}
                    </button>

                    <ul
                        id="main-navigation-links"
                        className={`${isMobileMenuOpen ? "flex" : "hidden"} w-full flex-col justify-center gap-0 pt-3 md:flex md:w-auto md:flex-row md:items-center md:gap-6 md:pt-0 lg:gap-10`}
                    >
                        {navItems.map((item) => (
                            <li key={item.href} className="border-t border-gray-100 py-3 md:border-0 md:py-0">
                                <Link
                                    href={item.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="text-sm font-medium text-gray-700 transition-colors hover:text-blue-600"
                                >
                                    {item.label}
                                </Link>
                            </li>
                        ))}

                        <li className="border-t border-gray-100 py-3 md:border-0 md:py-0">
                            <Link
                                href="/contact"
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="text-sm font-medium text-gray-700 transition-colors hover:text-blue-600"
                            >
                                Contact
                            </Link>
                        </li>
                    </ul>
                </nav>
            </Container>
        </header>
    );
}
