import type { ReactNode } from "react";
import EventsFooter from "@/components/layout/EventsFooter";

export default function EventsLayout({ children }: { children: ReactNode }) {
    return (
        <>
            {children}
            <EventsFooter />
        </>
    );
}
