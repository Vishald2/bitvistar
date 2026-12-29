import Link from "next/link";
import Container from "@/components/ui/Container";

const footerGroups = [
    {
        title: "Explore",
        links: [
            { label: "Upcoming Workshops", href: "/you-can-code#upcoming" },
            { label: "Past Events", href: "/you-can-code#past" },
            { label: "Contact Us", href: "/contact" },
        ],
    },
    {
        title: "Information",
        links: [
            { label: "About the Instructor", href: "/about" },
            { label: "FAQs", href: "/you-can-code#faqs" },
            { label: "Refund Policy", href: "/refund-policy" },
        ],
    },
];

export default function EventsFooter() {
    return (
        <footer className="bg-gray-900 py-10 text-white sm:py-12">
            <Container>
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
                    <div className="space-y-3">
                        <h2 className="text-2xl font-bold">Vistar Learning</h2>
                        <p className="font-medium text-gray-200">
                            Practical learning. Real skills. New possibilities.
                        </p>
                        <p className="max-w-sm leading-7 text-gray-400">
                            Learn how to use AI and technology to build practical
                            solutions for your business.
                        </p>
                    </div>

                    {footerGroups.map((group) => (
                        <nav key={group.title} aria-label={group.title}>
                            <h2 className="text-lg font-semibold">{group.title}</h2>
                            <ul className="mt-4 space-y-3">
                                {group.links.map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className="text-gray-400 transition-colors hover:text-white focus-visible:text-white"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    ))}

                    <address className="not-italic">
                        <h2 className="text-lg font-semibold">Contact</h2>
                        <ul className="mt-4 space-y-3 text-gray-400">
                            <li>
                                <a
                                    href="mailto:info@bitvistar.com"
                                    className="transition-colors hover:text-white focus-visible:text-white"
                                >
                                    info@bitvistar.com
                                </a>
                            </li>
                            <li>Haryana, India</li>
                        </ul>
                    </address>
                </div>

                <div className="mt-10 border-t border-gray-700 pt-6">
                    <div className="flex flex-col gap-4 text-sm text-gray-400 sm:flex-row sm:items-center sm:justify-between">
                        <p>© 2026 Vistar Learning. All rights reserved.</p>
                        <nav aria-label="Legal" className="flex flex-wrap gap-x-6 gap-y-2">
                            <Link
                                href="/privacy-policy"
                                className="transition-colors hover:text-white focus-visible:text-white"
                            >
                                Privacy Policy
                            </Link>
                            <Link
                                href="/terms"
                                className="transition-colors hover:text-white focus-visible:text-white"
                            >
                                Terms &amp; Conditions
                            </Link>
                        </nav>
                    </div>
                </div>
            </Container>
        </footer>
    );
}
