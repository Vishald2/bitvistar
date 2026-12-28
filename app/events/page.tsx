import Link from "next/link";
import Container from "@/components/ui/Container";

export const metadata = {
    title: "Events & Workshops | BitVistar",
    description:
        "Explore practical workshops and learning events from BitVistar, including hands-on sessions on AI and technology.",
};

export default function EventsPage() {
    return (
        <main>
            <section className="bg-slate-950 py-20 text-white sm:py-24">
                <Container>
                    <div className="mx-auto max-w-3xl text-center">
                        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
                            Learn • Build • Grow
                        </p>
                        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                            Events &amp; Workshops
                        </h1>
                        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
                            Practical, guided learning experiences designed to help
                            individuals and businesses explore technology and put it to use.
                        </p>
                    </div>
                </Container>
            </section>

            <section id="upcoming" className="scroll-mt-8 py-16 sm:py-20">
                <Container>
                    <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
                                What's coming up
                            </p>
                            <h2 className="mt-2 text-3xl font-bold text-gray-900">
                                Upcoming Events
                            </h2>
                        </div>
                        <p className="max-w-xl text-sm leading-6 text-gray-600">
                            Join a practical session, learn something new and leave
                            with skills you can continue using.
                        </p>
                    </div>

                    <article className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                        <div className="grid md:grid-cols-[1.05fr_1fr]">
                            <div className="flex min-h-72 flex-col justify-between bg-gradient-to-br from-blue-700 via-indigo-700 to-slate-900 p-8 text-white sm:p-10">
                                <div>
                                    <span className="inline-flex rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide">
                                        HANDS-ON ONLINE WORKSHOP
                                    </span>
                                    <h3 className="mt-8 max-w-md text-3xl font-bold leading-tight sm:text-4xl">
                                        Yes, You Can Code!
                                    </h3>
                                    <p className="mt-3 max-w-md text-lg text-blue-100">
                                        Build Your Own Business Website Using AI
                                    </p>
                                </div>
                                <p className="mt-10 text-sm text-blue-100">
                                    No prior programming experience required.
                                </p>
                            </div>

                            <div className="flex flex-col justify-center p-8 sm:p-10">
                                <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
                                    Featured workshop
                                </p>
                                <h4 className="mt-3 text-2xl font-bold text-gray-900">
                                    Create a website with the help of AI
                                </h4>
                                <p className="mt-4 leading-7 text-gray-600">
                                    Learn the workflow of using an AI coding assistant
                                    to generate, customise, test and publish a reusable
                                    small-business website. We will work together on a
                                    common sample project.
                                </p>
                                <ul className="mt-6 space-y-2 text-sm text-gray-700">
                                    <li>• Live, instructor-led online session</li>
                                    <li>• Practical website-building demonstration</li>
                                    <li>• GitHub and website deployment basics</li>
                                </ul>
                                <div className="mt-8">
                                    <span className="inline-flex rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800">
                                        Registration details coming soon
                                    </span>
                                </div>
                            </div>
                        </div>
                    </article>
                </Container>
            </section>

            <section className="bg-gray-50 py-14">
                <Container>
                    <div className="mx-auto max-w-2xl text-center">
                        <h2 className="text-2xl font-bold text-gray-900">
                            Have a question about our workshops?
                        </h2>
                        <p className="mt-3 leading-7 text-gray-600">
                            Get in touch and we will help you find the right information.
                        </p>
                        <Link
                            href="/contact"
                            className="mt-6 inline-flex items-center justify-center rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                        >
                            Contact Us
                        </Link>
                    </div>
                </Container>
            </section>
        </main>
    );
}
