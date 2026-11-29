"use client";

import { useEffect, useState } from "react";
import { RiMenu2Line } from "react-icons/ri";
import type { ITocItem } from "@/types/blog.type";

interface BlogOnThisPageMenuProps {
    toc: ITocItem[];
    className?: string;
}

/**
 * Blog "On this page" menu — same UI/behaviour as the project
 * `OnThisPageMenu`, but driven by the TOC extracted from blog HTML
 * (items already carry their heading `id`).
 */
export default function BlogOnThisPageMenu({
    toc,
    className = "",
}: BlogOnThisPageMenuProps) {
    const [activeSection, setActiveSection] = useState("");

    useEffect(() => {
        if (!toc.length) return;

        const ids = toc.map((t) => t.id);

        const handleScroll = () => {
            const scrollPosition = window.scrollY + 120;

            for (const id of ids) {
                const element = document.getElementById(id);
                if (element) {
                    const top = element.offsetTop;
                    const height = element.offsetHeight;

                    if (scrollPosition >= top && scrollPosition < top + height) {
                        setActiveSection(id);
                        return;
                    }
                }
            }

            if (ids.length > 0) {
                const firstEl = document.getElementById(ids[0]);
                if (firstEl && window.scrollY < firstEl.offsetTop) {
                    setActiveSection("");
                }
            }
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, [toc]);

    useEffect(() => {
        const handleHashChange = () => {
            const hash = window.location.hash.slice(1);
            if (hash) setActiveSection(hash);
        };

        handleHashChange();
        window.addEventListener("hashchange", handleHashChange);
        return () => window.removeEventListener("hashchange", handleHashChange);
    }, []);

    if (!toc.length) return null;

    return (
        <div className={`flex flex-col ${className}`}>
            <div className="flex items-center gap-2 text-text-primary text-sm font-medium leading-5 tracking-wider">
                <RiMenu2Line className="w-4 h-4" />
                On this page
            </div>

            {/* Sidebar Navigation Links */}
            <div className="flex flex-col relative py-3">
                {toc.map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                        <a
                            key={item.id}
                            href={`#${item.id}`}
                            onClick={(e) => {
                                e.preventDefault();
                                window.location.hash = item.id;
                                setActiveSection(item.id);
                            }}
                            className={`relative py-1.5 text-sm font-normal transition-all duration-300 border-l-2 ${item.level === 3 ? "pl-7.5" : "pl-3.5"
                                } ${isActive
                                    ? "text-primary border-primary font-normal"
                                    : "text-text-primary border-zinc-300/60 dark:border-zinc-800 hover:text-secondary"
                                }`}
                        >
                            {item.text}
                        </a>
                    );
                })}
            </div>
        </div>
    );
}
