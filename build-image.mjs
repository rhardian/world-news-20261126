import { writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));

const RC = {
  NAM: '#1D4ED8',      // N. America
  LATAM: '#6D28D9',    // Latin Am. & Carib.
  EUR: '#1E3A8A',      // Europe
  RUKR: '#991B1B',     // Russia & Ukraine
  MIDEAST: '#B45309',  // Middle East
  NAF: '#A16207',      // North Africa
  SSAF: '#047857',     // Sub-Saharan Africa
  EASIA: '#7C2D12',    // East Asia
  SSEASIA: '#0F766E',  // South & SE Asia
  OCORB: '#0369A1',    // Oceania & Orbit
};

function tagCss(st) {
  if (st === 'OFFICIAL') return 'background:#065F46;color:#FFFFFF;';
  if (st === 'CONFIRMED') return 'background:#1E40AF;color:#FFFFFF;';
  if (st === 'REPORTED') return 'background:#92400E;color:#FFFFFF;';
  return 'background:#991B1B;color:#FFFFFF;';
}

const HEROES = [
  {
    id: '01',
    num: 1,
    color: RC.NAM,
    place: 'UNITED STATES · WEATHER',
    tag: 'CONFIRMED',
    title: 'Storm blacks out 900,000+',
    body: 'Thanksgiving gales up to 60 mph and coastal floods cut power from Virginia to New Jersey and disrupt 1,300+ flights, leaving NYC’s 100th parade route empty.',
    why: 'Busiest US travel holiday hit; parade moved to Saturday',
    src: 'CBS · Guardian · WaPo',
    svg: `<svg viewBox="0 0 326 98" width="100%" height="98" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0B192C"/>
          <stop offset="100%" stop-color="#1E3E62"/>
        </linearGradient>
      </defs>
      <rect width="326" height="98" fill="url(#sky1)"/>
      <!-- Snow/flood ground -->
      <path d="M0 80 Q90 73 180 81 T326 78 L326 98 L0 98 Z" fill="#CBD5E1"/>
      <path d="M0 87 Q120 82 326 88 L326 98 L0 98 Z" fill="#94A3B8"/>
      <!-- Darkened suburban house & NYC skyline -->
      <rect x="16" y="34" width="28" height="48" fill="#0F172A"/>
      <rect x="48" y="20" width="34" height="62" fill="#172554"/>
      <rect x="86" y="40" width="26" height="42" fill="#0F172A"/>
      <polygon points="124,54 156,34 188,54" fill="#334155"/>
      <rect x="130" y="54" width="52" height="27" fill="#1E293B"/>
      <rect x="142" y="61" width="10" height="9" fill="#0F172A"/>
      <rect x="160" y="61" width="10" height="9" fill="#38BDF8" opacity="0.25"/>
      <!-- Leaning utility poles & snapped sparking cable -->
      <line x1="228" y1="22" x2="218" y2="84" stroke="#E2E8F0" stroke-width="3.5"/>
      <line x1="213" y1="29" x2="241" y2="33" stroke="#E2E8F0" stroke-width="2.5"/>
      <line x1="292" y1="26" x2="286" y2="84" stroke="#CBD5E1" stroke-width="3"/>
      <path d="M182 44 Q202 58 218 30" fill="none" stroke="#94A3B8" stroke-width="1.6"/>
      <path d="M238 33 Q255 68 272 76" fill="none" stroke="#FDE047" stroke-width="1.8" stroke-dasharray="5 3"/>
      <polygon points="271,64 280,75 273,76 283,88 267,78 273,76" fill="#FACC15"/>
      <!-- Driving gale rain streaks -->
      <g stroke="#BAE6FD" stroke-width="1.4" opacity="0.6">
        <line x1="42" y1="6" x2="24" y2="32"/><line x1="88" y1="8" x2="70" y2="34"/>
        <line x1="136" y1="6" x2="118" y2="32"/><line x1="184" y1="9" x2="166" y2="35"/>
        <line x1="256" y1="7" x2="238" y2="33"/><line x1="308" y1="10" x2="290" y2="36"/>
        <line x1="112" y1="42" x2="96" y2="66"/><line x1="206" y1="46" x2="190" y2="70"/>
      </g>
      <rect x="148" y="74" width="170" height="18" rx="3" fill="#0F172A" opacity="0.92"/>
      <text x="233" y="86" text-anchor="middle" fill="#FDE047" font-family="Arial,sans-serif" font-size="10.5" font-weight="800">900,000+ WITHOUT POWER</text>
    </svg>`
  },
  {
    id: '02',
    num: 2,
    color: RC.MIDEAST,
    place: 'KUWAIT · MIDDLE EAST',
    tag: 'CONFIRMED',
    title: '2 Italians die in Kuwait',
    body: 'A drone strike on an air-defence site kills two Italian Rheinmetall technicians and injures two others; Kuwait and Rome blame Iran, which denies involvement.',
    why: 'Jazan Aramco refinery in Saudi Arabia also hit on Thursday',
    src: 'BBC · Al Jazeera',
    svg: `<svg viewBox="0 0 326 98" width="100%" height="98" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="sky2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1A120B"/>
          <stop offset="100%" stop-color="#4A2511"/>
        </linearGradient>
      </defs>
      <rect width="326" height="98" fill="url(#sky2)"/>
      <rect y="78" width="326" height="20" fill="#271C19"/>
      <!-- Kuwait Towers iconic silhouette -->
      <line x1="252" y1="18" x2="252" y2="78" stroke="#D6D3D1" stroke-width="3"/>
      <circle cx="252" cy="39" r="9.5" fill="#0D9488" stroke="#CCFBF1" stroke-width="1"/>
      <circle cx="252" cy="56" r="6.5" fill="#0F766E" stroke="#CCFBF1" stroke-width="0.8"/>
      <line x1="274" y1="28" x2="274" y2="78" stroke="#D6D3D1" stroke-width="2.5"/>
      <circle cx="274" cy="50" r="7.5" fill="#0D9488" stroke="#CCFBF1" stroke-width="0.9"/>
      <line x1="291" y1="38" x2="291" y2="78" stroke="#A8A29E" stroke-width="2"/>
      <!-- Air-defence radar dome & base -->
      <rect x="44" y="60" width="66" height="18" rx="2" fill="#57534E"/>
      <path d="M60 60 A18 18 0 0 1 96 60 Z" fill="#E7E5E4"/>
      <line x1="78" y1="42" x2="78" y2="32" stroke="#F5F5F4" stroke-width="2.5"/>
      <!-- Intercept arc + aerial burst + delta drone -->
      <path d="M92 54 Q124 24 156 32" fill="none" stroke="#FDE047" stroke-width="2" stroke-dasharray="4 3"/>
      <circle cx="160" cy="32" r="18" fill="#F97316" opacity="0.38"/>
      <polygon points="160,12 165,25 179,21 169,32 178,43 164,39 158,52 154,38 141,41 151,31 143,20 155,25" fill="#FACC15"/>
      <polygon points="196,19 224,24 206,31" fill="#FB7185"/>
      <rect x="136" y="74" width="182" height="18" rx="3" fill="#0F172A" opacity="0.92"/>
      <text x="227" y="86" text-anchor="middle" fill="#FCA5A5" font-family="Arial,sans-serif" font-size="10.2" font-weight="800">2 RHEINMETALL STAFF KILLED</text>
    </svg>`
  },
  {
    id: '03',
    num: 3,
    color: RC.EUR,
    place: 'BRUSSELS · EUROPE',
    tag: 'OFFICIAL',
    title: 'EU splits; De Cos gets ECB',
    body: 'Leaders deadlock on the €1.58tn 2028–34 budget and a €45bn Ukraine loan after 12+ hours, but back Spain’s Pablo Hernández de Cos to succeed Lagarde.',
    why: 'Sets eurozone chief from Feb 2027; budget pushed to Dec',
    src: 'EU Council · FT · Reuters',
    svg: `<svg viewBox="0 0 326 98" width="100%" height="98" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="sky3" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#172554"/>
          <stop offset="100%" stop-color="#1E3A8A"/>
        </linearGradient>
      </defs>
      <rect width="326" height="98" fill="url(#sky3)"/>
      <!-- Fractured EU budget arc on left -->
      <path d="M24 72 A58 24 0 0 1 108 52 L102 72 Z" fill="#60A5FA" opacity="0.38"/>
      <path d="M118 52 A58 24 0 0 1 196 72 L124 72 Z" fill="#F87171" opacity="0.42"/>
      <circle cx="110" cy="40" r="25" fill="none" stroke="#FACC15" stroke-width="3" stroke-dasharray="6 5.8"/>
      <polyline points="109,14 105,28 114,38 107,54 112,66" fill="none" stroke="#EF4444" stroke-width="2.5"/>
      <!-- ECB Euro monument on right -->
      <rect x="218" y="16" width="90" height="54" rx="5" fill="#1D4ED8" stroke="#93C5FD" stroke-width="1.5"/>
      <text x="263" y="42" text-anchor="middle" fill="#FACC15" font-family="Georgia,serif" font-size="24" font-weight="700">€ ECB</text>
      <text x="263" y="60" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="10.5" font-weight="800">DE COS PICKED</text>
      <rect x="140" y="74" width="178" height="18" rx="3" fill="#0F172A" opacity="0.92"/>
      <text x="229" y="86" text-anchor="middle" fill="#FDE047" font-family="Arial,sans-serif" font-size="10.5" font-weight="800">€1.58TN &amp; €45BN DEFERRED</text>
    </svg>`
  }
];

const TILES = [
  {
    id: '04', num: 4, color: RC.RUKR, place: 'KYIV & ODESA', tag: 'OFFICIAL',
    title: 'Russia fires 113 drones',
    body: 'Ukraine downs 87 overnight; missiles wound 7 at a Kyiv mall and hit Black Sea grain ships. (Ukr. Air Force · NV)',
    svg: `<svg viewBox="0 0 92 72" width="92" height="72"><rect width="92" height="72" rx="3" fill="#1E1B4B"/><rect x="8" y="36" width="32" height="36" fill="#312E81"/><circle cx="26" cy="32" r="9" fill="#F97316"/><circle cx="26" cy="32" r="5" fill="#FACC15"/><line x1="6" y1="8" x2="25" y2="30" stroke="#F87171" stroke-width="2.2" stroke-dasharray="4 2"/><path d="M46 54 L86 54 L81 65 L51 65 Z" fill="#64748B"/><rect x="56" y="46" width="18" height="8" fill="#FBBF24"/></svg>`
  },
  {
    id: '05', num: 5, color: RC.EASIA, place: 'SEOUL', tag: 'OFFICIAL',
    title: 'Korea rate up to 3.25%',
    body: 'Bank of Korea votes 5–2 for a +25bp hike on AI chip export strength and sticky inflation. (BOK · Yonhap)',
    svg: `<svg viewBox="0 0 92 72" width="92" height="72"><rect width="92" height="72" rx="3" fill="#FEF3C7"/><rect x="10" y="46" width="14" height="20" fill="#94A3B8"/><rect x="29" y="39" width="14" height="27" fill="#64748B"/><rect x="48" y="32" width="14" height="34" fill="#475569"/><rect x="67" y="18" width="15" height="48" fill="#C2410C"/><polyline points="16,40 36,33 55,26 74,13" fill="none" stroke="#991B1B" stroke-width="2.8"/><polygon points="74,9 81,16 70,17" fill="#991B1B"/></svg>`
  },
  {
    id: '06', num: 6, color: RC.MIDEAST, place: 'DEIR AL-BALAH', tag: 'OFFICIAL',
    title: 'Strike kills Hamas figure',
    body: 'Israeli raid kills Khaled Abu Nada and his wife as Katz warns 1m Gazans face relocation. (Gov.il · CNN)',
    svg: `<svg viewBox="0 0 92 72" width="92" height="72"><rect width="92" height="72" rx="3" fill="#292524"/><rect x="10" y="32" width="24" height="40" fill="#57534E"/><rect x="38" y="40" width="22" height="32" fill="#44403C"/><circle cx="35" cy="28" r="11" fill="#EA580C" opacity="0.85"/><circle cx="44" cy="19" r="9" fill="#78716C"/><polygon points="62,64 73,46 84,64" fill="#E7E5E4"/></svg>`
  },
  {
    id: '07', num: 7, color: RC.SSEASIA, place: 'DHAKA BELT', tag: 'CONFIRMED',
    title: '400 garment plants shut',
    body: 'Bangladesh workers reject ৳17,000 pay floor, block two highways and clash with police. (Daily Star · TBS)',
    svg: `<svg viewBox="0 0 92 72" width="92" height="72"><rect width="92" height="72" rx="3" fill="#CCFBF1"/><polygon points="8,64 8,36 24,26 24,36 40,26 40,36 56,26 56,64" fill="#1E293B"/><rect x="62" y="18" width="8" height="46" fill="#475569"/><rect x="18" y="45" width="28" height="11" rx="2" fill="#DC2626"/><line x1="22" y1="48" x2="42" y2="53" stroke="#FFF" stroke-width="2"/><circle cx="77" cy="40" r="9" fill="#94A3B8" opacity="0.7"/></svg>`
  },
  {
    id: '08', num: 8, color: RC.EUR, place: 'LONDON', tag: 'OFFICIAL',
    title: 'UK migration down to 77k',
    body: 'ONS says net inflow in year to June fell from 204,000 to lowest non-COVID level since 1997. (ONS · Guardian)',
    svg: `<svg viewBox="0 0 92 72" width="92" height="72"><rect width="92" height="72" rx="3" fill="#EFF6FF"/><rect x="14" y="16" width="20" height="48" fill="#1E3A8A"/><rect x="56" y="44" width="20" height="20" fill="#2563EB"/><path d="M38 22 L54 40" stroke="#DC2626" stroke-width="3"/><polygon points="56,42 47,41 54,34" fill="#DC2626"/></svg>`
  },
  {
    id: '09', num: 9, color: RC.SSEASIA, place: 'BANGKOK', tag: 'CONFIRMED',
    title: 'Refinery blast hurts nine',
    body: 'Explosion and fire at Bangchak oil facility injure nine people, three critically. (AP · BBC)',
    svg: `<svg viewBox="0 0 92 72" width="92" height="72"><rect width="92" height="72" rx="3" fill="#1E293B"/><rect x="12" y="34" width="20" height="32" rx="2" fill="#94A3B8"/><rect x="36" y="38" width="24" height="28" rx="2" fill="#CBD5E1"/><rect x="66" y="18" width="8" height="48" fill="#64748B"/><path d="M44 38 C36 16, 62 10, 56 34 C66 22, 72 34, 58 44 Z" fill="#F97316"/><circle cx="50" cy="32" r="7" fill="#FACC15"/></svg>`
  },
  {
    id: '10', num: 10, color: RC.NAM, place: 'WASHINGTON', tag: 'OFFICIAL',
    title: 'FCC clears 1m SpaceX sats',
    body: 'Approves ‘Starmind’ orbital AI data-centre constellation despite debris warnings. (FCC · AFP)',
    svg: `<svg viewBox="0 0 92 72" width="92" height="72"><rect width="92" height="72" rx="3" fill="#0B1120"/><path d="M0 72 Q46 34 92 72 Z" fill="#1D4ED8"/><path d="M8 52 Q46 12 84 52" fill="none" stroke="#60A5FA" stroke-width="1.8" stroke-dasharray="3 3"/><g fill="#FACC15"><circle cx="20" cy="36" r="3"/><circle cx="37" cy="26" r="3"/><circle cx="55" cy="26" r="3"/><circle cx="72" cy="36" r="3"/></g></svg>`
  },
  {
    id: '11', num: 11, color: RC.SSAF, place: 'BISSAU', tag: 'OFFICIAL',
    title: 'Junta delays vote to 2028',
    body: 'Guinea-Bissau military rulers scrap Dec 2026 elections, extending transition two years. (Reuters · AJ)',
    svg: `<svg viewBox="0 0 92 72" width="92" height="72"><rect width="92" height="72" rx="3" fill="#ECFDF5"/><rect x="12" y="16" width="44" height="42" rx="4" fill="#FFFFFF" stroke="#065F46" stroke-width="2"/><rect x="12" y="16" width="44" height="12" fill="#DC2626"/><line x1="18" y1="52" x2="50" y2="33" stroke="#DC2626" stroke-width="3"/><line x1="18" y1="33" x2="50" y2="52" stroke="#DC2626" stroke-width="3"/><path d="M60 38 L80 38" stroke="#065F46" stroke-width="3"/><polygon points="84,38 75,32 75,44" fill="#065F46"/></svg>`
  },
  {
    id: '12', num: 12, color: RC.LATAM, place: 'BUENOS AIRES', tag: 'OFFICIAL',
    title: 'Milei bars money printing',
    body: 'Argentina’s Deputies pass BCRA charter reform banning central-bank deficit financing. (Al Jazeera)',
    svg: `<svg viewBox="0 0 92 72" width="92" height="72"><rect width="92" height="72" rx="3" fill="#F5F3FF"/><polygon points="10,28 36,14 62,28" fill="#4C1D95"/><rect x="14" y="28" width="44" height="30" fill="#DDD6FE" stroke="#4C1D95" stroke-width="1.8"/><line x1="25" y1="28" x2="25" y2="58" stroke="#4C1D95" stroke-width="2.5"/><line x1="36" y1="28" x2="36" y2="58" stroke="#4C1D95" stroke-width="2.5"/><line x1="47" y1="28" x2="47" y2="58" stroke="#4C1D95" stroke-width="2.5"/><circle cx="71" cy="44" r="13" fill="#FEE2E2" stroke="#DC2626" stroke-width="2.6"/><line x1="62" y1="53" x2="80" y2="35" stroke="#DC2626" stroke-width="2.6"/></svg>`
  },
];

const STATS = [
  { num: '900,000+', label: 'US customers without power on Thanksgiving' },
  { num: '113', label: 'Russian drones fired at Ukraine; 87 downed' },
  { num: '3.25%', label: 'Bank of Korea key rate after +25bp hike' },
  { num: '77,000', label: 'UK net migration, lowest since 1997' },
  { num: '€45bn', label: 'EU loan for Kyiv deferred to December' },
];

const DISPATCHES = [
  // Col 1: 13–24
  { n: 13, c: RC.SSAF, city: 'DR Congo', text: 'WHO/DRC say Bundibugyo Ebola outbreak hit 12,021 cases', src: 'Xinhua', st: 'OFFICIAL' },
  { n: 14, c: RC.NAF, city: 'Cairo', text: 'Prosecutors arrest driver over Ring Road 31-dead tanker fire', src: 'AFP', st: 'OFFICIAL' },
  { n: 15, c: RC.EUR, city: 'Ibiza', text: 'Malta-flagged diesel tanker sinks off Spain; 1 dead, 16 saved', src: 'Reuters', st: 'OFFICIAL' },
  { n: 16, c: RC.EUR, city: 'Cambridge', text: 'Anthony Williams guilty of 14 attempted train murders', src: 'AP', st: 'OFFICIAL' },
  { n: 17, c: RC.EUR, city: 'Paris', text: 'Court upholds order for Gérard Depardieu to stand rape trial', src: 'AFP', st: 'OFFICIAL' },
  { n: 18, c: RC.EUR, city: 'Belgrade', text: 'Serbia sets presidential vote for 27 Dec after Vučić exit', src: 'AP', st: 'OFFICIAL' },
  { n: 19, c: RC.EUR, city: 'London', text: 'RMT Tube drivers stage 24-hour Underground strike', src: 'TfL', st: 'CONFIRMED' },
  { n: 20, c: RC.EUR, city: 'Geneva', text: 'Gukesh–Sindarov World Chess Game 3 drawn; tied 1½–1½', src: 'FIDE', st: 'OFFICIAL' },
  { n: 21, c: RC.MIDEAST, city: 'Jazan', text: 'Projectile hits Saudi Aramco refinery, killing Nepalese worker', src: 'CNN', st: 'CONFIRMED' },
  { n: 22, c: RC.MIDEAST, city: 'Yemen', text: 'Saudi-led coalition says airstrikes hit 50 Houthi targets', src: 'AA', st: 'OFFICIAL' },
  { n: 23, c: RC.MIDEAST, city: 'Hormuz', text: 'IRGC claims two tankers hit mines off Oman; unverified', src: 'Tasnim', st: 'CLAIM' },
  { n: 24, c: RC.MIDEAST, city: 'Beirut', text: 'Minibus drivers’ street shootout kills two, wounds three', src: 'L’Orient', st: 'REPORTED' },
  // Col 2: 25–36
  { n: 25, c: RC.NAM, city: 'New York', text: 'US Eldridge group agrees to buy Lukoil’s foreign assets', src: 'AP', st: 'CONFIRMED' },
  { n: 26, c: RC.NAM, city: 'Ottawa', text: 'Canada tables Bill C-43 to enact federal budget measures', src: 'Parl.ca', st: 'OFFICIAL' },
  { n: 27, c: RC.RUKR, city: 'S. Russia', text: 'Ukrainian long-range drones hit Russian power sites', src: 'NV', st: 'REPORTED' },
  { n: 28, c: RC.SSAF, city: 'Nairobi', text: 'High Court blocks US-backed Laikipia Ebola quarantine site', src: 'AP', st: 'OFFICIAL' },
  { n: 29, c: RC.NAF, city: 'Khartoum', text: 'Sudanese families return to war-damaged capital districts', src: 'AFP', st: 'REPORTED' },
  { n: 30, c: RC.EASIA, city: 'Pyongyang', text: 'Kim Jong Un tours nuclear sites, urges wider tactical nukes', src: 'KCNA', st: 'OFFICIAL' },
  { n: 31, c: RC.EASIA, city: 'Hong Kong', text: 'Vigils mark 1 year since Wang Fuk Court fire killed 168', src: 'SCMP', st: 'CONFIRMED' },
  { n: 32, c: RC.EASIA, city: 'Beijing', text: 'China shuts 18+ golf courses in renewed anti-graft drive', src: 'AFP', st: 'CONFIRMED' },
  { n: 33, c: RC.SSEASIA, city: 'SE Asia', text: 'Nvidia halts AI server shipments to 4 ASEAN states & Brazil', src: 'FT', st: 'REPORTED' },
  { n: 34, c: RC.SSEASIA, city: 'Mumbai', text: 'India marks 18 years since 26/11 and Constitution Day', src: 'PTI', st: 'OFFICIAL' },
  { n: 35, c: RC.LATAM, city: 'Brasília & Haiti', text: 'Brazil protests US tariff plan; WHO’s Tedros gives Haiti $1m', src: 'AJ · WHO', st: 'OFFICIAL' },
  { n: 36, c: RC.OCORB, city: 'Orbit & Tas.', text: 'Progress 97 docks at ISS; Flinders Island fire burns 15,000 ha', src: 'NASA · ABC', st: 'OFFICIAL' },
];

// Keep single-event discipline on 35 & 36!
DISPATCHES[22] = { n: 35, c: RC.LATAM, city: 'Brasília', text: 'Brazil, China & Japan formally protest US 14-nation tariff plan', src: 'AJ · JT', st: 'CONFIRMED' };
DISPATCHES[23] = { n: 36, c: RC.OCORB, city: 'Earth Orbit', text: 'Roscosmos unpiloted Progress 97 cargo ship docks at ISS', src: 'NASA', st: 'OFFICIAL' };
// And swap #26 Ottawa for Tasmania Flinders Island bushfire so Oceania & Orbit has 2 (Orbit + Tasmania) and N. America has 3!
DISPATCHES[13] = { n: 26, c: RC.OCORB, city: 'Tasmania', text: 'Flinders Island bushfire burns 15,000 ha, destroys 6+ homes', src: 'ABC', st: 'OFFICIAL' };

const counts = {};
for (const x of [...HEROES, ...TILES]) counts[x.color] = (counts[x.color] || 0) + 1;
for (const d of DISPATCHES) counts[d.c] = (counts[d.c] || 0) + 1;

const REGION_PILLS = [
  { label: `EUROPE ${counts[RC.EUR]}`, c: RC.EUR },
  { label: `MID. EAST ${counts[RC.MIDEAST]}`, c: RC.MIDEAST },
  { label: `E. ASIA ${counts[RC.EASIA]}`, c: RC.EASIA },
  { label: `S/SE ASIA ${counts[RC.SSEASIA]}`, c: RC.SSEASIA },
  { label: `N. AMER. ${counts[RC.NAM]}`, c: RC.NAM },
  { label: `SUB-SAH. ${counts[RC.SSAF]}`, c: RC.SSAF },
  { label: `RUS–UKR ${counts[RC.RUKR]}`, c: RC.RUKR },
  { label: `LAT. AM. ${counts[RC.LATAM]}`, c: RC.LATAM },
  { label: `N. AFR. ${counts[RC.NAF]}`, c: RC.NAF },
  { label: `OCEANIA/ORBIT ${counts[RC.OCORB]}`, c: RC.OCORB },
];
const total = Object.values(counts).reduce((a, b) => a + b, 0);
console.log('v3 total stories:', total, REGION_PILLS.map(p => p.label).join(' | '));

function locatorMapSvg() {
  const pins = [
    { n: 1, x: 58, y: 42, c: RC.NAM },
    { n: 10, x: 46, y: 50, c: RC.NAM },
    { n: 12, x: 74, y: 102, c: RC.LATAM },
    { n: 8, x: 108, y: 31, c: RC.EUR },
    { n: 3, x: 118, y: 36, c: RC.EUR },
    { n: 4, x: 135, y: 36, c: RC.RUKR },
    { n: 11, x: 101, y: 68, c: RC.SSAF },
    { n: 6, x: 138, y: 50, c: RC.MIDEAST },
    { n: 2, x: 151, y: 54, c: RC.MIDEAST },
    { n: 7, x: 176, y: 56, c: RC.SSEASIA },
    { n: 9, x: 187, y: 67, c: RC.SSEASIA },
    { n: 5, x: 204, y: 42, c: RC.EASIA },
  ];
  return `<svg viewBox="0 0 232 122" width="100%" height="122" xmlns="http://www.w3.org/2000/svg">
    <rect width="232" height="122" rx="4" fill="#0F2439"/>
    <path d="M12 20 L38 14 L68 18 L76 32 L66 50 L56 57 L46 52 L32 40 L14 30 Z" fill="#D6CFC2"/>
    <path d="M62 62 L86 68 L90 88 L78 114 L70 110 L64 84 Z" fill="#D6CFC2"/>
    <path d="M104 18 L142 16 L148 34 L134 43 L106 42 Z" fill="#D6CFC2"/>
    <path d="M102 46 L140 46 L149 66 L138 102 L124 103 L116 78 L100 66 Z" fill="#D6CFC2"/>
    <path d="M142 18 L216 20 L220 48 L198 70 L178 69 L162 58 L144 58 Z" fill="#D6CFC2"/>
    <path d="M190 84 L218 84 L220 102 L195 104 Z" fill="#D6CFC2"/>
    ${pins.map(p => `<g>
      <circle cx="${p.x}" cy="${p.y}" r="6.3" fill="${p.c}" stroke="#FFFFFF" stroke-width="1.2"/>
      <text x="${p.x}" y="${p.y + 2.7}" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="7.6" font-weight="800">${p.n}</text>
    </g>`).join('')}
    <text x="8" y="116" fill="#BAE6FD" font-family="Arial,sans-serif" font-size="7.8" font-weight="700">STORY LOCATOR · PINS 1–12</text>
  </svg>`;
}

function renderDispatch(d) {
  const s = d.st === 'OFFICIAL' ? 'OFF' : d.st === 'CONFIRMED' ? 'CNF' : d.st === 'REPORTED' ? 'RPT' : 'CLM';
  return `<div class="d-row">
    <span class="d-num" style="background:${d.c}">${d.n}</span>
    <span class="d-txt"><b>${d.city}</b> ${d.text} <span class="d-src">(${d.src})</span></span>
    <span class="d-tag" style="${tagCss(d.st)}">${s}</span>
  </div>`;
}

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1024px;
    height: 1024px;
    overflow: hidden;
    background: #F7F4EC;
    color: #0F172A;
    font-family: 'Segoe UI', Arial, Helvetica, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .page {
    width: 1024px;
    height: 1024px;
    display: flex;
    flex-direction: column;
    padding: 0 12px 8px 12px;
  }
  .top-bar {
    margin: 0 -12px;
    padding: 4px 14px;
    background: #0B192C;
    color: #F8FAFC;
    display: flex;
    justify-content: space-between;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.4px;
  }
  .top-bar .gold { color: #FACC15; }
  .masthead {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 5px 2px 5px 2px;
  }
  .brand {
    font-family: Georgia, serif;
    font-size: 17px;
    font-weight: 700;
    line-height: 1.05;
    color: #0F172A;
    border-right: 2px solid #CBD5E1;
    padding-right: 10px;
  }
  .brand span { color: #991B1B; }
  .date-h1 {
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 50px;
    font-weight: 700;
    line-height: 0.98;
    letter-spacing: -0.8px;
    color: #0F172A;
  }
  .date-h1 .red { color: #991B1B; }
  .lead-strip {
    margin: 0 -12px 6px -12px;
    padding: 5px 14px;
    background: #0F3D5E;
    color: #FFFFFF;
    display: flex;
    justify-content: space-between;
    font-size: 12.6px;
    font-weight: 700;
  }
  .lead-strip b { color: #FDE047; }
  .hero-row {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
    margin-bottom: 6px;
  }
  .hero-card {
    background: #FFFFFF;
    border: 1px solid #CBD5E1;
    border-radius: 4px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }
  .art-wrap { position: relative; line-height: 0; }
  .id-pill {
    position: absolute;
    top: 6px;
    left: 6px;
    background: #FFFFFF;
    color: #0F172A;
    font-size: 11px;
    font-weight: 900;
    padding: 2px 5px;
    border-radius: 2px;
    line-height: 1;
    box-shadow: 0 1px 2px rgba(0,0,0,0.35);
  }
  .hero-txt {
    padding: 6px 8px 6px 8px;
    display: flex;
    flex-direction: column;
    flex: 1;
  }
  .meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2px;
  }
  .place { font-size: 9px; font-weight: 800; letter-spacing: 0.3px; }
  .v-tag { font-size: 8px; font-weight: 800; padding: 1px 5px; border-radius: 2px; }
  .h-title {
    font-family: Georgia, serif;
    font-size: 19px;
    font-weight: 700;
    line-height: 1.08;
    color: #0F172A;
    margin-bottom: 3px;
  }
  .h-body {
    font-size: 10.2px;
    line-height: 1.24;
    color: #334155;
    margin-bottom: 4px;
  }
  .h-foot {
    margin-top: auto;
    font-size: 8.6px;
    border-top: 1px solid #E2E8F0;
    padding-top: 3px;
    display: flex;
    justify-content: space-between;
    gap: 4px;
  }
  .h-why { color: #991B1B; font-weight: 700; }
  .h-src { color: #475569; font-weight: 700; white-space: nowrap; }
  .tiles-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 6px;
    margin-bottom: 6px;
  }
  .tile {
    background: #FFFFFF;
    border: 1px solid #CBD5E1;
    border-radius: 4px;
    padding: 4px;
    display: grid;
    grid-template-columns: 92px minmax(0, 1fr);
    gap: 7px;
    align-items: center;
  }
  .tile-art { position: relative; line-height: 0; }
  .tile-id {
    position: absolute;
    top: 4px;
    left: 4px;
    background: #FFFFFF;
    color: #0F172A;
    font-size: 9.5px;
    font-weight: 900;
    padding: 1px 4px;
    border-radius: 2px;
    line-height: 1;
  }
  .t-title {
    font-family: Georgia, serif;
    font-size: 14.4px;
    font-weight: 700;
    line-height: 1.1;
    color: #0F172A;
    margin: 2px 0;
  }
  .t-body {
    font-size: 9.4px;
    line-height: 1.2;
    color: #334155;
  }
  .stat-band {
    margin: 0 -12px 6px -12px;
    padding: 5px 14px;
    background: #0F2439;
    color: #F8FAFC;
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 8px;
  }
  .sb-item {
    display: flex;
    align-items: center;
    gap: 6px;
    border-right: 1px solid #334155;
    padding-right: 6px;
  }
  .sb-item:last-child { border-right: none; padding-right: 0; }
  .sb-num {
    font-family: Georgia, serif;
    font-size: 20px;
    font-weight: 700;
    color: #FACC15;
    white-space: nowrap;
  }
  .sb-lbl {
    font-size: 8.6px;
    line-height: 1.15;
    color: #E2E8F0;
    font-weight: 600;
  }
  .lower {
    display: grid;
    grid-template-columns: 234px minmax(0, 1fr);
    gap: 9px;
    flex: 1;
    min-height: 0;
  }
  .lower > div { min-width: 0; }
  .lower-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 4px;
    border-bottom: 1.5px solid #0F172A;
    padding-bottom: 2px;
  }
  .lower-head h2 {
    font-family: Georgia, serif;
    font-size: 15px;
    font-weight: 700;
  }
  .r-strip {
    display: flex;
    gap: 2.5px;
    margin-bottom: 4px;
  }
  .r-chip {
    font-size: 7.4px;
    font-weight: 800;
    color: #FFFFFF;
    padding: 1.5px 4px;
    border-radius: 2px;
    white-space: nowrap;
  }
  .utc-box {
    margin-top: 5px;
    background: #FFFFFF;
    border: 1px solid #CBD5E1;
    border-radius: 3px;
    padding: 6px 7px;
    font-size: 8.6px;
    line-height: 1.42;
  }
  .utc-box b.hd { color: #0F172A; font-size: 9px; display: block; margin-bottom: 2px; }
  .utc-box span.tm { color: #991B1B; font-weight: 800; }
  .d-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 8px;
  }
  .d-grid > div { min-width: 0; }
  .d-row {
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 3.1px 0;
    border-bottom: 1px solid #E5E0D5;
    font-size: 9.35px;
    line-height: 1.22;
  }
  .d-num {
    min-width: 15px;
    height: 14px;
    border-radius: 2px;
    color: #FFF;
    font-size: 7.8px;
    font-weight: 800;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  .d-txt {
    flex: 1;
    min-width: 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .d-src { color: #64748B; font-size: 8.2px; }
  .d-tag {
    font-size: 7px;
    font-weight: 800;
    padding: 1px 3.5px;
    border-radius: 2px;
    flex-shrink: 0;
  }
  .date-footer {
    margin-top: auto;
    background: #FFF5F5;
    border: 1.3px solid #B91C1C;
    border-radius: 3px;
    padding: 4px 8px;
    font-size: 8.3px;
    line-height: 1.25;
    color: #0F172A;
  }
  .date-footer b.dc { color: #991B1B; font-weight: 900; }
</style>
</head>
<body>
<div class="page">
  <div class="top-bar">
    <div><span class="gold">${total} DATED STORIES · 10 REGIONS · 18 BEATS</span></div>
    <div>THE WORLD’S NEWS OF ONE DAY · EVERY ITEM FROM THURSDAY 26 NOV 2026</div>
  </div>

  <div class="masthead">
    <div class="brand">World <span>●</span><br/>Dispatch</div>
    <div class="date-h1">Thursday <span class="red">26 November 2026</span></div>
  </div>

  <div class="lead-strip">
    <span><b>•</b> US storm cuts power to 900,000+</span>
    <span><b>•</b> Drone strike kills 2 Italians in Kuwait</span>
    <span><b>•</b> EU backs De Cos for ECB as budget stalls</span>
  </div>

  <div class="hero-row">
    ${HEROES.map(h => `<div class="hero-card">
      <div class="art-wrap">${h.svg}<div class="id-pill">${h.id}</div></div>
      <div class="hero-txt">
        <div class="meta">
          <span class="place" style="color:${h.color}">${h.place}</span>
          <span class="v-tag" style="${tagCss(h.tag)}">${h.tag}</span>
        </div>
        <div class="h-title">${h.title}</div>
        <div class="h-body">${h.body}</div>
        <div class="h-foot"><span class="h-why">${h.why}</span><span class="h-src">${h.src}</span></div>
      </div>
    </div>`).join('')}
  </div>

  <div class="tiles-grid">
    ${TILES.map(t => `<div class="tile">
      <div class="tile-art">${t.svg}<div class="tile-id">${t.id}</div></div>
      <div>
        <div class="meta">
          <span class="place" style="color:${t.color}">${t.place}</span>
          <span class="v-tag" style="${tagCss(t.tag)}">${t.tag}</span>
        </div>
        <div class="t-title">${t.title}</div>
        <div class="t-body">${t.body}</div>
      </div>
    </div>`).join('')}
  </div>

  <div class="stat-band">
    ${STATS.map(s => `<div class="sb-item"><div class="sb-num">${s.num}</div><div class="sb-lbl">${s.label}</div></div>`).join('')}
  </div>

  <div class="lower">
    <div>
      ${locatorMapSvg()}
      <div class="utc-box">
        <b class="hd">THE DAY IN UTC (26 NOV)</b>
        <span class="tm">00:50</span> BOK hikes to 3.25% · <span class="tm">04:20</span> Kyiv &amp; Odesa hit<br/>
        <span class="tm">07:45</span> Bangkok blast · <span class="tm">09:30</span> UK migration 77k<br/>
        <span class="tm">15:19</span> Kuwait strike · <span class="tm">18:27</span> ISS Progress 97<br/>
        <span class="tm">23:35</span> EU picks De Cos; defers €1.58tn budget
      </div>
    </div>
    <div>
      <div class="lower-head">
        <h2>Also on Thursday</h2>
        <div class="r-strip">${REGION_PILLS.map(p => `<span class="r-chip" style="background:${p.c}">${p.label}</span>`).join('')}</div>
      </div>
      <div class="d-grid">
        <div>${DISPATCHES.slice(0, 12).map(renderDispatch).join('')}</div>
        <div>${DISPATCHES.slice(12, 24).map(renderDispatch).join('')}</div>
      </div>
    </div>
  </div>

  <div class="date-footer">
    <b class="dc">DATE CHECK:</b> Every story above happened or was first reported on <b>Thursday 26 Nov 2026</b>.
    <b>Left out as 25 Nov (earlier):</b> USTR’s initial 14-nation tariff unveiling (26 Nov = protests), Shenzhou-24 Tiangong docking, Kospi −6.2% fall, Australia–Solomons pact, UK +26% energy cap, Ras Tanura drones, Dhaka’s ৳17,000 vote (26 Nov = 400 plants shut), Giza crash itself (26 Nov = arrest), Macy’s delay announcement.
    <b>Not yet (27–28 Nov):</b> Norse Atlantic bankruptcy, NZ special-vote loss, Saturday’s parade. · <b>Tags:</b> OFF authority · CNF 2+ outlets · RPT 1 outlet · CLM claim.
  </div>
</div>
</body>
</html>`;

const outHtml = process.env.OUT_HTML ?? join(__dirname, 'page.html');
writeFileSync(outHtml, html, 'utf8');
console.log('Wrote', outHtml);
