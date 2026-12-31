"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { VIEW_LABEL } from "@/lib/events/labels";
import type { EventView } from "@/lib/events/types";

export function EventNav({ slug, views }: { slug: string; views: EventView[] }) {
  const pathname = usePathname() ?? "";
  // Switching section while scrolled down: open the new one just under the pinned tabs
  // instead of jumping to the top of the page.
  const keep = useRef(false);
  const nav = useRef<HTMLElement>(null);
  // On phones the tabs scroll sideways: bring the current one into view.
  useEffect(() => {
    const el = nav.current;
    const link = el?.querySelector<HTMLElement>("[aria-current=page]");
    if (!el || !link) return;
    const left = link.offsetLeft - 16;
    const right = link.offsetLeft + link.offsetWidth + 16 - el.clientWidth;
    if (left < el.scrollLeft) el.scrollLeft = left;
    else if (right > el.scrollLeft) el.scrollLeft = right;
  }, [pathname]);
  useEffect(() => {
    if (!keep.current) return;
    keep.current = false;
    const anchor = document.getElementById("event-tabs");
    if (!anchor) return;
    const bar = window.matchMedia("(min-width: 768px)").matches ? 0 : 56;
    const top = anchor.getBoundingClientRect().top + window.scrollY - bar;
    window.scrollTo({ top: Math.min(window.scrollY, Math.max(0, top)) });
  }, [pathname]);
  const items = views.map((v) => ({ href: `/events/${slug}/${v}`, label: VIEW_LABEL[v] }));
  return (
    <nav
      ref={nav}
      aria-label="Event sections"
      // A soft fade at the right edge hints that more sections scroll into view.
      className="-mx-4 overflow-x-auto px-4 [mask-image:linear-gradient(to_right,#000_calc(100%-24px),transparent)] [scrollbar-width:none] md:-mx-8 md:px-8 md:[mask-image:none]"
    >
      <ul className="flex gap-1 pr-6 md:pr-0">
        {items.map((i) => {
          const active = pathname === i.href;
          return (
            <li key={i.href}>
              <Link
                href={i.href}
                scroll={false}
                onClick={() => (keep.current = true)}
                aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-tap items-center whitespace-nowrap border-b-2 px-3 text-[15px] font-semibold ${
                  active ? "border-primary text-ink" : "border-transparent text-ink-muted hover:text-ink"
                }`}
              >
                {i.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
