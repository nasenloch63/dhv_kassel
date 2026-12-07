import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CalendarDays, Clock3, MapPin } from "lucide-react";
import { FacebookButton } from "@/components/facebook-button";
import { InstagramButton } from "@/components/instagram-button";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { WhatsAppBand } from "@/components/whatsapp-band";
import { EventFlyer } from "@/components/event-flyer";
import { MediaGallery } from "@/components/media";
import { events, site } from "@/data/content";
import { StatusBadge, DemoNote, ButtonLink } from "@/components/ui";
import { DEFAULT_OG_IMAGE, JsonLd, getEventJsonLd } from "@/lib/seo";

export function generateStaticParams() { return events.map(event => ({ slug: event.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const event = events.find(event => event.slug === slug);
  if (!event) return { title: "Veranstaltung nicht gefunden" };
  return {
    title: event.title,
    description: event.description,
    alternates: { canonical: `/veranstaltungen/${event.slug}/` },
    openGraph: {
      title: event.title,
      description: event.description,
      type: "website",
      url: `/veranstaltungen/${event.slug}/`,
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: event.title,
      description: event.description,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = events.find(event => event.slug === slug);
  if (!event) notFound();
  const isDemo = event.status === "demo";
  return (
    <>
      <JsonLd data={getEventJsonLd(event)} />
      <article className="container event-detail">
        <Link href="/veranstaltungen/" className="back-link"><ArrowLeft size={17} />Alle Veranstaltungen</Link>
        <div className="event-detail-grid">
          <div>
            <header className="article-header">
              <div className="article-labels">
                <span className="category">{event.type}</span>
                <StatusBadge status={event.status} />
              </div>
              <h1>{event.title}</h1>
              <p className="article-teaser">{event.description}</p>
            </header>

            {event.heroImage && (
              <figure className="event-hero">
                <a
                  href={event.heroImage.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${event.heroImage.alt} in voller Größe öffnen`}
                >
                  <Image
                    src={event.heroImage.src}
                    alt={event.heroImage.alt}
                    fill
                    priority
                    sizes="(max-width: 980px) 100vw, 760px"
                  />
                </a>
                <figcaption className="image-credit">
                  {event.heroImage.caption}
                  <span>{event.heroImage.credit}</span>
                </figcaption>
              </figure>
            )}

            {event.flyer && !event.heroImage && <EventFlyer flyer={event.flyer} priority />}

            <div className="prose">
              {isDemo ? (
                <DemoNote>
                  {event.phase === "past"
                    ? "Beispiel-Rückblick: Diese Veranstaltung hat nicht nachweislich stattgefunden."
                    : "Demo-Inhalt: Dies ist keine angekündigte Veranstaltung. Datum, Uhrzeit und Treffpunkt sind nicht bestätigt."}
                </DemoNote>
              ) : (
                <DemoNote>{event.reportLabel}</DemoNote>
              )}

              {event.highlights && event.highlights.length > 0 && (
                <div className="event-highlights" aria-label="Highlights der Veranstaltung">
                  {event.highlights.map(item => (
                    <div key={item.label} className="event-highlight-card">
                      <strong>{item.label}</strong>
                      <p>{item.text}</p>
                    </div>
                  ))}
                </div>
              )}

              {event.body.map((paragraph, index) => (
                <section key={index}>
                  {paragraph.heading && <h2>{paragraph.heading}</h2>}
                  <p>{paragraph.text}</p>
                </section>
              ))}

              {event.gallery && event.gallery.length > 0 && (
                <MediaGallery items={event.gallery} title={event.galleryTitle ?? "Eindrücke vom Abend"} />
              )}

              {event.videos && event.videos.length > 0 && (
                <section className="event-videos">
                  <h2>{event.videosTitle ?? "Der Abend in Bewegung"}</h2>
                  <div className={event.videos.length === 3 ? "cols-3" : undefined}>
                    {event.videos.map(video => (
                      <figure key={video.src}>
                        <video
                          controls
                          playsInline
                          preload="none"
                          poster={video.poster}
                          aria-label={video.caption}
                        >
                          <source src={video.src} type="video/mp4" />
                          <a href={video.src}>Video öffnen</a>
                        </video>
                        <figcaption>{video.caption}</figcaption>
                      </figure>
                    ))}
                  </div>
                </section>
              )}

              {event.socialLinks && event.socialLinks.length > 0 && (
                <section className="event-social">
                  <h2>Bleibt mit uns verbunden</h2>
                  <p>Mehr aus der Community und von unserer Location findet ihr auf Instagram.</p>
                  <div>
                    {event.socialLinks.map(link => (
                      <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">
                        {link.label}
                        <ArrowUpRight size={17} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                  <a
                    href="https://www.haze-chill.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="event-location"
                  >
                    Haze &amp; Chill Café · Kölnische Straße 12–14 · 34117 Kassel
                  </a>
                </section>
              )}

              {event.relatedPostSlug && (
                <div className="report-action">
                  <ButtonLink href={`/news/${event.relatedPostSlug}/`}>
                    {event.relatedPostLabel ?? "Den Rückblick lesen"}
                  </ButtonLink>
                </div>
              )}
              {event.externalLink && (
                <div className="report-action">
                  <ButtonLink href={event.externalLink.url} external>{event.externalLink.label}</ButtonLink>
                </div>
              )}
              {event.announcementUrl && (
                <div className="report-action">
                  <FacebookButton>Facebook-Seite besuchen</FacebookButton>
                  <InstagramButton />
                </div>
              )}
            </div>
          </div>

          <aside className="event-facts">
            <p className="eyebrow">AUF EINEN BLICK</p>
            <div>
              <CalendarDays />
              <p>
                <strong>{event.dateLabel}</strong>
                <span>
                  {isDemo
                    ? event.phase === "past"
                      ? "Demo-Archiv"
                      : "Kein bestätigtes Datum"
                    : event.phase === "past"
                      ? "Vergangene Veranstaltung"
                      : event.recurrence
                        ? "Monatlicher Rhythmus"
                        : event.status === "announced"
                          ? "Ankündigung laut Flyer"
                          : "Wiederholung in Planung"}
                </span>
              </p>
            </div>
            <div>
              <Clock3 />
              <p>
                <strong>{event.timeLabel}</strong>
                <span>
                  {event.startsAt || event.recurrence
                    ? "Beginn laut Angaben · Endzeit nicht angegeben"
                    : event.phase === "past" && !isDemo
                      ? "Genaue Uhrzeit nicht gesondert dokumentiert"
                      : "Keine verbindliche Zeitangabe"}
                </span>
              </p>
            </div>
            <div>
              <MapPin />
              <p>
                <strong>{event.location}</strong>
                {isDemo ? (
                  <span>Kein bestätigter Veranstaltungsort</span>
                ) : (
                  <a href="https://www.haze-chill.com/" target="_blank" rel="noopener noreferrer">
                    Adresse auf der Café-Website
                  </a>
                )}
              </p>
            </div>

            {event.partner && (
              <div className="event-partner">
                {event.partner.logo && (
                  <Image
                    src={event.partner.logo.src}
                    alt={event.partner.logo.alt}
                    width={56}
                    height={56}
                    className="event-partner-logo"
                  />
                )}
                <div className="event-partner-meta">
                  <span>{event.partner.role}</span>
                  <strong>{event.partner.name}</strong>
                </div>
              </div>
            )}

            {event.flyer && event.heroImage && (
              <figure className="event-sidebar-flyer">
                <a
                  href={event.flyer.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Offiziellen Veranstaltungsflyer in voller Größe öffnen"
                >
                  <Image
                    src={event.flyer.src}
                    alt={event.flyer.alt}
                    width={event.flyer.width}
                    height={event.flyer.height}
                  />
                </a>
                <figcaption>{event.flyer.caption}</figcaption>
              </figure>
            )}

            <p className="facts-note">
              {event.participationNote
                ? event.participationNote
                : isDemo
                  ? "Für dieses Beispiel werden keine Anmeldungen angenommen."
                  : event.phase === "past"
                    ? "Dieser Eintrag dokumentiert den vergangenen Abend."
                    : event.recurrence
                      ? "Monatliches Ortsgruppentreffen. Aktuelle Hinweise teilen wir über Facebook und Instagram."
                      : event.status === "announced"
                        ? "Offener Austausch · kein Vorwissen nötig. Eine Anmeldung oder Gebühr ist im Flyer nicht angegeben."
                        : "Ein Folgetermin und Teilnahmebedingungen werden ergänzt, sobald sie bestätigt sind. Noch keine Anmeldung möglich."}
            </p>
            {event.externalLink && (
              <ButtonLink href={event.externalLink.url} external>
                {event.externalLink.label}
              </ButtonLink>
            )}
            {event.announcementUrl && <FacebookButton>Treffen auf Facebook</FacebookButton>}
            <InstagramButton>DHV Kassel auf Instagram</InstagramButton>
            <WhatsAppButton>Aktuelle News im WhatsApp-Kanal</WhatsAppButton>
            <ButtonLink href={site.datesUrl} external>Offizielle DHV-Termine</ButtonLink>
          </aside>
        </div>
      </article>
      {event.gallery && event.gallery.length > 0 && <WhatsAppBand />}
    </>
  );
}
