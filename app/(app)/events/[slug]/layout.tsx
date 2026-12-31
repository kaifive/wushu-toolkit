import { notFound } from "next/navigation";
import { EventNav } from "@/components/events/event-nav";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/page-header";
import { EVENT_CONFIGS } from "@/content/events";
import { formatEventDates, getEvent } from "@/lib/events/registry";

export function generateStaticParams() {
  return EVENT_CONFIGS.map((e) => ({ slug: e.slug }));
}

export default async function EventLayout({ children, params }: { children: React.ReactNode; params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = getEvent(slug);
  if (!event) notFound();
  return (
    <>
      <div className="bg-surface">
        <div className="mx-auto max-w-6xl px-4 pb-3 pt-4 md:px-8">
          <h1 className="font-display text-3xl font-bold leading-tight sm:text-4xl">{event.name}</h1>
          <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-sm text-ink-muted">
            {event.status === "live" && <Badge tone="seal">Live</Badge>}
            <span>{formatEventDates(event)}</span>
          </p>
          {/* Own line, so a long venue never wraps into a dangling "·". */}
          {event.location && <p className="text-sm text-ink-muted">{event.location}</p>}
        </div>
      </div>
      {/* The section tabs stay pinned under the top bar while scrolling; the name scrolls away. */}
      <div id="event-tabs" className="sticky top-14 z-20 border-b border-line bg-surface md:top-0">
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <EventNav slug={event.slug} views={event.views} />
        </div>
      </div>
      <Container>{children}</Container>
    </>
  );
}
