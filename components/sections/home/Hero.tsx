import Container from "@/components/ui/Container";
import Link from "next/link";

export default function Hero() {
    return (
        <section className="py-4 px-7">
            <Container>
                <div className="max-w-3xl">
                    <Link
                        href="/you-can-code"
                        className="group mb-4 inline-flex items-center gap-2 rounded-full bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-rose-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
                    >
                        You Can Code: AI Website Workshop
                        <span
                            aria-hidden="true"
                            className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                        >
                            →
                        </span>
                    </Link>
                    <h1 className="text-1xl md:text-2xl lg:text-3xl font-bold leading-tight">
                       Build • Automate • Grow
                    </h1>

                    <p className="mt-3 text-lg text-gray-600">
                        We help small and mid-sized businesses build secure, scalable IT systems.
                    </p>
                </div>

            </Container>
        </section>
    );
}

/* export default function Hero() {
    return (

        <>
        <div className="p-6 bg-red-500 text-white">
            Tailwind Hero Test
        </div>

        <Button variant="primary" href="#">
            Click me
        </Button>

        </>
    );
} */
