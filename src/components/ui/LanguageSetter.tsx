"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function LanguageSetter() {
    const pathname = usePathname();

    useEffect(() => {
        if (pathname?.startsWith("/netherlands")) {
            document.documentElement.lang = "nl";
        } else {
            document.documentElement.lang = "en";
        }
    }, [pathname]);

    return null;
}
