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
            <section id="upcoming" className="scroll-mt-8 py-8 sm:py-10">
                <Container>
                    <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <h2 className="mt-2 text-3xl font-bold text-gray-900">
                                You Can Code
                            </h2>
                        </div>
                    </div>

                    <article className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                        <div className="grid md:grid-cols-[1.05fr_1fr]">
                            <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-blue-700 via-indigo-700 to-slate-900 md:aspect-auto md:min-h-72">
                                <iframe
                                    className="absolute inset-0 h-full w-full"
                                    src="https://www.youtube-nocookie.com/embed/jXt8jan9APQ"
                                    title="You Can Code workshop video"
                                    loading="lazy"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    referrerPolicy="strict-origin-when-cross-origin"
                                    allowFullScreen
                                />
                            </div>

                            <div className="flex flex-col justify-center p-8 sm:p-10">
                                <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
                                    Featured workshop
                                </p>
                                <h5 className="mt-3 text-2xl font-bold text-gray-900">
                                    Create a website with the help of AI
                                </h5>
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
                                    <p className="mb-3 font-semibold text-gray-800">
                                       Date: 3rd Jan 2027
                                    </p>
                                    <p className="mb-3 font-semibold text-gray-800">
                                       Time: 10 AM to 1 PM
                                    </p>
                                    <a
                                        href="https://superprofile.bio/e/you-can-code-your-own-website"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center justify-center rounded-lg bg-amber-500 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-amber-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
                                    >
                                        Registration for Rs. 99 only
                                    </a>
                                </div>
                            </div>
                        </div>
                    </article>

                    <details className="workshop-accordion mt-10 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
                        <summary className="flex cursor-pointer items-center justify-between gap-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600">
                            <h2 className="text-base font-bold text-gray-900 sm:text-lg">
                                Who Is This Workshop For?
                            </h2>
                            <span aria-hidden="true" className="accordion-indicator shrink-0 text-3xl font-normal leading-none text-blue-700" />
                        </summary>
                        <p className="mt-4 max-w-4xl leading-7 text-gray-600">
                            This workshop is designed for anyone who wants to understand
                            how AI can help create a professional business website without
                            having prior programming experience.
                        </p>

                        <p className="mt-6 font-semibold text-gray-900">
                            It is particularly useful for:
                        </p>
                        <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                            <li className="rounded-xl bg-gray-50 p-4 leading-7 text-gray-700">
                                <strong className="text-gray-900">Retailers and Shop Owners</strong>
                                <span> – Learn how a business website can showcase products, display business information and help customers get in touch.</span>
                            </li>
                            <li className="rounded-xl bg-gray-50 p-4 leading-7 text-gray-700">
                                <strong className="text-gray-900">Wholesalers and Distributors</strong>
                                <span> – Understand how to present product catalogues and business details online.</span>
                            </li>
                            <li className="rounded-xl bg-gray-50 p-4 leading-7 text-gray-700">
                                <strong className="text-gray-900">Manufacturers and Traders</strong>
                                <span> – Learn how to create a professional online presence for a company and its products.</span>
                            </li>
                            <li className="rounded-xl bg-gray-50 p-4 leading-7 text-gray-700">
                                <strong className="text-gray-900">Service Providers and Consultants</strong>
                                <span> – Explore how to present services, business credentials and contact information through a website.</span>
                            </li>
                            <li className="rounded-xl bg-gray-50 p-4 leading-7 text-gray-700">
                                <strong className="text-gray-900">Freelancers and Entrepreneurs</strong>
                                <span> – Learn the process of creating a website using AI instead of writing code manually.</span>
                            </li>
                            <li className="rounded-xl bg-gray-50 p-4 leading-7 text-gray-700">
                                <strong className="text-gray-900">Aspiring Business Owners</strong>
                                <span> – Discover how to use AI to establish an online presence for a new business.</span>
                            </li>
                        </ul>

                        <details className="workshop-accordion mt-10 border-t border-gray-200 pt-8">
                            <summary className="flex cursor-pointer items-center justify-between gap-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600">
                                <h3 className="text-sm font-bold text-gray-900 sm:text-base">
                                    What Will We Create in This Workshop?
                                </h3>
                                <span aria-hidden="true" className="accordion-indicator shrink-0 text-3xl font-normal leading-none text-blue-700" />
                            </summary>
                            <p className="mt-3 max-w-4xl leading-7 text-gray-600">
                                Together, we will create a practical, reusable website for
                                a sample business, with the key sections small businesses
                                need to introduce themselves and connect with customers.
                            </p>
                            <p className="mt-5 font-semibold text-gray-900">
                                The website we create will include:
                            </p>
                            <ul className="mt-3 grid gap-2 text-gray-700 sm:grid-cols-2">
                                <li className="flex gap-2"><span aria-hidden="true" className="text-blue-600">•</span>Home and business introduction</li>
                                <li className="flex gap-2"><span aria-hidden="true" className="text-blue-600">•</span>About Us</li>
                                <li className="flex gap-2"><span aria-hidden="true" className="text-blue-600">•</span>Products or Services</li>
                                <li className="flex gap-2"><span aria-hidden="true" className="text-blue-600">•</span>Image Gallery</li>
                                <li className="flex gap-2"><span aria-hidden="true" className="text-blue-600">•</span>Why Choose Us</li>
                                <li className="flex gap-2"><span aria-hidden="true" className="text-blue-600">•</span>Contact Information and WhatsApp Enquiry</li>
                            </ul>
                            <p className="mt-5 max-w-4xl leading-7 text-gray-600">
                                During the workshop, you will use AI to generate and
                                customise these sections, improve the website code and
                                publish the finished website online.
                            </p>
                        </details>

                        <p className="mt-8 rounded-xl bg-blue-50 p-4 font-semibold leading-7 text-blue-900">
                            You don&apos;t need programming experience. You just need a
                            laptop, an internet connection and a willingness to learn.
                        </p>

                        <div className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-5">
                            <h3 className="font-bold text-amber-900">Please Note</h3>
                            <p className="mt-2 leading-7 text-amber-950">
                                This is a guided, hands-on workshop in which all participants
                                will work on a common sample business website. The objective
                                is to understand the complete process of AI-assisted website
                                creation. Individual business-specific website development
                                and customisation are not included.
                            </p>
                        </div>
                    </details>

                    <details className="workshop-accordion mt-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
                        <summary className="flex cursor-pointer items-center justify-between gap-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600">
                            <h2 className="text-base font-bold text-gray-900 sm:text-lg">
                                What Will You Be Able to Do After This Workshop?
                            </h2>
                            <span aria-hidden="true" className="accordion-indicator shrink-0 text-3xl font-normal leading-none text-blue-700" />
                        </summary>
                        <p className="mt-4 leading-7 text-gray-600">
                            By the end of this hands-on workshop, you will be able to:
                        </p>
                        <ol className="mt-5 grid gap-3 sm:grid-cols-2">
                            <li className="rounded-xl bg-gray-50 p-4 leading-7 text-gray-700">
                                <strong className="text-gray-900">1. Understand How AI Can Build Websites</strong>
                                <span> – Learn how AI coding assistants can write and modify website code based on instructions given in simple English.</span>
                            </li>
                            <li className="rounded-xl bg-gray-50 p-4 leading-7 text-gray-700">
                                <strong className="text-gray-900">2. Create a Business Website Using AI</strong>
                                <span> – Build a functional, responsive business website using AI, without manually writing code.</span>
                            </li>
                            <li className="rounded-xl bg-gray-50 p-4 leading-7 text-gray-700">
                                <strong className="text-gray-900">3. Create, Improve and Customise Website Sections</strong>
                                <span> – Generate common sections such as Home, About Us, Products or Services, Gallery and Contact Us, then use AI to change text, images, colours, layouts and other website elements.</span>
                            </li>
                            <li className="rounded-xl bg-gray-50 p-4 leading-7 text-gray-700">
                                <strong className="text-gray-900">4. Work with Visual Studio Code and AI</strong>
                                <span> – Understand how to use an AI coding assistant to create, update and manage website files.</span>
                            </li>
                            <li className="rounded-xl bg-gray-50 p-4 leading-7 text-gray-700">
                                <strong className="text-gray-900">5. Use GitHub to Manage Your Website Code</strong>
                                <span> – Learn how to save your project online and maintain different versions of your website.</span>
                            </li>
                            <li className="rounded-xl bg-gray-50 p-4 leading-7 text-gray-700">
                                <strong className="text-gray-900">6. Publish Your Website on the Internet</strong>
                                <span> – Understand how to deploy a static website and make it accessible through a live web address.</span>
                            </li>
                            <li className="rounded-xl bg-gray-50 p-4 leading-7 text-gray-700">
                                <strong className="text-gray-900">7. Make Future Website Changes Yourself</strong>
                                <span> – Learn how to give AI instructions to update content, improve design and add simple features without depending on a developer for every small change.</span>
                            </li>
                        </ol>

                        <div className="mt-8 border-t border-gray-200 pt-6">
                            <h3 className="text-xl font-bold text-gray-900">
                                The Biggest Takeaway
                            </h3>
                            <p className="mt-3 leading-7 text-gray-600">
                                You will understand the complete journey of creating a
                                website using AI — from giving your first instruction to
                                publishing a working website online.
                            </p>
                        </div>

                        <p className="mt-6 rounded-xl bg-blue-50 p-4 font-semibold leading-7 text-blue-900">
                            You don&apos;t need to become a programmer to start building
                            websites. You need to learn how to work effectively with AI.
                        </p>
                    </details>

                    <details className="workshop-accordion mt-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
                        <summary className="flex cursor-pointer items-center justify-between gap-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600">
                            <h2 className="text-base font-bold text-gray-900 sm:text-lg">
                                What This Workshop Is NOT
                            </h2>
                            <span aria-hidden="true" className="accordion-indicator shrink-0 text-3xl font-normal leading-none text-blue-700" />
                        </summary>
                        <p className="mt-4 leading-7 text-gray-600">
                            To help you make an informed decision, here are a few things
                            this workshop does not cover:
                        </p>
                        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                            <li className="rounded-xl bg-gray-50 p-4 leading-7 text-gray-700">
                                <strong className="text-gray-900">Not a Programming Course:</strong>{" "}
                                We will not teach you HTML, CSS or JavaScript programming
                                in depth. AI will write and modify the code based on your
                                instructions.
                            </li>
                            <li className="rounded-xl bg-gray-50 p-4 leading-7 text-gray-700">
                                <strong className="text-gray-900">Not a Complete Web Development Course:</strong>{" "}
                                This is a practical introduction to AI-assisted website
                                creation, not an extensive course covering every aspect of
                                web development.
                            </li>
                            <li className="rounded-xl bg-gray-50 p-4 leading-7 text-gray-700">
                                <strong className="text-gray-900">Not Individual Website Development:</strong>{" "}
                                We will build one common sample business website for
                                everyone. Individual business-specific website development
                                is not included.
                            </li>
                            <li className="rounded-xl bg-gray-50 p-4 leading-7 text-gray-700">
                                <strong className="text-gray-900">Not an E-commerce Development Workshop:</strong>{" "}
                                We will not build online shopping systems with shopping
                                carts, payment gateways, order management or inventory
                                management.
                            </li>
                            <li className="rounded-xl bg-gray-50 p-4 leading-7 text-gray-700 sm:col-span-2">
                                <strong className="text-gray-900">Not a Guaranteed Business Growth Programme:</strong>{" "}
                                Having a website can help establish an online presence, but
                                traffic, leads and sales depend on several other factors.
                            </li>
                        </ul>

                        <div className="mt-8 rounded-xl bg-blue-50 p-5">
                            <h3 className="font-bold text-blue-900">
                                A Practical Learning Experience
                            </h3>
                            <p className="mt-2 leading-7 text-blue-950">
                                The objective is simple: help you understand how to use AI
                                to create, customise and publish a functional business
                                website, even if you have never written a line of code.
                            </p>
                        </div>
                    </details>

                    <details className="workshop-accordion mt-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
                        <summary className="flex cursor-pointer items-center justify-between gap-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600">
                            <h2 className="text-base font-bold text-gray-900 sm:text-lg">
                                Technical Requirements &amp; Pre-Workshop Checklist
                            </h2>
                            <span aria-hidden="true" className="accordion-indicator shrink-0 text-3xl font-normal leading-none text-blue-700" />
                        </summary>
                        <p className="mt-4 max-w-4xl leading-7 text-gray-600">
                            This is a hands-on workshop. We will guide you through the
                            software installation and account setup process during the
                            session wherever required.
                        </p>
                        <p className="mt-3 leading-7 text-gray-600">
                            To make the most of your learning experience, please review
                            the following requirements.
                        </p>

                        <h3 className="mt-8 text-xl font-bold text-gray-900">
                            1. Software and Accounts
                        </h3>
                        <div className="mt-4 overflow-x-auto rounded-xl border border-gray-200">
                            <table className="min-w-[720px] divide-y divide-gray-200 text-left text-sm">
                                <thead className="bg-gray-50 text-gray-900">
                                    <tr>
                                        <th scope="col" className="px-4 py-3 font-semibold">Software / Account</th>
                                        <th scope="col" className="px-4 py-3 font-semibold">Requirement</th>
                                        <th scope="col" className="px-4 py-3 font-semibold">Purpose</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200 text-gray-700">
                                    <tr>
                                        <th scope="row" className="px-4 py-3 font-semibold text-gray-900">Git for Windows</th>
                                        <td className="px-4 py-3">Required</td>
                                        <td className="px-4 py-3">To manage and track your website&apos;s source code.</td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="px-4 py-3 font-semibold text-gray-900">GitHub Account</th>
                                        <td className="px-4 py-3">Required</td>
                                        <td className="px-4 py-3">To store your website project online.</td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="px-4 py-3 font-semibold text-gray-900">Visual Studio Code (VS Code)</th>
                                        <td className="px-4 py-3">Required</td>
                                        <td className="px-4 py-3">Your workspace for creating and managing the website.</td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="px-4 py-3 font-semibold text-gray-900">Codex Extension for VS Code</th>
                                        <td className="px-4 py-3">Required</td>
                                        <td className="px-4 py-3">To generate, modify and improve website code using AI.</td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="px-4 py-3 font-semibold text-gray-900">Google Account</th>
                                        <td className="px-4 py-3">Required</td>
                                        <td className="px-4 py-3">To access Google Meet and workshop-related services.</td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="px-4 py-3 font-semibold text-gray-900">Netlify Account</th>
                                        <td className="px-4 py-3">Required for deployment</td>
                                        <td className="px-4 py-3">To publish your website online.</td>
                                    </tr>
                                    <tr>
                                        <th scope="row" className="px-4 py-3 font-semibold text-gray-900">Custom Domain</th>
                                        <td className="px-4 py-3">Optional</td>
                                        <td className="px-4 py-3">To use your own domain name, such as www.yourbusiness.com.</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <div className="mt-8 grid gap-8 md:grid-cols-2">
                            <div>
                                <h3 className="text-xl font-bold text-gray-900">
                                    2. Hardware and Internet Requirements
                                </h3>
                                <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-gray-700">
                                    <li>A laptop or desktop computer running Windows 10 or Windows 11.</li>
                                    <li>A stable broadband internet connection.</li>
                                    <li>A working webcam and microphone for the online interactive session.</li>
                                    <li>A modern web browser such as Google Chrome or Microsoft Edge.</li>
                                    <li>Basic familiarity with using a computer and browsing the internet.</li>
                                </ul>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-gray-900">
                                    3. AI Coding Assistant Access
                                </h3>
                                <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-gray-700">
                                    <li>A ChatGPT account with access to Codex.</li>
                                    <li>Please check your Codex availability and usage limits before the workshop, if possible.</li>
                                    <li>Keep your account login details available for signing in during the session.</li>
                                </ul>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-gray-900">
                                    4. Before the Workshop
                                </h3>
                                <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-gray-700">
                                    <li>Bring your laptop or desktop computer.</li>
                                    <li>Keep your laptop connected to a power source.</li>
                                    <li>Ensure that you have a stable internet connection.</li>
                                    <li>Keep access to your email account and mobile phone available for account verification.</li>
                                </ul>
                            </div>
                        </div>

                        <div className="mt-8 rounded-xl bg-blue-50 p-5">
                            <h3 className="font-bold text-blue-900">
                                Don&apos;t Worry If You Haven&apos;t Installed Everything!
                            </h3>
                            <p className="mt-2 leading-7 text-blue-950">
                                We will guide you through the required software
                                installation, account creation and initial configuration
                                during the workshop.
                            </p>
                            <p className="mt-3 leading-7 text-blue-950">
                                However, having the software and accounts ready beforehand
                                will give us more time to focus on building the website.
                            </p>
                        </div>
                        <p className="mt-6 font-semibold text-gray-900">
                            No previous programming experience is required.
                        </p>
                    </details>

                    <details className="workshop-accordion mt-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
                        <summary className="flex cursor-pointer items-center justify-between gap-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600">
                            <h2 className="text-base font-bold text-gray-900 sm:text-lg">
                                What Is the Refund Policy?
                            </h2>
                            <span aria-hidden="true" className="accordion-indicator shrink-0 text-3xl font-normal leading-none text-blue-700" />
                        </summary>
                        <p className="mt-4 max-w-4xl leading-7 text-gray-600">
                            All workshop fees are non-refundable. Please review the
                            workshop details and requirements before registering.
                        </p>
                    </details>

                    <details className="workshop-accordion mt-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
                        <summary className="flex cursor-pointer items-center justify-between gap-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600">
                            <h2 className="text-base font-bold text-gray-900 sm:text-lg">
                                Workshop Format
                            </h2>
                            <span aria-hidden="true" className="accordion-indicator shrink-0 text-3xl font-normal leading-none text-blue-700" />
                        </summary>
                        <p className="mt-4 max-w-4xl leading-7 text-gray-600">
                            This is a live, online workshop conducted on Google Meet.
                            Join from your laptop or desktop and follow along as we build
                            the sample business website together.
                        </p>
                    </details>

                    <details className="workshop-accordion mt-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
                        <summary className="flex cursor-pointer items-center justify-between gap-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600">
                            <h2 className="text-base font-bold text-gray-900 sm:text-lg">
                                Workshop Language
                            </h2>
                            <span aria-hidden="true" className="accordion-indicator shrink-0 text-3xl font-normal leading-none text-blue-700" />
                        </summary>
                        <p className="mt-4 max-w-4xl leading-7 text-gray-600">
                            The workshop will be conducted in a mix of Hindi and English
                            to make the explanations and hands-on guidance easy to follow.
                        </p>
                    </details>

                    <section className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
                        <h2 className="text-2xl font-bold text-gray-900">
                            About the Instructor
                        </h2>

                        <p className="mt-4 text-lg font-semibold leading-7 text-gray-800">
                            Learn from an experienced software professional who
                            understands both technology and practical business needs.
                        </p>

                        <p className="mt-4 max-w-4xl leading-7 text-gray-600">
                            I have nearly <strong className="font-semibold text-gray-900">20 years of experience in software development</strong>,
                            with a strong background in C#, .NET, ASP.NET Core, SQL Server,
                            Web APIs and modern web application development.
                        </p>

                        <p className="mt-4 max-w-4xl leading-7 text-gray-600">
                            Over the years, I have worked on building business applications,
                            developing software solutions and understanding how technology
                            can solve real-world business problems.
                        </p>

                        <p className="mt-4 max-w-4xl leading-7 text-gray-600">
                            In recent years, I have also been working on AI-driven automation and application development, integrating AI capabilities into software solutions and business workflows to improve efficiency, streamline processes and solve practical business challenges.
                        </p>
                    </section>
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
