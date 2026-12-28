import Link from "next/link";
import Container from "../ui/Container";
import { ChevronDown } from "lucide-react";

const navItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/contact", label: "Contact" },
];

export default function Navbar() {
    return (
        <header className="relative z-50 border-b border-gray-200 bg-white">
            <Container>
                <nav aria-label="Main navigation" className="flex items-center justify-between py-4">
                    <Link href="/" className="text-2xl font-bold text-blue-600">
                        BitVistar
                    </Link>

                    <ul className="flex items-center justify-center gap-6 lg:gap-10">
                        {navItems.slice(0, 3).map((item) => (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    className="text-sm font-medium text-gray-700 transition-colors hover:text-blue-600"
                                >
                                    {item.label}
                                </Link>
                            </li>
                        ))}

                        <li className="relative">
                            <details className="group">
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
                                        href="/events"
                                        className="block rounded-lg px-3 py-2 text-sm text-gray-700 transition-colors hover:bg-blue-50 hover:text-blue-700"
                                    >
                                        All Events
                                    </Link>
                                    <Link
                                        href="/events#upcoming"
                                        className="block rounded-lg px-3 py-2 text-sm text-gray-700 transition-colors hover:bg-blue-50 hover:text-blue-700"
                                    >
                                        Upcoming Events
                                    </Link>
                                </div>
                            </details>
                        </li>

                        <li>
                            <Link
                                href="/contact"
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
