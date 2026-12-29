
'use client';

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Container from "../ui/Container";
import { ChevronDown, Menu, X } from "lucide-react";

const navItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
];

export default function Navbar() {
    const dropdownRef = useRef<HTMLDetailsElement>(null);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                dropdownRef.current.open = false;
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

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
                            <details ref={dropdownRef} className="group relative">
                                <summary className="flex cursor-pointer list-none items-center gap-1 text-sm font-medium text-gray-700 transition-colors hover:text-blue-600 [&::-webkit-details-marker]:hidden">
                                    Events
                                    <ChevronDown
                                        aria-hidden="true"
                                        size={16}
                                        className="transition-transform group-open:rotate-180"
                                    />
                                </summary>

                                <div className="absolute right-0 top-full mt-3 w-52 rounded-xl border border-gray-200 bg-white p-2 shadow-lg">
                                    <Link
                                        href="/events#upcoming"
                                        onClick={() => {
                                            if (dropdownRef.current) {
                                                dropdownRef.current.open = false;
                                            }
                                            setIsMobileMenuOpen(false);
                                        }}
                                        className="block rounded-lg px-3 py-2 text-sm text-gray-700 transition-colors hover:bg-blue-50 hover:text-blue-700"
                                    >
                                        You Can Code
                                    </Link>
                                </div>
                            </details>
                        </li>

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
