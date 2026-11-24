import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, MapPin, Video } from "lucide-react";
import { Avatar } from "@/components/Avatar";
import { EventTile } from "@/components/EventTile";
import { EventAction, RelatedEvents } from "@/components/EventDetailClient";
import { PageTransition } from "@/components/PageTransition";
import Image from "next/image";
import { coverPhoto, RecapGallery } from "@/components/RecapGallery";
import { SectionHeading } from "@/components/SectionHeading";
import { Tile } from "@/components/Tile";
import { EventPoster, seedFrom } from "@/components/EventPoster";
import { EventShare } from "@/components/EventShare";
import { events, getEvent } from "@/data/events";
import { site } from "@/data/site";
import {
  getEventType,
  getVertical,
  toneSoft,
  toneText,
} from "@/data/verticals";
import { longDate, timeRange } from "@/lib/dates";

type Props = { params: Promise<{ slug: string }> };

// Tells Next.js which event pages exist, so each one is pre-built as static HTML.
export function generateStaticParams() {
  return events.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = getEvent(slug);
  return event
    ? { title: event.title, description: event.summary }
    : { title: "Event not found" };
}

export default async function EventPage({ params }: Props) {
  const { slug } = await params;
  const event = getEvent(slug);
  if (!event) notFound();

  const type = getEventType(event.type);
  const vertical = getVertical(event.vertical);
  const cover = coverPhoto(event.recap?.gallery);
  const sameDay = longDate(event.start) === longDate(event.end);

  return (
    <PageTransition>
      <article>
        {/* ---------- Header on a tinted band in the event's colour ---------- */}
        <header className={toneSoft[type.tone]}>
          <div className="container-page py-8 sm:py-12">
            <Link
              href="/events"
              data-print="hide"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold underline-offset-4 hover:underline"
            >
              <ArrowLeft className="size-4" aria-hidden /> All events
            </Link>

            {/* On phones the order is: title, register, details. On desktop register sits on the right. */}
            <div className="mt-4 grid gap-x-14 gap-y-7 lg:grid-cols-[1.4fr_1fr]">
              <div className="lg:col-start-1">
                <p
                  className={`flex items-center gap-3 font-semibold ${toneText[type.tone]}`}
                >
                  <EventTile event={event} size={48} />
                  {type.name} · {vertical.name}
                </p>
                <h1 className="enter h-display mt-4 lg:text-7xl">
                  {event.title}
                </h1>
                <p
                  className="enter mt-4 max-w-xl text-lg"
                  style={{ "--i": 1 } as React.CSSProperties}
                >
                  {event.summary}
                </p>
              </div>

              <div
                className="enter flex flex-col gap-6 lg:col-start-2 lg:row-span-2 lg:row-start-1"
                style={{ "--i": 2 } as React.CSSProperties}
              >
                {/* Cover artwork, generated from the event's colour and shape */}
                {cover?.src ? (
                  <div className="relative hidden aspect-[16/9] overflow-hidden rounded-card lg:block print:block">
                    <Image
                      src={cover.src}
                      alt={cover.caption}
                      fill
                      priority
                      sizes="(min-width: 1024px) 400px, 0px"
                      quality={85}
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <EventPoster
                    tone={type.tone}
                    shape={vertical.shape}
                    seed={seedFrom(event.slug)}
                    className="hidden aspect-[16/9] w-full rounded-card lg:block print:block"
                  />
                )}
                <EventAction event={event} />
                <EventShare title={event.title} />
              </div>

              {/* Date, time and place */}
              <dl
                className="enter grid gap-3 self-start sm:grid-cols-3 lg:col-start-1"
                style={{ "--i": 2 } as React.CSSProperties}
              >
                <div className="card p-4">
                  <dt className="flex items-center gap-2 text-sm text-muted">
                    <Calendar className="size-4" aria-hidden /> Date
                  </dt>
                  <dd className="mt-1 font-bold">
                    {longDate(event.start)}
                    {sameDay ? null : (
                      <span className="block text-sm font-normal text-muted">
                        to {longDate(event.end)}
                      </span>
                    )}
                  </dd>
                </div>
                <div className="card p-4">
                  <dt className="flex items-center gap-2 text-sm text-muted">
                    <Clock className="size-4" aria-hidden /> Time
                  </dt>
                  <dd className="mt-1 font-bold">
                    {timeRange(event.start, event.end)}
                  </dd>
                </div>
                <div className="card p-4">
                  <dt className="flex items-center gap-2 text-sm text-muted">
                    {event.mode === "Online" ? (
                      <Video className="size-4" aria-hidden />
                    ) : (
                      <MapPin className="size-4" aria-hidden />
                    )}
                    {event.mode === "Online" ? "Online" : "Venue"}
                  </dt>
                  <dd className="mt-1 font-bold">
                    {event.venue}
                    <span className="block text-sm font-normal text-muted">
                      {event.mode === "Online"
                        ? "Link sent after you register"
                        : "RVCE campus"}
                    </span>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </header>

        {/* ---------- Body ---------- */}
        <div className="container-page grid gap-12 py-12 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
          <div className="space-y-12">
            {event.recap ? (
              <section
                aria-labelledby="recap-heading"
                className="reveal card bg-green-soft p-6"
              >
                <p className="text-sm font-semibold text-green-t">Recap</p>
                <h2 id="recap-heading" className="h-section mt-1">
                  {event.recap.headline}
                </h2>
                <p className="mt-3">{event.recap.body}</p>
                <ul className="mt-4 space-y-2">
                  {event.recap.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <Tile tone="green" size={12} className="mt-1.5" />
                      {h}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {event.recap ? (
              <section aria-labelledby="gallery-heading" className="reveal">
                <SectionHeading
                  id="gallery-heading"
                  tone={type.tone}
                  shape={vertical.shape}
                >
                  Gallery
                </SectionHeading>
                <p className="mt-2 text-sm text-muted">
                  Photos from GDG RVCE&apos;s Instagram and LinkedIn.
                </p>
                <div className="mt-4">
                  <RecapGallery
                    photos={event.recap.gallery}
                    tone={type.tone}
                    shape={vertical.shape}
                  />
                </div>
              </section>
            ) : null}

            <section aria-labelledby="about-heading" className="reveal">
              <SectionHeading
                id="about-heading"
                tone={type.tone}
                shape={vertical.shape}
              >
                About this event
              </SectionHeading>
              <div className="mt-3 max-w-2xl space-y-3 text-lg text-muted">
                {event.about.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>

            <section aria-labelledby="agenda-heading" className="reveal">
              <SectionHeading
                id="agenda-heading"
                tone={type.tone}
                shape={vertical.shape}
              >
                Agenda
              </SectionHeading>
              <ol className="card mt-4 overflow-hidden">
                {event.agenda.map((item) => (
                  <li
                    key={item.time + item.label}
                    className="grid grid-cols-[6rem_1fr] gap-4 border-t border-line px-5 py-3.5 first:border-t-0"
                  >
                    <span
                      className={`font-bold tabular-nums ${toneText[type.tone]}`}
                    >
                      {item.time}
                    </span>
                    <span>{item.label}</span>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          <aside className="space-y-10 self-start lg:sticky lg:top-24">
            <section aria-labelledby="speakers-heading">
              <h2 id="speakers-heading" className="h-card text-xl">
                {event.speakers.length === 1 ? "Led by" : "Speakers"}
              </h2>
              <ul className="mt-4 space-y-3">
                {event.speakers.map((s) => (
                  <li key={s.name} className="flex items-center gap-3">
                    <Avatar name={s.name} tone={type.tone} size={44} />
                    <div>
                      <p className="font-bold">{s.name}</p>
                      <p className="text-sm text-muted">{s.role}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            {event.bring ? (
              <section aria-labelledby="bring-heading">
                <h2 id="bring-heading" className="h-card text-xl">
                  What to bring
                </h2>
                <ul className="mt-4 space-y-2">
                  {event.bring.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <Tile tone={type.tone} size={12} className="mt-1.5" />
                      {b}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </aside>
        </div>

        <section
          aria-labelledby="more-heading"
          data-print="hide"
          className="reveal container-page"
        >
          <SectionHeading
            id="more-heading"
            tone={type.tone}
            shape={vertical.shape}
          >
            More events
          </SectionHeading>
          <div className="mt-4">
            <RelatedEvents event={event} />
          </div>
        </section>
        {/* Only on the printed poster: where to find the event online */}
        <p className="container-page hidden pb-6 text-sm print:block">
          GDG on Campus RVCE · {site.url.replace("https://", "")}/events/
          {event.slug}
        </p>
      </article>
    </PageTransition>
  );
}
