// Client content. DEMO: Zahnkranz is fictional, so prices, reviews and people are invented.
// Keywords and titles come from client/seo-plan.md.

export type Faq = { q: string; a: string };
export type Price = { label: string; price: string; note?: string };

export const services = [
  {
    slug: 'velo-service-winterthur',
    motif: 'service',
    title: 'Velo-Service & Reparatur',
    h1: 'Veloservice in Winterthur',
    metaTitle: 'Veloservice Winterthur ab CHF 89',
    metaDescription:
      'Veloservice in Winterthur: Basic ab CHF 89, Full ab CHF 169. Kleine Reparaturen oft am selben Tag. Jetzt Termin für Ihr Velo anfragen.',
    summary: 'Service, Platten, Bremsen, Schaltung. Kleine Reparaturen oft am selben Tag.',
    intro:
      'Ihr Velo bremst schlecht, die Kette springt oder der Reifen ist platt? Wir bringen es wieder in Ordnung, schnell und zu einem Preis, den Sie vorher kennen.',
    prices: [
      { label: 'Basic-Service', price: 'CHF 89', note: 'Bremsen, Schaltung, Reifendruck und Licht prüfen und einstellen' },
      { label: 'Full-Service', price: 'CHF 169', note: 'Basic plus Reinigung, Lager kontrollieren, Laufräder zentrieren' },
      { label: 'Platten flicken', price: 'ab CHF 25', note: 'inkl. neuem Schlauch' },
      { label: 'Bremsen einstellen', price: 'ab CHF 20' },
    ] as Price[],
    body: [
      'Ein Veloservice einmal im Jahr hält Ihr Velo sicher und spart Geld: Wer Kette und Bremsbeläge rechtzeitig wechselt, muss Kassette und Felgen nicht ersetzen. Am meisten los ist im Frühling. Wer vorher kommt, hat sein Velo am schnellsten zurück.',
      'Beim Basic-Service prüfen und stellen wir alles ein, was für die Sicherheit zählt: Bremsen, Schaltung, Reifen und Beleuchtung. Der Full-Service geht tiefer: Wir reinigen den Antrieb, kontrollieren Steuersatz, Tretlager und Naben und zentrieren die Laufräder.',
      'Verschleissteile wie Kette, Bremsbeläge oder Reifen ersetzen wir erst nach Ihrer Freigabe. Sie bekommen vorher eine SMS mit Preis. Sie zahlen nie für etwas, das Sie nicht bestellt haben.',
      'Kleine Reparaturen wie einen Platten oder eine verstellte Schaltung erledigen wir meist am selben Tag, wenn Sie das Velo bis 10:00 Uhr bringen. Wir reparieren alle gängigen Marken, auch Velos, die Sie nicht bei uns gekauft haben.',
    ],
    faqs: [
      { q: 'Was ist der Unterschied zwischen Basic- und Full-Service?', a: 'Der Basic-Service (CHF 89) prüft und stellt Bremsen, Schaltung, Reifendruck und Licht ein. Der Full-Service (CHF 169) enthält zusätzlich Reinigung des Antriebs, Kontrolle der Lager und das Zentrieren der Laufräder.' },
      { q: 'Wie lange dauert ein Veloservice?', a: 'Meist zwei bis drei Arbeitstage. Bei der Annahme nennen wir Ihnen den genauen Abholtermin. Kleine Reparaturen erledigen wir oft am selben Tag.' },
      { q: 'Reparieren Sie Velos, die ich nicht bei Ihnen gekauft habe?', a: 'Ja. Wir reparieren alle gängigen Marken, vom Alltagsvelo bis zum Rennvelo.' },
    ] as Faq[],
  },
  {
    slug: 'e-bike-service-winterthur',
    motif: 'ebike',
    title: 'E-Bike-Service',
    h1: 'E-Bike Service in Winterthur',
    metaTitle: 'E-Bike Service Winterthur ab CHF 139',
    metaDescription:
      'E-Bike Service in Winterthur ab CHF 139: Bosch und Shimano Steps, Diagnose und Software-Update. Termin online anfragen oder anrufen.',
    summary: 'Bosch und Shimano Steps: Diagnose, Software-Update, Service.',
    intro:
      'Ein E-Bike ist ein Velo mit Motor, Akku und Software. Wir kümmern uns um alles drei: als Servicepartner für Bosch und Shimano Steps, mit Diagnosegerät und Erfahrung.',
    prices: [
      { label: 'E-Bike-Service', price: 'ab CHF 139', note: 'Service plus Systemdiagnose und Software-Update' },
      { label: 'Systemdiagnose', price: 'CHF 49', note: 'Fehler auslesen, Akku-Zustand prüfen' },
      { label: 'Ersatzvelo', price: 'gratis', note: 'während des Services, solange verfügbar' },
    ] as Price[],
    body: [
      'E-Bikes sind schwerer und schneller als normale Velos. Bremsen, Reifen und Kette verschleissen deshalb früher. Wir empfehlen einen Service mindestens einmal pro Jahr oder alle 3000 Kilometer.',
      'Beim E-Bike-Service machen wir alles, was zum Velo-Service gehört, und dazu die Elektronik: Wir lesen das System mit dem Diagnosegerät des Herstellers aus, spielen Software-Updates auf, prüfen Akku, Stecker und Kabel und testen den Motor unter Last.',
      'Wir sind zertifizierter Servicepartner für Bosch und Shimano Steps. Andere Systeme schauen wir uns gerne an: Rufen Sie kurz an, dann sagen wir Ihnen ehrlich, ob wir helfen können.',
      'Damit Sie nicht auf Ihr E-Bike verzichten müssen, leihen wir Ihnen während des Services ein Ersatzvelo, solange eines verfügbar ist.',
    ],
    faqs: [
      { q: 'Was kostet ein E-Bike-Service?', a: 'Ab CHF 139 inklusive Diagnose und Software-Update. Brauchen Bremsen, Kette oder Reifen Ersatz, nennen wir Ihnen den Preis vorher.' },
      { q: 'Wie oft braucht ein E-Bike einen Service?', a: 'Mindestens einmal pro Jahr, bei Vielfahrern etwa alle 3000 Kilometer.' },
      { q: 'Machen Sie Software-Updates für Bosch und Shimano Steps?', a: 'Ja. Als zertifizierter Servicepartner lesen wir das System mit dem Original-Diagnosegerät aus und spielen Updates auf.' },
    ] as Faq[],
  },
  {
    slug: 'bikefitting-winterthur',
    motif: 'fitting',
    title: 'Bikefitting',
    h1: 'Bikefitting in Winterthur',
    metaTitle: 'Bikefitting Winterthur: 90 Minuten für CHF 220',
    metaDescription:
      'Bikefitting in Winterthur: 90 Minuten Analyse für Rennvelo, Gravel und E-Bike, CHF 220. Weniger Schmerzen, mehr Power. Jetzt Termin anfragen.',
    summary: '90 Minuten, die jede Fahrt angenehmer machen.',
    intro:
      'Schmerzen in Knie, Rücken oder Handgelenken kommen oft nicht vom Fahren, sondern von der Sitzposition. Beim Bikefitting stellen wir Ihr Velo auf Ihren Körper ein.',
    prices: [
      { label: 'Bikefitting', price: 'CHF 220', note: '90 Minuten, inkl. Einstellung am Velo' },
      { label: 'Nachtermin', price: 'gratis', note: 'nach 4 Wochen, 20 Minuten' },
    ] as Price[],
    body: [
      'Wir beginnen mit einem Gespräch: Wo tut es weh, wie viel fahren Sie, was haben Sie vor? Danach messen wir Beweglichkeit, Beinlänge und Fussstellung und schauen Ihnen auf der Rolle beim Fahren zu.',
      'Dann stellen wir ein: Sattelhöhe, Sattelposition, Lenkerhöhe, Vorbau, Cleats. Jede Änderung testen Sie sofort. Am Ende bekommen Sie Ihre Masse schriftlich, damit Sie sie auf jedes neue Velo übertragen können.',
      'Bikefitting lohnt sich für Rennvelo- und Gravel-Fahrer, für Pendlerinnen mit langen Strecken und für alle, die nach dem Velofahren Schmerzen haben. Auch E-Bikes lassen sich einstellen.',
      'Nach vier Wochen kommen Sie zu einem kurzen Nachtermin. Kleine Anpassungen nach den ersten Kilometern sind normal und im Preis inbegriffen.',
    ],
    faqs: [
      { q: 'Was kostet ein Bikefitting in Winterthur?', a: 'CHF 220 für 90 Minuten, inklusive Einstellung am Velo und einem kurzen Nachtermin nach vier Wochen.' },
      { q: 'Für wen lohnt sich ein Bikefitting?', a: 'Für alle mit Schmerzen in Nacken, Rücken, Knien oder Handgelenken und für Rennvelo- und Gravel-Fahrer, die effizienter fahren wollen.' },
      { q: 'Was soll ich zum Bikefitting mitbringen?', a: 'Ihr Velo, Ihre Veloschuhe und die Kleidung, in der Sie normalerweise fahren.' },
    ] as Faq[],
  },
  {
    slug: 'abholservice-winterthur',
    motif: 'pickup',
    title: 'Abhol- und Bringservice',
    h1: 'Velo Abholservice in Winterthur',
    metaTitle: 'Velo Abholservice Winterthur ab CHF 25',
    metaDescription:
      'Wir holen Ihr Velo in Winterthur ab und bringen es repariert zurück. Hin und zurück CHF 25. Abholung jetzt einfach online anfragen.',
    summary: 'Wir holen Ihr Velo ab und bringen es repariert zurück. CHF 25.',
    intro:
      'Keine Zeit, kein Auto, oder das Velo fährt nicht mehr? Wir holen es bei Ihnen zu Hause oder im Büro ab und bringen es repariert zurück.',
    prices: [
      { label: 'Abholen und Zurückbringen', price: 'CHF 25', note: 'in der Stadt Winterthur, plus Reparatur oder Service' },
      { label: 'Seuzach, Wiesendangen, Elsau', price: 'CHF 40' },
    ] as Price[],
    body: [
      'So funktioniert es: Sie fragen die Abholung online oder per Telefon an und beschreiben kurz, was kaputt ist. Wir bestätigen ein Zeitfenster von zwei Stunden, holen das Velo ab und melden uns mit einem Kostenvoranschlag, bevor wir etwas reparieren.',
      'Wir holen in der ganzen Stadt Winterthur ab: Altstadt, Töss, Veltheim, Wülflingen, Oberwinterthur, Seen und Mattenbach. Nach Seuzach, Wiesendangen und Elsau kommen wir für CHF 40.',
      'Auch für Firmen: Wir holen mehrere Velos auf einmal ab und machen den Frühlings-Service für Ihre Velopendler direkt in einem Durchgang.',
      'Bezahlen können Sie bei der Rückgabe mit TWINT oder Karte, oder per Rechnung.',
    ],
    faqs: [
      { q: 'Was kostet der Abholservice?', a: 'CHF 25 für Abholen und Zurückbringen in der Stadt Winterthur, CHF 40 nach Seuzach, Wiesendangen und Elsau. Dazu kommt die Reparatur.' },
      { q: 'Wo holen Sie ab?', a: 'In der ganzen Stadt Winterthur sowie in Seuzach, Wiesendangen und Elsau. Zu Hause, im Büro oder am Bahnhof, wenn Sie dabei sind.' },
      { q: 'Wie bezahle ich?', a: 'Bei der Rückgabe mit TWINT oder Karte, oder per Rechnung.' },
    ] as Faq[],
  },
];

export const faqs: Faq[] = [
  { q: 'Was kostet ein Veloservice in Winterthur?', a: 'Der Basic-Service kostet CHF 89, der Full-Service CHF 169. Verschleissteile wie Bremsbeläge oder Ketten ersetzen wir nur nach Ihrer Freigabe.' },
  { q: 'Wie schnell habe ich mein Velo zurück?', a: 'Kleine Reparaturen erledigen wir oft am selben Tag, wenn Sie das Velo bis 10:00 Uhr bringen. Bei grösseren Arbeiten nennen wir den Termin bei der Annahme.' },
  { q: 'Holen Sie mein Velo auch ab?', a: 'Ja, in der Stadt Winterthur für CHF 25 hin und zurück. Sie fragen online an, wir nennen ein Zeitfenster.' },
  { q: 'Reparieren Sie auch E-Bikes?', a: 'Ja. Wir sind Servicepartner für Bosch und Shimano Steps. Der E-Bike-Service kostet ab CHF 139.' },
  { q: 'Wie oft sollte mein Velo in den Service?', a: 'Einmal pro Jahr, idealerweise vor dem Frühling. Wer täglich pendelt, kommt besser zweimal.' },
  { q: 'Muss ich einen Termin vereinbaren?', a: 'Für einen Service ja, online oder per Telefon. Für kleine Reparaturen können Sie auch ohne Termin vorbeikommen, am besten vor 10:00 Uhr.' },
  { q: 'Sind die Preise fix?', a: 'Die Preise sind Ausgangspreise. Zusatzarbeiten melden wir vorher per SMS mit Preis und machen sie nur, wenn Sie zustimmen.' },
];

// DEMO reviews (fictional). On a real site: only real reviews, with permission.
export const reviews: { author: string; text: string; rating: number; source: string }[] = [
  { author: 'Sandra M.', text: 'Platten am Morgen, um 10 Uhr abgegeben, am Abend wieder gefahren. Und der Preis war genau der auf der Website.', rating: 5, source: 'Google' },
  { author: 'Peter K.', text: 'Endlich jemand, der mein E-Bike versteht. Fehler ausgelesen, Software aktualisiert, alles erklärt. Gerne wieder.', rating: 5, source: 'Google' },
  { author: 'Lea R.', text: 'Nach dem Bikefitting keine Knieschmerzen mehr. 90 Minuten, die sich gelohnt haben.', rating: 5, source: 'Google' },
];

export const team: { name: string; role: string; bio: string; initials: string }[] = [
  { name: 'Mira Steiner', role: 'Gründerin, Velomechanikerin EFZ', bio: 'Hat Zahnkranz 2014 gegründet. Repariert am liebsten alte Stahlrahmen.', initials: 'MS' },
  { name: 'Jonas Amrein', role: 'E-Bike-Spezialist', bio: 'Zertifiziert für Bosch und Shimano Steps. Findet jeden Wackelkontakt.', initials: 'JA' },
  { name: 'Aylin Kaya', role: 'Velomechanikerin, Bikefitting', bio: 'Fährt Gravel-Rennen und stellt Velos so ein, dass nichts mehr weh tut.', initials: 'AK' },
];
