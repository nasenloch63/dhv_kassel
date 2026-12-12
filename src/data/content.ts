export type ContentStatus = "verified" | "announced" | "reported" | "planned" | "demo";
export type Category = "Ortsgruppe" | "Aktionen" | "News";
export interface Source { label: string; url: string; checkedAt: string }
export interface Paragraph { heading?: string; text: string }
export interface MediaAsset {
  src: string; alt: string; caption: string; credit: string;
  width: number; height: number; fit?: "cover" | "contain";
  displayRatio?: string;
}
export interface Post {
  id: string; slug: string; title: string; date: string; category: Category;
  teaser: string; status: ContentStatus; visual: "kassel" | "news" | "action" | "event";
  readingMinutes: number; body: Paragraph[]; source?: Source;
  image?: MediaAsset; gallery?: MediaAsset[]; reportLabel?: string;
  eventDate?: string; relatedEventSlug?: string;
  pendingEventPhotos?: number; galleryTitle?: string;
  socialLinks?: { label: string; url: string }[];
  externalLink?: { label: string; url: string };
  videos?: { src: string; poster: string; caption: string }[];
}
export interface Event {
  id: string; slug: string; title: string; status: ContentStatus;
  phase: "upcoming" | "past"; startsAt: string | null; endsAt: string | null;
  dateLabel: string; timeLabel: string; location: string; type: string;
  description: string; body: Paragraph[]; source?: Source;
  date?: string; reportLabel?: string; relatedPostSlug?: string;
  relatedPostLabel?: string; participationNote?: string;
  flyer?: MediaAsset; heroImage?: MediaAsset; announcementUrl?: string;
  externalLink?: { label: string; url: string };
  gallery?: MediaAsset[]; galleryTitle?: string;
  videos?: { src: string; poster: string; caption: string }[];
  videosTitle?: string;
  socialLinks?: { label: string; url: string }[];
  highlights?: { label: string; text: string }[];
  partner?: { name: string; role: string; logo?: MediaAsset };
  recurrence?: { frequency: "monthly"; weekday: 4; occurrence: 3; time: "19:00"; timeZone: "Europe/Berlin" };
}
export const site = {
  name: "DHV-Ortsgruppe Kassel", origin: "https://www.dhvkassel.de",
  researchDate: "10.10.2026", contactUrl: "https://hanfverband.de/kontakt",
  groupsUrl: "https://hanfverband.de/aktiv-vor-ort", datesUrl: "https://hanfverband.de/termine",
  facebookUrl: "https://www.facebook.com/profile.php?id=61593238476360",
  instagramUrl: "https://www.instagram.com/dhv_kassel/",
  whatsappUrl: "https://whatsapp.com/channel/0029Vb9xUVx65yD5G8RTUd2L",
  localStatus: "Für Kassel wurde bei der Recherche am 10.10.2026 kein Eintrag in der offiziellen DHV-Ortsgruppenliste gefunden. Der offizielle Ortsgruppenstatus und namentliche Ansprechpartner sind weiterhin nicht unabhängig bestätigt. Die lokalen Rückblicke und der monatliche Treffrhythmus basieren auf Angaben für diese Website.",
};
export const dhvMedia = {
  logo: {
    src: "/images/dhv/logo.png", alt: "Original-Logo des Deutschen Hanfverbands",
    caption: "Deutscher Hanfverband", credit: "Deutscher Hanfverband · hanfverband.de",
    width: 1650, height: 500, fit: "contain" as const,
  },
  bundestag: {
    src: "/images/dhv/bundestag.jpg", alt: "DHV-Beitragsgrafik mit Georg Wurth vor dem Bundestag",
    caption: "Original-Beitragsgrafik des DHV zur Anhörung im Bundestag.",
    credit: "Quelle: Deutscher Hanfverband · Grafik unverändert übernommen",
    width: 1280, height: 720, fit: "contain" as const,
  },
  newsLogo: {
    src: "/images/dhv/original-news-logo.png", alt: "Original-Beitragsgrafik mit dem Logo des Deutschen Hanfverbands",
    caption: "Originalgrafik des Deutschen Hanfverbands.", credit: "Quelle: Deutscher Hanfverband",
    width: 1920, height: 1080, fit: "contain" as const,
  },
  videoNews: {
    src: "/images/dhv/news-525.jpg", alt: "Original-Vorschaubild: Anhörung zu GKV & Cannabis, DHV-News 525",
    caption: "DHV-News #525 · 9. Oktober 2026", credit: "Original-Vorschaubild: Deutscher Hanfverband",
    width: 391, height: 220, fit: "contain" as const,
    url: "https://hanfverband.de/anhoerung-zu-gkv-cannabis-dhv-news-525",
  },
};
export const crewMedia: MediaAsset[] = [
  {
    src: "/images/living-soil/logo.webp", alt: "Original-Logo der Living Soil Crew in Grün und Gold",
    caption: "Living Soil Crew · bereitgestelltes Markenlogo, kein Foto vom Treffen.",
    credit: "Living Soil Crew · Medienpaket für diese Website", width: 1200, height: 1200, fit: "contain",
  },
];
export const hazeChillPhotos: MediaAsset[] = [
  {
    "src": "/images/events/haze-chill-2026-10-09/gespraeche.webp",
    "alt": "Gäste im Gespräch an einem Tisch unter violettem Licht",
    "caption": "Zusammenkommen, austauschen und gemeinsam Spaß haben.",
    "credit": "Veranstaltungsfotos · bereitgestellt für diesen Rückblick",
    "width": 1012,
    "height": 1800,
    "fit": "contain"
  },
  {
    "src": "/images/events/haze-chill-2026-10-09/wandkunst.webp",
    "alt": "Lounge-Sitzecke mit großflächiger Wandkunst und Gästen",
    "caption": "Die Wandkunst und das Licht machen die Location unverwechselbar.",
    "credit": "Veranstaltungsfotos · bereitgestellt für diesen Rückblick",
    "width": 1350,
    "height": 1800,
    "fit": "contain"
  },
  {
    "src": "/images/events/haze-chill-2026-10-09/crew.webp",
    "alt": "Gäste am Tisch der Living Soil Crew im Haze & Chill",
    "caption": "Im Austausch mit der Living Soil Crew.",
    "credit": "Veranstaltungsfotos · bereitgestellt für diesen Rückblick",
    "width": 1350,
    "height": 1800,
    "fit": "contain"
  },
  {
    "src": "/images/events/haze-chill-2026-10-09/testtisch.webp",
    "alt": "Testgerät und Zubehör auf dem Tisch der Living Soil Crew",
    "caption": "Ein Blick auf das Testangebot der Living Soil Crew.",
    "credit": "Veranstaltungsfotos · bereitgestellt für diesen Rückblick",
    "width": 1350,
    "height": 1800,
    "fit": "contain"
  },
  {
    "src": "/images/events/haze-chill-2026-10-09/community.webp",
    "alt": "Gesprächsrunde am Tisch der Living Soil Crew",
    "caption": "Ein Abend, der die Community zusammenbringt.",
    "credit": "Veranstaltungsfotos · bereitgestellt für diesen Rückblick",
    "width": 1350,
    "height": 1800,
    "fit": "contain"
  }
];
export const monthlyMeeting = {
  slug: "monatliches-treffen-kassel",
  schedule: "Jeden 3. Donnerstag im Monat",
  timeLabel: "Ab 19:00 Uhr",
  venue: "Haze & Chill Café",
  location: "Haze & Chill Café · Kölnische Straße 12–14, 34117 Kassel",
  recurrence: { frequency: "monthly", weekday: 4, occurrence: 3, time: "19:00", timeZone: "Europe/Berlin" } as const,
};
export const foundingMeetingFlyer: MediaAsset = {
  src: "/images/events/gruendungstreffen-15-oktober-2026.webp",
  alt: "Ankündigungsflyer zum offenen Gründungstreffen vom 15. Oktober 2026 ab 19 Uhr im Haze & Chill Café in Kassel",
  caption: "Ankündigungsflyer zum Treffen vom 15. Oktober 2026 · kein Foto vom Abend",
  credit: "Vom Auftraggeber für diese Website bereitgestellt; Bild- und Markenrechte verbleiben bei den jeweiligen Rechteinhabern.",
  width: 1122, height: 1402, fit: "contain",
};
export const cannaCupFlyer: MediaAsset = {
  src: "/images/events/canna-cup-6-november-2026.webp",
  alt: "Veranstaltungsflyer: Kassels zweiter Canna-Cup von Haze & Chill Café und Living Soil Crew am 6. November 2026 um 19 Uhr, Kölnische Straße 12–14, 34117 Kassel.",
  caption: "Bereitgestellter Ankündigungsflyer · zweiter Canna-Cup am 6. November 2026",
  credit: "Haze & Chill Café × Living Soil Crew · Flyer vom Auftraggeber bereitgestellt",
  width: 1024, height: 1536, fit: "cover", displayRatio: "2 / 3",
};
export const christmasCupFlyer: MediaAsset = {
  src: "/images/events/canna-cup-christmas-4-dezember-2026.webp",
  alt: "Veranstaltungsflyer: Haze & Chill Café × Living Soil Crew präsentieren Kasseler Canna-Cup – Christmas Edition am Freitag, 04.12.2026 um 19:00 Uhr, Kölnische Straße 12–14, 34117 Kassel.",
  caption: "Offizieller Veranstaltungsflyer · Kasseler Canna-Cup Christmas Edition am 4. Dezember 2026",
  credit: "Haze & Chill Café × Living Soil Crew · Flyer für diese Website bereitgestellt",
  width: 682, height: 1024, fit: "cover", displayRatio: "2 / 3",
};
export const dhvDezemberFlyer: MediaAsset = {
  src: "/images/events/dhv-treffen-17-dezember-2026.png",
  alt: "Veranstaltungsflyer: Kassel braucht dich! Offenes Treffen der DHV-Ortsgruppe Kassel am Donnerstag, 17. Dezember 2026 ab 19:00 Uhr im Haze & Chill Café, Kölnische Straße 12–14, 34117 Kassel.",
  caption: "Flyer zum offenen DHV-Treffen am 17. Dezember 2026",
  credit: "DHV-Ortsgruppe Kassel · Jeden 3. Donnerstag im Monat",
  width: 1120, height: 1400, fit: "contain",
};
export const cannaCup2027Flyer: MediaAsset = {
  src: "/images/events/canna-cup-termine-2027.jpg",
  alt: "Veranstaltungsflyer: Haze & Chill Café × Living Soil Crew präsentieren Kasseler Canna-Cup – Jeden ersten Freitag im Monat, Termine 2027 ab 20:00 Uhr, Kölnische Straße 12–14, 34117 Kassel.",
  caption: "Jahresflyer 2027 · Kasseler Canna-Cup (jeden 1. Freitag im Monat ab 20:00 Uhr)",
  credit: "Haze & Chill Café × Living Soil Crew",
  width: 768, height: 1024, fit: "cover", displayRatio: "3 / 4",
};
export const christmasEventPhotos: MediaAsset[] = [
  {
    src: "/images/events/christmas-2026-12-04/community-applaus.webp",
    alt: "Festlich geschmückte Lounge im Haze & Chill Café mit Banner der Living Soil Crew, klatschenden Gästen und Handschlag bei der Übergabe",
    caption: "Applaus und Glückwünsche beim Kasseler Canna-Cup (Christmas Edition) mit der Living Soil Crew.",
    credit: "Veranstaltungsfotos vom 4. Dezember 2026 · bereitgestellt für diesen Rückblick",
    width: 1200, height: 1600, fit: "cover",
  },
  {
    src: "/images/events/christmas-2026-12-04/lounge-banner.webp",
    alt: "Blick durch die weihnachtlich dekorierte Lounge im Haze & Chill Café auf das Banner der Living Soil Crew und besetzte Tische",
    caption: "Weihnachtliche Deko, volles Haus und das Banner der Living Soil Crew.",
    credit: "Veranstaltungsfotos vom 4. Dezember 2026 · bereitgestellt für diesen Rückblick",
    width: 1200, height: 1600, fit: "cover",
  },
  {
    src: "/images/events/christmas-2026-12-04/haze-chill-runde.webp",
    alt: "Gäste in gemütlicher Runde auf den Haze & Chill Café Hockern vor dem farbenfrohen Wandgemälde",
    caption: "Entspannte Gespräche in den Sitzgruppen des Haze & Chill Café.",
    credit: "Veranstaltungsfotos vom 4. Dezember 2026 · bereitgestellt für diesen Rückblick",
    width: 1200, height: 1600, fit: "cover",
  },
  {
    src: "/images/events/christmas-2026-12-04/glueckwunsch.webp",
    alt: "Persönlicher Handschlag und Übergabe einer Geschenktüte vor der bemalten Wand im Haze & Chill Café",
    caption: "Persönliche Übergabe und gute Stimmung vor Ort.",
    credit: "Veranstaltungsfotos vom 4. Dezember 2026 · bereitgestellt für diesen Rückblick",
    width: 1200, height: 1600, fit: "cover",
  },
  {
    src: "/images/events/christmas-2026-12-04/geschenktuete.webp",
    alt: "Übergabe einer roten Weihnachtsgeschenktüte in der gut besuchten Lounge mit Living Soil Crew Banner im Hintergrund",
    caption: "Weihnachtsgeschenke und kleine Überraschungen für die Community.",
    credit: "Veranstaltungsfotos vom 4. Dezember 2026 · bereitgestellt für diesen Rückblick",
    width: 1200, height: 1600, fit: "cover",
  },
  {
    src: "/images/events/christmas-2026-12-04/weihnachtsgeschenk.webp",
    alt: "Strahlender Gast hält ein in Merry-Christmas-Papier verpacktes Geschenk hoch, während neben ihm geklatscht wird",
    caption: "Strahlende Gesichter bei der weihnachtlichen Bescherung.",
    credit: "Veranstaltungsfotos vom 4. Dezember 2026 · bereitgestellt für diesen Rückblick",
    width: 1200, height: 1600, fit: "cover",
  },
];
export const christmasEventVideos = [
  {
    src: "/videos/events/christmas-2026-12-04-lounge.mp4",
    poster: "/images/events/christmas-2026-12-04/video-christmas-2026-12-04-lounge.webp",
    caption: "Atmosphäre in der festlich geschmückten Lounge · ohne Ton",
  },
  {
    src: "/videos/events/christmas-2026-12-04-presse.mp4",
    poster: "/images/events/christmas-2026-12-04/video-christmas-2026-12-04-presse.webp",
    caption: "Die hydraulische Rosin-Presse im Einsatz · ohne Ton",
  },
  {
    src: "/videos/events/christmas-2026-12-04-ergebnis.mp4",
    poster: "/images/events/christmas-2026-12-04/video-christmas-2026-12-04-ergebnis.webp",
    caption: "Blick zwischen die Heizplatten beim Öffnen der Presse · ohne Ton",
  },
];
export const posts: Post[] = [
  {
    id: "post-christmas-living-soil-2026", slug: "christmas-event-living-soil-crew-4-dezember-2026",
    title: "Rückblick: Kasseler Canna-Cup – Christmas Edition",
    date: "2026-12-07", eventDate: "2026-12-04", category: "Aktionen",
    status: "reported", visual: "event", readingMinutes: 2,
    relatedEventSlug: "christmas-event-living-soil-crew-4-dezember-2026",
    image: christmasEventPhotos[0],
    gallery: christmasEventPhotos.slice(1),
    galleryTitle: "Fotos vom Christmas Event",
    videos: christmasEventVideos,
    externalLink: {
      label: "Hier gucken auf Haze & Chill Website",
      url: "https://www.haze-chill.com/events#christmas-event",
    },
    socialLinks: [
      { label: "@dhv_kassel", url: site.instagramUrl },
      { label: "@haze_and_chill_cafe", url: "https://www.instagram.com/haze_and_chill_cafe/" },
      { label: "@deutscher.hanfverband", url: "https://www.instagram.com/deutscher.hanfverband/" },
    ],
    reportLabel: "Lokaler Rückblick auf den Kasseler Canna-Cup (Christmas Edition) vom 4. Dezember 2026 ab 19 Uhr (Haze & Chill Café × Living Soil Crew). Dies ist keine offizielle Veröffentlichung des Bundesverbands.",
    teaser: "Weihnachtliche Deko, volles Haus ab 19 Uhr im Haze & Chill Café, Live-Rosin-Presse und Bescherung: unsere Fotos und Videos vom Kasseler Canna-Cup – Christmas Edition mit der Living Soil Crew.",
    body: [
      { heading: "Kasseler Canna-Cup in der Christmas Edition", text: "Am Freitag, 4. Dezember 2026, ab 19:00 Uhr präsentierten das Haze & Chill Café und die Living Soil Crew den Kasseler Canna-Cup als Christmas Edition in der Kölnischen Straße 12–14. Mit Weihnachtsgirlanden, bunter Beleuchtung und dem großen Banner der Living Soil Crew kam die Kasseler Community zum gemeinsamen Jahresausklang zusammen." },
      { heading: "Rosin-Presse live im Einsatz", text: "Ein besonderer Hingucker des Abends war die hydraulische Rosin-Presse vor Ort. Unsere kurzen Videoeindrücke zeigen die Presse direkt im Einsatz – vom Druckaufbau am Manometer bis zum Öffnen der Heizplatten." },
      { heading: "Geschenke, Applaus und starke Gemeinschaft", text: "Neben guten Gesprächen an den Tischen sorgten weihnachtlich verpackte Präsente und Geschenktüten für jede Menge Freude und Applaus in der voll besetzten Lounge. Danke an die Living Soil Crew, das Haze & Chill Team und alle Gäste, die diesen Abend besonders gemacht haben." },
    ],
  },
  {
    id: "post-terpwrap-giveaway", slug: "haze-chill-terpwrap-giveaway",
    title: "Haze & Chill × TerpWrap: Giveaway für Kassel",
    date: "2026-11-15", category: "Aktionen", status: "announced", visual: "action", readingMinutes: 2,
    teaser: "Haze & Chill Café und TerpWrap verlosen T-Shirts, Überraschungspakete und weitere Specials. Teilnahmeschluss laut Ankündigung: 19. November 2026 um 16 Uhr.",
    reportLabel: "Aktion von Haze & Chill Café und TerpWrap. Der DHV ist nicht Veranstalter. Die Angaben stammen aus der bereitgestellten Instagram-Ankündigung.",
    image: { src: "/images/events/terpwrap-giveaway.webp", alt: "Standbild aus dem Giveaway-Reel von Haze & Chill Café und TerpWrap", caption: "Haze & Chill × TerpWrap", credit: "Bereitgestelltes Reel der Veranstalter", width: 542, height: 960, fit: "contain" },
    videos: [{ src: "/videos/events/terpwrap-giveaway.mp4", poster: "/images/events/terpwrap-giveaway.webp", caption: "Giveaway-Reel · Vorschau ohne Ton" }],
    externalLink: { label: "Zum Original-Reel auf Instagram", url: "https://www.instagram.com/reel/DfcwI7Foisn/" },
    socialLinks: [
      { label: "@haze_and_chill_cafe", url: "https://www.instagram.com/haze_and_chill_cafe/" },
      { label: "@terpwrap", url: "https://www.instagram.com/terpwrap/" },
    ],
    body: [
      { heading: "Was es zu gewinnen gibt", text: "Laut Ankündigung gibt es exklusive Haze & Chill T-Shirts, Überraschungspakete von TerpWrap und weitere Specials für die Community. Der genaue Inhalt der Pakete ist nicht angegeben." },
      { heading: "So läuft die Teilnahme", text: "Folge @haze_and_chill_cafe und @terpwrap auf Instagram. Like das Original-Reel, markiere drei Freunde in den Kommentaren und teile das Reel in deiner Story. Markiere dabei die Veranstalter." },
      { heading: "Teilnahmeschluss: 19. November 2026, 16 Uhr", text: "Nach Angaben der Veranstalter ist die Teilnahme kostenlos und ab 18 Jahren mit Wohnsitz in Deutschland möglich. Nach Teilnahmeschluss wird zufällig ausgelost; die Gewinner werden per Instagram-DM benachrichtigt." },
      { heading: "Hinweis der Veranstalter", text: "Das Gewinnspiel steht laut Ankündigung in keiner Verbindung zu Instagram und wird von Instagram weder gesponsert noch organisiert. Mit der Teilnahme wird Instagram von der Verantwortung für das Gewinnspiel freigestellt. Maßgeblich ist das Original-Reel." },
    ],
  },
  {
    id: "post-canna-cup-november", slug: "zweiter-canna-cup-6-november-2026",
    title: "Rückblick: Kassels zweiter Canna-Cup",
    date: "2026-11-15", eventDate: "2026-11-06", category: "Aktionen",
    status: "reported", visual: "event", readingMinutes: 1,
    image: cannaCupFlyer, relatedEventSlug: "zweiter-canna-cup-6-november-2026",
    videos: [{ src: "/videos/events/canna-cup-2026-11-06.mp4", poster: "/images/events/canna-cup-video.webp", caption: "Eindrücke vom zweiten Canna-Cup am 6. November · ohne Ton" }],
    reportLabel: "Lokaler Rückblick auf Basis der Angaben und des bereitgestellten Videos zum 6. November 2026.",
    teaser: "Am 6. November fand im Haze & Chill Café unser zweites Event mit der Living Soil Crew statt. Hier gibt es einen kurzen Videoeinblick.",
    body: [
      { heading: "Der zweite Canna-Cup in Kassel", text: "Am Freitag, 6. November 2026, fand der zweite Kasseler Canna-Cup im Haze & Chill Café statt. Das Café und die Living Soil Crew präsentierten das Event in der Kölnischen Straße 12–14. Danke an alle, die dabei waren." },
      { heading: "Wie es weitergeht", text: "Das nächste offene Treffen der DHV-Ortsgruppe Kassel findet am Donnerstag, 19. November, ab 19 Uhr im Haze & Chill Café statt. Auf dem Programm stehen Neuigkeiten aus Berlin, die nächsten Schritte für Kassel und offener Austausch." },
    ],
  },
  {
    id: "post-offenes-treffen-oktober", slug: "erstes-offenes-treffen-15-oktober-2026",
    title: "Unser erstes offenes Treffen: der Auftakt am 15. Oktober",
    date: "2026-10-16", eventDate: "2026-10-15", category: "Ortsgruppe",
    status: "reported", visual: "event", readingMinutes: 2,
    image: foundingMeetingFlyer,
    relatedEventSlug: "offenes-gruendungstreffen-15-oktober-2026",
    reportLabel: "Lokaler Rückblick und Treffrhythmus nach Angaben für diese Website vom 16. Oktober 2026. Dies ist keine offizielle Erklärung des Bundesverbands.",
    teaser: "Am 15. Oktober haben wir uns um 19 Uhr zum ersten offenen Treffen im Haze & Chill Café getroffen. Künftig sehen wir uns jeden dritten Donnerstag im Monat. Die Bilder vom Abend folgen in Kürze.",
    body: [
      { heading: "Der erste gemeinsame Abend", text: "Am Donnerstag, 15. Oktober 2026, fand um 19 Uhr unser erstes offenes Treffen im Haze & Chill Café in Kassel statt. Damit ist der Auftakt für unseren regelmäßigen Austausch vor Ort gemacht. Danke an alle, die dabei waren." },
      { heading: "Ein fester Termin für die Ortsgruppe", text: "Von jetzt an treffen wir uns jeden dritten Donnerstag im Monat ab 19 Uhr im Haze & Chill Café, Kölnische Straße 12–14, 34117 Kassel. So bekommt der Austausch der DHV-Ortsgruppe Kassel einen festen Platz im Monat." },
      { heading: "Worum es bei den Treffen geht", text: "Bei unseren monatlichen Treffen sprechen wir über Änderungen und neue Entwicklungen, kommende Events und aktuelle Updates. Außerdem planen wir Aufklärungsarbeit und überlegen gemeinsam, wie wir neue Menschen für das Engagement vor Ort gewinnen können." },
      { heading: "Bilder vom Abend folgen", text: "Beim ersten offenen Treffen sind Fotos entstanden. Wir bereiten die Bilder gerade für den Rückblick vor und ergänzen die Eindrücke vom 15. Oktober hier in Kürze." },
      { heading: "Beim nächsten Mal dabei sein", text: "Du möchtest mitdiskutieren, Ideen für Veranstaltungen einbringen oder bei der Aufklärungsarbeit mithelfen? Merke dir den dritten Donnerstag im Monat ab 19 Uhr. Aktuelle Hinweise teilen wir auch auf Facebook und Instagram." },
    ],
  },
  {
    id: "post-haze-chill", slug: "rueckblick-haze-chill-living-soil-crew",
    title: "Haze & Chill: Community, gute Stimmung und Preise",
    date: "2026-10-10", eventDate: "2026-10-09", category: "Ortsgruppe",
    status: "reported", visual: "event", readingMinutes: 3,
    relatedEventSlug: "treffen-haze-chill-9-oktober-2026",
    image: { ...hazeChillPhotos[2], fit: "cover" },
    gallery: hazeChillPhotos.filter((_, index) => index !== 2), galleryTitle: "Eindrücke vom Abend",
    videos: [{"src": "/videos/events/haze-chill-community.mp4", "poster": "/images/events/haze-chill-2026-10-09/video-community.webp", "caption": "Gesprächsrunde in der Lounge · ohne Ton"}, {"src": "/videos/events/haze-chill-living-soil.mp4", "poster": "/images/events/haze-chill-2026-10-09/video-living-soil.webp", "caption": "Einblicke am Tisch der Living Soil Crew · ohne Ton"}],
    socialLinks: [
      { label: "@deutscher.hanfverband", url: "https://www.instagram.com/deutscher.hanfverband/" },
      { label: "@haze_and_chill_cafe", url: "https://www.instagram.com/haze_and_chill_cafe/" },
    ],
    reportLabel: "Lokaler Rückblick vom 9. Oktober 2026 · Text und Veranstaltungsmedien basieren auf den bereitgestellten Eindrücken.",
    teaser: "Volle Lounge, gute Gespräche und jede Menge Spaß: unser Abend mit dem Deutschen Hanfverband und der Living Soil Crew im Haze & Chill Café in Kassel – mit Cannabis-Tests und Preisvergabe.",
    body: [
      {
            "heading": "Kassel kommt zusammen",
            "text": "Am 9. Oktober 2026 wurde das Haze & Chill Café zum Treffpunkt für unsere Community: Gemeinsam mit dem Deutschen Hanfverband und der Living Soil Crew haben wir einen richtig schönen Abend in Kassel verbracht. Die Location war gut besucht, die Stimmung entspannt – und alle hatten mega viel Spaß."
      },
      {
            "heading": "Eine Location mit Charakter",
            "text": "Mitten in Kassel, in der Kölnischen Straße 12–14, bietet das Haze & Chill den passenden Rahmen für einen solchen Abend. Große Wandbilder, violettes und grünes Licht und gemütliche Lounge-Ecken prägen den Raum. Unsere Bilder zeigen, wie sich die Gäste an den Tischen zusammengefunden haben: zum Quatschen, Kennenlernen und gemeinsamen Chillen."
      },
      {
            "heading": "Living Soil Crew: das Testangebot als Highlight",
            "text": "Die Living Soil Crew hatte ein Testgerät dabei. Für einen kleinen Betrag konnten die Gäste ihr eigenes Cannabis testen lassen. Das Angebot war ein Highlight des Abends und gab dem Treffen neben den Gesprächen einen weiteren gemeinsamen Programmpunkt."
      },
      {
            "heading": "Preise, Platzierungen und Freude",
            "text": "Auch Preise wurden verteilt! Der höchste gemessene Wert wurde ausgezeichnet; außerdem gab es einen zweiten und einen dritten Platz. Glückwunsch an die Platzierten! Die Preisvergabe gehörte zu den Highlights eines Abends, an dem vor allem die Freude am gemeinsamen Erlebnis im Mittelpunkt stand."
      },
      {
            "heading": "Danke für diesen Abend",
            "text": "Ein großes Dankeschön an alle, die dabei waren und die gute Stimmung mitgebracht haben. Danke an den Deutschen Hanfverband, die Living Soil Crew und das Team vom Haze & Chill für diesen gelungenen Abend. Die vielen Begegnungen, der Austausch und der gemeinsame Spaß machen Lust auf mehr."
      },
      {
            "heading": "Wir freuen uns auf die nächste Runde",
            "text": "Das Treffen ist als Auftakt für ein wiederkehrendes Format gedacht. Wir freuen uns schon darauf, wieder im Haze & Chill zusammenzukommen. Sobald der nächste Termin feststeht, findet ihr ihn auf unserer Veranstaltungsseite. Bis dahin: Schaut euch die Eindrücke vom Abend an und folgt dem Deutschen Hanfverband und dem Haze & Chill auf Instagram."
      }
],
  },
  {
    id: "post-1", slug: "gemeinsam-in-kassel", title: "Veränderung beginnt vor der eigenen Haustür.",
    date: "2026-10-08", category: "Ortsgruppe", status: "demo", visual: "kassel", readingMinutes: 3,
    teaser: "Zuhören, ins Gespräch kommen und gemeinsam etwas bewegen: So könnte Engagement in Kassel aussehen.",
    body: [
      { heading: "Eine Idee für Kassel", text: "Dieser Beispielbeitrag beschreibt, wie eine lokale Initiative Menschen zusammenbringen könnte. Er dokumentiert keine tatsächliche Arbeit einer Kasseler DHV-Ortsgruppe und ist keine Aussage des DHV." },
      { heading: "Kleine Schritte, gemeinsame Themen", text: "Ein möglicher Anfang wäre ein offener Austausch: Welche Fragen beschäftigen Menschen vor Ort? Wo fehlen sachliche Informationen? Aus solchen Gesprächen könnten Ideen für Informationsangebote oder gemeinsame Aktionen entstehen." },
      { heading: "Raum für unterschiedliche Perspektiven", text: "Engagement kann viele Formen haben: Texte schreiben, Veranstaltungen vorbereiten, gestalten oder einfach zuhören. Diese Demo zeigt, wie eine künftige lokale Website solche Möglichkeiten sichtbar machen könnte." },
    ],
  },
  {
    id: "post-2", slug: "dhv-im-bundestag", title: "Im Bundestag: der DHV zur GKV-Anhörung",
    date: "2026-10-09", category: "News", status: "verified", visual: "news", readingMinutes: 1, image: dhvMedia.bundestag,
    teaser: "Der Bundesverband veröffentlicht einen Videoausschnitt mit Georg Wurth aus der Anhörung vom 7. Oktober.",
    source: { label: "Deutscher Hanfverband, 09.10.2026", url: "https://hanfverband.de/georg-wurth-im-bundestag-anhoerung-zu-aenderungen-des-gkv-bstabg", checkedAt: "2026-10-10" },
    body: [
      { text: "Der DHV hat am 9. Oktober 2026 einen Videoausschnitt von Georg Wurths Antwort bei der Anhörung im Gesundheitsausschuss am 7. Oktober veröffentlicht. Thema waren Folgeregelungen zum GKV-Beitragssatzstabilisierungsgesetz." },
      { heading: "Direkt zur Quelle", text: "Der Originalbeitrag enthält den Videoausschnitt sowie Links zur schriftlichen Stellungnahme und zum vollständigen Mitschnitt des Bundestages. Dies ist eine bundesweite Nachricht, keine lokale Aktivität in Kassel." },
    ],
  },
  {
    id: "post-3", slug: "ideen-fuer-einen-infostand", title: "Gute Gespräche brauchen einen guten Anfang.",
    date: "2026-10-05", category: "Aktionen", status: "demo", visual: "action", readingMinutes: 2,
    teaser: "Eine Ideensammlung für einen Infostand: verständliche Materialien, offene Fragen und Platz für Austausch.",
    body: [
      { heading: "Eine Aktion als Beispiel", text: "Ein Infostand könnte Gelegenheit bieten, Fragen zu sammeln und auf seriöse Quellen hinzuweisen. Dieser Text ist ein Demo-Inhalt. Ein solcher Stand wurde für Kassel weder recherchiert noch angekündigt." },
      { heading: "Vorbereitung macht den Unterschied", text: "Eine mögliche Vorbereitung umfasst verständliche Materialien, eine abgestimmte Aufgabenverteilung und die Klärung von Ort und erforderlichen Genehmigungen. Konkrete Informationen müssten die tatsächlichen Verantwortlichen ergänzen." },
      { heading: "Im Gespräch bleiben", text: "Eine offene Frage wirkt oft besser als ein langer Vortrag. Zuhören, Unklarheiten benennen und verlässliche Quellen anbieten könnten Leitlinien eines solchen Informationsangebots sein." },
    ],
  },
  {
    id: "post-4", slug: "dhv-stellungnahme-gkv", title: "Die DHV-Stellungnahme zur GKV-Debatte",
    date: "2026-10-06", category: "News", status: "verified", visual: "news", readingMinutes: 1, image: dhvMedia.newsLogo,
    teaser: "Der DHV stellt seine schriftliche Stellungnahme zur Anhörung öffentlich zur Verfügung.",
    source: { label: "Deutscher Hanfverband, 06.10.2026", url: "https://hanfverband.de/dhv-stellungnahme-zu-anhoerung-gkv-cannabis", checkedAt: "2026-10-10" },
    body: [
      { text: "Am 6. Oktober 2026 veröffentlichte der DHV seine schriftliche Stellungnahme für die Anhörung zu Änderungen des GKV-BStabG. Der Beitrag behandelt die Erstattung von Cannabismedikamenten durch die gesetzlichen Krankenversicherungen." },
      { heading: "Weiterlesen beim Bundesverband", text: "Der vollständige Text und die weiterführenden Verweise stehen auf der offiziellen DHV-Website. Diese Demo gibt keine medizinische oder rechtliche Einschätzung ab." },
    ],
  },
  {
    id: "post-5", slug: "deine-ideen-fuer-kassel", title: "Was würdest du in Kassel bewegen?",
    date: "2026-10-02", category: "Ortsgruppe", status: "demo", visual: "kassel", readingMinutes: 2,
    teaser: "Von Gestaltung bis Organisation: ein Beispiel dafür, wie unterschiedliche Talente zusammenfinden könnten.",
    body: [
      { text: "Dies ist ein Beispiel für einen lokalen Blogbeitrag. Eine tatsächliche Initiative, ein Aufruf der Ortsgruppe oder ein laufendes Projekt wird damit nicht behauptet." },
      { heading: "Dein Blick auf die Stadt", text: "Vielleicht kennst du einen Ort für Gespräche, fotografierst gerne oder bringst Erfahrung mit Veranstaltungsorganisation mit. Eine künftige Gruppe könnte ganz unterschiedliche Fähigkeiten gebrauchen." },
      { heading: "Offizielle Informationen", text: "Wer sich für eine DHV-Ortsgruppe interessiert, findet Informationen und einen Ortsgruppenleitfaden auf der offiziellen Website. Für Kassel ist in dieser Demo kein lokaler Kontakt bestätigt." },
    ],
  },
];
export const events: Event[] = [
  {
    id: "event-dhv-dezember-2026", slug: "dhv-treffen-17-dezember-2026",
    title: "Kassel braucht dich: offenes DHV-Treffen im Dezember", type: "Offenes Ortsgruppentreffen",
    status: "announced", phase: "upcoming",
    date: "2026-12-17", startsAt: "2026-12-17T19:00:00+01:00", endsAt: null,
    dateLabel: "Donnerstag, 17. Dezember 2026", timeLabel: "Ab 19:00 Uhr · Eintritt frei",
    location: monthlyMeeting.location,
    flyer: dhvDezemberFlyer,
    announcementUrl: site.instagramUrl,
    externalLink: { label: "Location auf Haze & Chill Website", url: "https://www.haze-chill.com/events" },
    socialLinks: [
      { label: "@dhv_kassel", url: site.instagramUrl },
      { label: "@haze_and_chill_cafe", url: "https://www.instagram.com/haze_and_chill_cafe/" },
      { label: "@deutscher.hanfverband", url: "https://www.instagram.com/deutscher.hanfverband/" },
    ],
    reportLabel: "Nächstes offenes Treffen der DHV-Ortsgruppe Kassel am Donnerstag, 17. Dezember 2026 ab 19:00 Uhr (regulärer Turnus: jeden 3. Donnerstag im Monat).",
    participationNote: "Eintritt frei, kein Vorwissen nötig – offener Austausch mit Gleichgesinnten am 17. Dezember 2026 ab 19:00 Uhr im Haze & Chill Café.",
    description: "Gemeinsam ins Jahresende: Das nächste offene Treffen der DHV-Ortsgruppe Kassel findet am Donnerstag, 17. Dezember 2026, ab 19:00 Uhr im Haze & Chill Café statt (jeden 3. Donnerstag im Monat).",
    body: [
      { heading: "Jahresausklang am 17. Dezember 2026", text: "Am Donnerstag, 17. Dezember 2026, lädt die DHV-Ortsgruppe Kassel ab 19:00 Uhr zum nächsten offenen Treffen ins Haze & Chill Café (Kölnische Straße 12–14, 34117 Kassel) ein. Wie immer gilt: Eintritt frei, kein Vorwissen nötig – alle Interessierten sind herzlich willkommen." },
      { heading: "Fester Rhythmus: jeden 3. Donnerstag im Monat", text: "Unsere offenen Treffen finden regelmäßig jeden dritten Donnerstag im Monat ab 19:00 Uhr im Haze & Chill Café statt. Gemeinsam sprechen wir über Cannabis-Normalisierung, Jugendschutz statt Kriminalisierung, Aufklärung zu Safer Use sowie geplante Infostände und Aktionen in Kassel und Umgebung." },
      { heading: "Austauschen, vernetzen, mitmachen", text: "Ob du schon länger dabei bist oder zum ersten Mal vorbeischaust: Komm gerne dazu, bring deine Fragen oder Ideen mit und vernetze dich vor Ort." },
    ],
  },
  {
    id: "event-canna-cup-2027", slug: "kasseler-canna-cup-termine-2027",
    title: "Kasseler Canna-Cup 2027: Termine & Living Soil Event", type: "Canna-Cup · Living Soil Event",
    status: "announced", phase: "upcoming",
    date: "2027-01-08", startsAt: "2027-01-08T20:00:00+01:00", endsAt: null,
    dateLabel: "Jeden 1. Freitag im Monat (2027)", timeLabel: "Ab 20:00 Uhr",
    location: monthlyMeeting.location,
    flyer: cannaCup2027Flyer,
    partner: {
      name: "Living Soil Crew",
      role: "Präsentiert mit Haze & Chill Café",
      logo: crewMedia[0],
    },
    externalLink: { label: "Alle Infos auf Haze & Chill Website", url: "https://www.haze-chill.com/events" },
    socialLinks: [
      { label: "@haze_and_chill_cafe", url: "https://www.instagram.com/haze_and_chill_cafe/" },
      { label: "@dhv_kassel", url: site.instagramUrl },
    ],
    reportLabel: "Alle 2027-Termine für den Kasseler Canna-Cup (Haze & Chill Café × Living Soil Crew) laut offiziellem Jahresflyer: jeden 1. Freitag im Monat ab 20:00 Uhr.",
    participationNote: "Regulär jeden 1. Freitag im Monat ab 20:00 Uhr im Haze & Chill Café (Ausnahme im Januar: 08.01.2027; Juni entfällt wegen der Mary Jane Berlin).",
    description: "Haze & Chill Café × Living Soil Crew präsentieren den Kasseler Canna-Cup 2027: Jeden 1. Freitag im Monat ab 20:00 Uhr – spannende Challenges, starkes Netzwerk und attraktive Preise.",
    body: [
      { heading: "Jeden ersten Freitag im Monat (ab 20:00 Uhr)", text: "Auch 2027 geht die Community-Challenge im Haze & Chill Café in die nächste Runde: Gemeinsam mit der Living Soil Crew findet das Living Soil Event bzw. der Kasseler Canna-Cup jeden ersten Freitag im Monat ab 20:00 Uhr in der Kölnischen Straße 12–14 in Kassel statt." },
      { heading: "Alle Termine 2027 im Überblick", text: "Jan: 08.01.2027 (Ausnahme – eine Woche später) · Feb: 05.02.2027 · Mär: 05.03.2027 · Apr: 02.04.2027 · Mai: 07.05.2027 · Jun: 04.06.2027 entfällt (Mary Jane Berlin) · Jul: 02.07.2027 · Aug: 06.08.2027 · Sep: 03.09.2027 · Okt: 01.10.2027 · Nov: 05.11.2027 · Dez: 03.12.2027." },
      { heading: "Das erwartet euch", text: "Spannende Challenges, starkes Netzwerk, attraktive Preise und die Frage, ob die Krone nach Kassel geht. Mehr Details und Rückblicke auf frühere Runden findest du direkt auf haze-chill.com." },
    ],
  },
  {
    id: "event-christmas-living-soil-2026", slug: "christmas-event-living-soil-crew-4-dezember-2026",
    title: "Kasseler Canna-Cup: Christmas Edition mit der Living Soil Crew", type: "Canna-Cup · Christmas Edition",
    status: "reported", phase: "past",
    date: "2026-12-04", startsAt: "2026-12-04T19:00:00+01:00", endsAt: null,
    dateLabel: "Freitag, 4. Dezember 2026", timeLabel: "Ab 19:00 Uhr",
    location: monthlyMeeting.location,
    flyer: christmasCupFlyer,
    heroImage: christmasEventPhotos[0],
    gallery: christmasEventPhotos,
    galleryTitle: "Eindrücke vom Christmas Event",
    videos: christmasEventVideos,
    videosTitle: "Der Abend in Bewegung",
    socialLinks: [
      { label: "@dhv_kassel", url: site.instagramUrl },
      { label: "@haze_and_chill_cafe", url: "https://www.instagram.com/haze_and_chill_cafe/" },
      { label: "@deutscher.hanfverband", url: "https://www.instagram.com/deutscher.hanfverband/" },
    ],
    partner: {
      name: "Living Soil Crew",
      role: "Präsentiert mit Haze & Chill Café",
      logo: crewMedia[0],
    },
    highlights: [
      {
        label: "Festliche Lounge",
        text: "Weihnachtsgirlanden, farbiges Licht, volles Haus ab 19 Uhr und das Living Soil Crew Banner im Haze & Chill Café.",
      },
      {
        label: "Live-Rosin-Presse",
        text: "Hydraulische Presse im Einsatz vor Ort – dokumentiert vom Druckaufbau bis zum Öffnen der Platten.",
      },
      {
        label: "Weihnachtliche Bescherung",
        text: "Geschenktüten, weihnachtlich verpackte Präsente, Handschläge und Applaus mitten in der Community.",
      },
    ],
    relatedPostSlug: "christmas-event-living-soil-crew-4-dezember-2026",
    relatedPostLabel: "Zum News-Rückblick",
    externalLink: {
      label: "Hier gucken auf Haze & Chill Website",
      url: "https://www.haze-chill.com/events#christmas-event",
    },
    reportLabel: "Datum (04.12.2026), Beginn (19:00 Uhr), Ort und Beteiligte (Haze & Chill Café × Living Soil Crew) laut bereitgestelltem Veranstaltungsflyer; Fotos und Videos vom Abend aus dem bereitgestellten Medienordner. Keine offizielle Veranstaltung des DHV-Bundesverbands.",
    participationNote: "Vergangener Community-Abend am 4. Dezember 2026 ab 19:00 Uhr im Haze & Chill Café (Flyer-Hinweis: „Anmeldung nicht erforderlich, aber erwünscht“). Fotos und Videos sind direkt auf dieser Seite dokumentiert.",
    description: "Haze & Chill Café × Living Soil Crew präsentierten den Kasseler Canna-Cup als Christmas Edition am 4. Dezember 2026 ab 19 Uhr: weihnachtliche Atmosphäre, Live-Rosin-Presse, Geschenke und starke Stimmung.",
    body: [
      {
        heading: "Kasseler Canna-Cup in der Christmas Edition",
        text: "Am Freitag, 4. Dezember 2026, ab 19:00 Uhr stand das Haze & Chill Café in der Kölnischen Straße 12–14 ganz im Zeichen des Kasseler Canna-Cups als Christmas Edition mit der Living Soil Crew. Weihnachtsgirlanden unter der Decke, warmes und farbiges Licht und das große Living-Soil-Crew-Banner gaben der voll besetzten Lounge den passenden Rahmen für den gemeinsamen Jahresausklang.",
      },
      {
        heading: "Live-Einblick an der Rosin-Presse",
        text: "Ein technisches Highlight des Abends war die hydraulische Rosin-Presse im Live-Einsatz. In den kurzen Videoaufnahmen ist zu sehen, wie die Presse arbeitet – vom Blick auf Manometer und Temperaturanzeige bis zum Moment, in dem sich die Heizplatten öffnen.",
      },
      {
        heading: "Geschenke, Glückwünsche und Applaus",
        text: "Neben dem entspannten Austausch in den Sitzrunden sorgten persönliche Übergaben von Geschenktüten und weihnachtlich verpackten Präsenten für echte Bescherungsstimmung und Applaus im Raum. Ein herzliches Dankeschön an die Living Soil Crew, das Haze & Chill Team und alle Gäste, die diesen Abend mit Leben gefüllt haben.",
      },
    ],
  },
  {
    id: "event-dhv-november", slug: "zweites-dhv-treffen-19-november-2026",
    title: "Kassel braucht dich: zweites offenes DHV-Treffen", type: "Offenes Ortsgruppentreffen",
    status: "reported", phase: "past",
    date: "2026-11-19", startsAt: "2026-11-19T19:00:00+01:00", endsAt: null,
    dateLabel: "Donnerstag, 19. November 2026", timeLabel: monthlyMeeting.timeLabel,
    location: monthlyMeeting.location,
    announcementUrl: site.instagramUrl,
    externalLink: { label: "Zum Beitrag auf Instagram", url: "https://www.instagram.com/p/Df4aMJDuKn-/" },
    flyer: {
      src: "/images/events/dhv-treffen-19-november-2026.webp",
      alt: "Flyer: Kassel braucht dich! Offenes Treffen der DHV-Ortsgruppe Kassel am 19. November 2026 ab 19:00 Uhr im Haze & Chill Café, Kölnische Straße 12–14, 34117 Kassel.",
      caption: "Flyer zum zweiten offenen DHV-Treffen", credit: "Für diese Website bereitgestellt",
      width: 1024, height: 1024, fit: "contain",
    },
    reportLabel: "Datum, Uhrzeit, freier Eintritt und Themen laut bereitgestelltem Veranstaltungsflyer und Instagram-Ankündigung vom November 2026.",
    participationNote: "Vergangener Termin (19. November 2026). Die Ortsgruppe trifft sich weiterhin jeden dritten Donnerstag im Monat ab 19:00 Uhr im Haze & Chill Café.",
    description: "Das zweite offene Treffen der DHV-Ortsgruppe Kassel war für Donnerstag, 19. November 2026, ab 19:00 Uhr im Haze & Chill Café angekündigt: News aus Berlin, nächste Schritte für Kassel und offener Austausch.",
    body: [
      { heading: "Das Treffen im November", text: "Am Donnerstag, 19. November 2026, war das zweite offene Treffen der DHV-Ortsgruppe Kassel ab 19:00 Uhr im Haze & Chill Café angekündigt. Auf dem Programm standen News aus Berlin, die nächsten Schritte für Kassel sowie offener Austausch & Community." },
      { heading: "Monatlich dabei bleiben", text: "Die offenen Treffen finden regulär jeden dritten Donnerstag im Monat ab 19:00 Uhr im Haze & Chill Café statt – Eintritt frei, ohne Vorwissen und offen für alle Interessierten." },
    ],
  },
  {
    id: "event-canna-cup-november", slug: "zweiter-canna-cup-6-november-2026",
    title: "Kassels zweiter Canna-Cup", type: "Canna-Cup",
    status: "reported", phase: "past",
    date: "2026-11-06", startsAt: "2026-11-06T19:00:00+01:00", endsAt: null,
    dateLabel: "Freitag, 6. November 2026", timeLabel: "Ab 19:00 Uhr",
    location: monthlyMeeting.location,
    flyer: cannaCupFlyer, relatedPostSlug: "zweiter-canna-cup-6-november-2026",
    reportLabel: "Das Stattfinden wurde für diese Website mitgeteilt. Der Flyer nennt Haze & Chill Café und Living Soil Crew.",
    description: "Der zweite Canna-Cup fand am 6. November im Haze & Chill Café statt. Im Blog gibt es einen kurzen Videoeinblick.",
    body: [{ heading: "Rückblick", text: "Am 6. November fand der zweite Kasseler Canna-Cup mit der Living Soil Crew im Haze & Chill Café statt. Das Video vom Abend findest du im Blog." }],
  },
  {
    id: "event-monthly-kassel", slug: monthlyMeeting.slug,
    title: "Monatliches Treffen der DHV-Ortsgruppe Kassel", type: "Monatliches Ortsgruppentreffen",
    status: "announced", phase: "upcoming", startsAt: null, endsAt: null,
    dateLabel: monthlyMeeting.schedule, timeLabel: monthlyMeeting.timeLabel,
    location: monthlyMeeting.location, recurrence: monthlyMeeting.recurrence,
    flyer: dhvDezemberFlyer,
    announcementUrl: site.facebookUrl,
    relatedPostSlug: "erstes-offenes-treffen-15-oktober-2026",
    reportLabel: "Der monatliche Rhythmus, Beginn und Treffpunkt wurden für diese Website am 16. Oktober 2026 mitgeteilt: jeden dritten Donnerstag im Monat ab 19 Uhr im Haze & Chill Café.",
    description: "Jeden dritten Donnerstag ab 19 Uhr im Haze & Chill Café: Austausch über Änderungen, neue Entwicklungen, Events, Aufklärungsarbeit, Mitgliedergewinnung und aktuelle Updates.",
    body: [
      { heading: "Ein fester Abend im Monat", text: "Die DHV-Ortsgruppe Kassel trifft sich künftig jeden dritten Donnerstag im Monat ab 19 Uhr im Haze & Chill Café in der Kölnischen Straße 12–14 in Kassel." },
      { heading: "Austauschen und gemeinsam planen", text: "Auf dem Programm stehen Änderungen und neue Entwicklungen, anstehende Veranstaltungen, Aufklärungspläne, Ideen zur Gewinnung neuer Mitstreiterinnen und Mitstreiter sowie Updates aus der Gruppe. Eigene Fragen und Ideen sind willkommen." },
      { heading: "So hat es angefangen", text: "Das erste offene Treffen fand am 15. Oktober 2026 um 19 Uhr statt. Den Rückblick auf den Auftakt findest du im Blog. Die Fotos vom Abend werden dort in Kürze ergänzt." },
      { heading: "Aktuelle Hinweise", text: "Der feste Rhythmus gilt für die monatlichen Ortsgruppentreffen. Das separate Cannabis-Testformat wird dadurch nicht automatisch für jeden Termin angekündigt. Aktuelle Hinweise zum Treffen teilen wir über Facebook und Instagram." },
    ],
  },
  {
    id: "event-gruendung-2026", slug: "offenes-gruendungstreffen-15-oktober-2026",
    title: "Kassel braucht dich: offenes Gründungstreffen",
    type: "Offenes Gründungstreffen", status: "reported", phase: "past",
    date: "2026-10-15", startsAt: "2026-10-15T19:00:00+02:00", endsAt: null,
    dateLabel: "Donnerstag, 15. Oktober 2026", timeLabel: "Ab 19:00 Uhr",
    location: "Haze & Chill Café · Kölnische Straße 12–14, 34117 Kassel",
    announcementUrl: site.facebookUrl,
    relatedPostSlug: "erstes-offenes-treffen-15-oktober-2026",
    reportLabel: "Das erste offene Treffen wurde für diese Website am 16. Oktober 2026 als stattgefunden bestätigt. Datum, Beginn und Ort entsprechen dem zuvor bereitgestellten Flyer.",
    description: "Unser erstes offenes Treffen fand am 15. Oktober 2026 um 19 Uhr im Haze & Chill Café statt. Der Auftakt für die monatlichen Treffen ist im Blog dokumentiert; Bilder folgen dort in Kürze.",
    flyer: foundingMeetingFlyer,
    body: [
      { heading: "Rückblick auf den Auftakt", text: "Am Donnerstag, 15. Oktober 2026, fand um 19 Uhr das erste offene Treffen im Haze & Chill Café in Kassel statt. Der neue Blogbeitrag hält den Auftakt fest." },
      { heading: "So geht es weiter", text: "Künftig trifft sich die DHV-Ortsgruppe Kassel jeden dritten Donnerstag im Monat ab 19 Uhr an diesem Ort. Bei den Treffen geht es um Änderungen, neue Entwicklungen, Veranstaltungen, Aufklärungsarbeit, Mitgliedergewinnung und Updates." },
      { heading: "Fotos werden ergänzt", text: "Beim Treffen sind Fotos entstanden. Die Bilder vom Abend werden im Blogbeitrag ergänzt, sobald sie bereitstehen." },
    ],
  },
  {
    id: "event-haze-chill", slug: "treffen-haze-chill-9-oktober-2026",
    title: "Treffen im Haze & Chill mit DHV & Living Soil Crew", type: "Lokales Treffen",
    status: "reported", phase: "past", date: "2026-10-09", startsAt: null, endsAt: null,
    dateLabel: "9. Oktober 2026", timeLabel: "Uhrzeit nicht dokumentiert",
    location: "Haze & Chill · Kölnische Straße 12–14, Kassel",
    relatedPostSlug: "rueckblick-haze-chill-living-soil-crew",
    reportLabel: "Veranstaltungsdaten und Eindrücke wurden für diese Website mitgeteilt. Die Adresse ist zusätzlich über die Website des Cafés nachvollziehbar. Dies ist kein offizieller DHV-Veranstaltungsbericht.",
    description: "Gut besuchter Abend mit DHV und Living Soil Crew, Cannabis-Tests gegen einen kleinen Betrag und drei Platzierungen. Für den höchsten Messwert gab es einen Preis.",
    body: [
      { heading: "Rückblick auf den 9. Oktober", text: "Am 9. Oktober 2026 kamen wir im Haze & Chill Café in der Kölnischen Straße 12–14 in Kassel zusammen. Das Treffen war gut besucht und hat Spaß gemacht." },
      { heading: "Gemeinsam vor Ort", text: "Der Deutsche Hanfverband und die Living Soil Crew waren dabei. Wir bedanken uns bei allen, die den Abend mit uns verbracht haben. Den ausführlichen Rückblick findest du im Blog." },
      { heading: "Cannabis-Tests und Platzierungen", text: "Die Living Soil Crew brachte ein Testgerät mit. Gegen einen kleinen Betrag konnte eigenes Cannabis getestet werden. Der höchste Messwert erhielt einen Preis; außerdem gab es einen zweiten und dritten Platz. Konkrete Beträge, Messwerte, Namen oder Preise sind nicht angegeben." },
      { heading: "Ein wiederkehrendes Format", text: "Das Treffen soll künftig wiederkehren. Ein Folgetermin ist noch nicht festgelegt. Die nächsten bestätigten Angaben werden unter den kommenden Veranstaltungen ergänzt." },
    ],
  },
  {
    id: "event-haze-series", slug: "haze-chill-wiederkehrendes-treffen",
    title: "Haze & Chill: weiteres Cannabis-Testformat", type: "Weitere Planung",
    status: "planned", phase: "upcoming", startsAt: null, endsAt: null,
    dateLabel: "Folgetermin noch offen", timeLabel: "Uhrzeit noch offen",
    location: "Haze & Chill · Kölnische Straße 12–14, Kassel",
    relatedPostSlug: "rueckblick-haze-chill-living-soil-crew",
    reportLabel: "Die Wiederholung wurde für diese Website angekündigt. Datum, Turnus, Beteiligte, Testangebot und Teilnahmebedingungen eines Folgetermins müssen noch bestätigt werden.",
    description: "Für das separate Testformat sind weitere Details noch offen. Der zweite Canna-Cup vom 6. November ist separat im Archiv dokumentiert.",
    body: [
      { heading: "Nach dem Auftakt geht es weiter", text: "Der gut besuchte Abend am 9. Oktober 2026 soll der Anfang eines wiederkehrenden Formats sein. Der geplante Rahmen ist ein Treffen im Haze & Chill mit Austausch und Cannabis-Tests." },
      { heading: "Was für den nächsten Abend noch offen ist", text: "Es gibt noch keinen festgelegten Folgetermin oder regelmäßigen Turnus. Uhrzeit, das konkrete Testangebot, ein etwaiger Betrag, die beteiligten Personen und Teilnahmebedingungen werden für jeden Termin gesondert bestätigt." },
      { heading: "So war der erste Abend", text: "Beim Auftakt waren der Deutsche Hanfverband und die Living Soil Crew dabei. Eigenes Cannabis konnte gegen einen kleinen Betrag getestet werden. Es gab einen Preis für den höchsten Messwert sowie einen zweiten und dritten Platz. Den Bericht findest du im Blog." },
    ],
  },
  {
    id: "event-1", slug: "offener-austausch", title: "Offener Austausch in Kassel", type: "Kennenlernen",
    status: "demo", phase: "upcoming", startsAt: null, endsAt: null,
    dateLabel: "Termin offen", timeLabel: "Uhrzeit noch offen", location: "Kassel · Treffpunkt noch offen",
    description: "Ein Beispiel für ein lockeres Kennenlernen mit Raum für Fragen, Perspektiven und neue Ideen.",
    body: [{ heading: "Ein mögliches Format", text: "Ein offener Austausch könnte Interessierte in Kassel zusammenbringen. Es könnten Fragen gesammelt und Ideen für lokale Informationsangebote besprochen werden. Dies ist ein Demo-Inhalt, keine angekündigte Veranstaltung." }, { heading: "Termin und Teilnahme", text: "Datum, Uhrzeit, Ort, Veranstalter und Teilnahmebedingungen sind nicht bestätigt. Es gibt keine Anmeldung und keinen Kalendereintrag. Verbindliche Termine findest du ausschließlich in den offiziellen Ankündigungen." }],
  },
  {
    id: "event-2", slug: "werkstatt-fuer-ideen", title: "Ideenwerkstatt: gemeinsam aktiv werden", type: "Workshop",
    status: "demo", phase: "upcoming", startsAt: null, endsAt: null,
    dateLabel: "Termin offen", timeLabel: "Uhrzeit noch offen", location: "Kassel · Ort noch offen",
    description: "Ein beispielhafter Workshop, um aus ersten Gedanken konkrete Ideen für lokales Engagement zu entwickeln.",
    body: [{ heading: "Von der Idee zum nächsten Schritt", text: "In einem solchen Workshop könnten kleine Teams Themen sammeln, Materialien entwerfen und Aufgaben verteilen. Der Ablauf ist ein realistisches Beispiel, kein bestehendes Angebot der Ortsgruppe." }, { heading: "Noch keine Veranstaltung", text: "Es sind keine echten Termine oder Orte hinterlegt. Vor einer Ankündigung müssen Veranstalter, Organisation, Zugänglichkeit und Teilnahmebedingungen geklärt werden." }],
  },
  {
    id: "event-3", slug: "beispiel-rueckblick-infostand", title: "Rückblick: Gespräche am Infostand", type: "Aktion",
    status: "demo", phase: "past", startsAt: null, endsAt: null,
    dateLabel: "Beispiel-Rückblick", timeLabel: "Kein tatsächlicher Termin", location: "Beispielort · Kassel",
    description: "So könnte ein Veranstaltungsrückblick aussehen. Diese Aktion hat nicht nachweislich stattgefunden.",
    body: [{ heading: "Beispiel für das Archiv", text: "Ein Rückblick könnte Themen, Materialien und Erfahrungen einer Aktion dokumentieren. Dieser Archiveintrag ist vollständig erfunden und zeigt ausschließlich die Darstellung eines vergangenen Termins." }, { heading: "Was hier später stehen könnte", text: "Nach einer echten Veranstaltung wären ein freigegebener Bericht, bestätigte Angaben und gegebenenfalls Fotos mit geklärten Rechten sinnvoll. Es werden hier keine Teilnahmezahlen oder Aussagen tatsächlicher Personen erfunden." }],
  },
];
export function formatDate(date: string) { return new Intl.DateTimeFormat("de-DE", { day: "2-digit", month: "long", year: "numeric", timeZone: "Europe/Berlin" }).format(new Date(`${date}T12:00:00Z`)); }
export function getPosts() { return [...posts].sort((a, b) => b.date.localeCompare(a.date)); }
export function getEvents(phase: Event["phase"]) { return events.filter(event => event.phase === phase); }
