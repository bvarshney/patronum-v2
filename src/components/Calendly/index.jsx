import { useEffect } from "react";
import { PopupModal, useCalendlyEventListener } from "react-calendly";

export default function Calendly({isOpen, setIsOpen }) {

    // Calendly reports its content height. On tablet/mobile the iframe is sized
    // to it (see "Modals: tablet and mobile" in globals.css) so the popup box,
    // not the iframe, scrolls: that keeps the scrollbar on the modal's right
    // edge while the calendar has padding on both sides.
    useCalendlyEventListener({
        onPageHeightResize: (e) => {
            const height = e?.data?.payload?.height;
            if (height) {
                document.documentElement.style.setProperty("--calendly-page-height", height);
            }
        },
    });

    useEffect(() => {
        if (!isOpen) return;
        // Let wheel/touch scroll the popup box instead of Lenis scrolling the page
        document.querySelector(".calendly-overlay .calendly-popup-content")?.setAttribute("data-lenis-prevent", "");
    }, [isOpen]);

    return (
        <>
            <PopupModal
                url="https://calendly.com/d/cyry-97y-ssp/patronum-demo-call?month=2026-04"
                onModalClose={() => setIsOpen(false)}
                open={isOpen}
                // Mount on <body>: inside the footer (z-10) the modal was trapped under the header
                rootElement={document.body}
            />
        </>
    )
}
