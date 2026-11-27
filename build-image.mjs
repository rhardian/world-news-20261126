import { writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));

const REGION_COLORS = {
  NAM: '#1D4ED8',      // North America (4)
  MIDEAST: '#B45309',  // Middle East (5)
  EUR: '#1E3A8A',      // Europe (8)
  RUKR: '#991B1B',     // Russia & Ukraine (2)
  SSAF: '#047857',     // Sub-Saharan Africa (4)
  EASIA: '#7C2D12',    // East Asia (4)
  SSEASIA: '#0F766E',  // South & SE Asia (4)
  NAF: '#A16207',      // North Africa (2)
  LATAM: '#6D28D9',    // Latin America & Caribbean (3)
  OCORB: '#0369A1',    // Oceania & Orbit (3)
};

const REGIONS_BAR = [
  { label: 'EUROPE 8', color: REGION_COLORS.EUR },
  { label: 'MIDDLE EAST 5', color: REGION_COLORS.MIDEAST },
  { label: 'N. AMERICA 4', color: REGION_COLORS.NAM },
  { label: 'EAST ASIA 4', color: REGION_COLORS.EASIA },
  { label: 'S. & SE ASIA 4', color: REGION_COLORS.SSEASIA },
  { label: 'SUB-SAHARAN 4', color: REGION_COLORS.SSAF },
  { label: 'LATIN AM. & CARIB. 3', color: REGION_COLORS.LATAM },
  { label: 'OCEANIA & ORBIT 3', color: REGION_COLORS.OCORB },
  { label: 'RUSSIA–UKRAINE 2', color: REGION_COLORS.RUKR },
  { label: 'N. AFRICA 2', color: REGION_COLORS.NAF },
];

const STATS = [
  { num: '900k+', sub: 'US customers lose power in storm' },
  { num: '2 Killed', sub: 'Italian defence staff in Kuwait' },
  { num: '€1.58tn', sub: 'EU 2028–34 budget left unagreed' },
  { num: '113', sub: 'Russian drones fired at Ukraine' },
  { num: '12,021', sub: 'DR Congo Ebola cases (5,904 dead)' },
  { num: '3.25%', sub: 'Bank of Korea rate (+25bp hike)' },
];

const TIMELINE = [
  { t: '00:50', e: 'BOK 3.25%' },
  { t: '04:20', e: 'Kyiv & Odesa hit' },
  { t: '07:45', e: 'Bangkok blast' },
  { t: '09:30', e: 'UK migration 77k' },
  { t: '13:30', e: 'NYC 60mph gale' },
  { t: '15:19', e: 'Kuwait 2 killed' },
  { t: '18:27', e: 'ISS Progress 97' },
  { t: '23:35', e: 'EU picks De Cos' },
];

function statusStyle(status) {
  switch (status) {
    case 'OFFICIAL': return 'background:#DCFCE7;color:#14532D;border:1px solid #86EFAC;';
    case 'CONFIRMED': return 'background:#DBEAFE;color:#1E3A8A;border:1px solid #93C5FD;';
    case 'REPORTED': return 'background:#FEF3C7;color:#78350F;border:1px solid #FCD34D;';
    case 'CLAIM': return 'background:#FEE2E2;color:#7F1D1D;border:1px solid #FCA5A5;';
    default: return 'background:#F1F5F9;color:#334155;border:1px solid #CBD5E1;';
  }
}

const HERO_CARDS = [
  {
    num: 1,
    regionColor: REGION_COLORS.NAM,
    kicker: 'UNITED STATES · WEATHER & TRAVEL',
    status: 'CONFIRMED',
    headline: 'Thanksgiving storm blacks out 900,000+ across eastern US',
    body: '60 mph gusts, heavy rain and inland snow topple lines from Virginia to New Jersey and disrupt 1,300+ flights, leaving New York’s 100th parade route empty after Wednesday’s historic move to Saturday.',
    why: 'Hits peak US holiday travel; Philadelphia also moves parade off streets.',
    source: 'CBS · Guardian · WaPo',
    svg: `<svg viewBox="0 0 328 84" width="100%" height="84" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0F172A"/>
          <stop offset="100%" stop-color="#1E3A5F"/>
        </linearGradient>
      </defs>
      <rect width="328" height="84" fill="url(#g1)"/>
      <rect x="12" y="34" width="26" height="50" fill="#111827"/>
      <rect x="42" y="24" width="32" height="60" fill="#172554"/>
      <rect x="78" y="40" width="28" height="44" fill="#0F172A"/>
      <rect x="110" y="28" width="24" height="56" fill="#1E293B"/>
      <rect x="48" y="32" width="5" height="6" fill="#FBBF24" opacity="0.85"/>
      <rect x="57" y="46" width="5" height="6" fill="#FBBF24" opacity="0.5"/>
      <ellipse cx="184" cy="52" rx="34" ry="14" fill="#DC2626"/>
      <ellipse cx="184" cy="49" rx="27" ry="7.5" fill="#EF4444"/>
      <line x1="158" y1="62" x2="150" y2="82" stroke="#E2E8F0" stroke-width="1.4"/>
      <line x1="184" y1="66" x2="184" y2="82" stroke="#E2E8F0" stroke-width="1.4"/>
      <line x1="210" y1="62" x2="218" y2="82" stroke="#E2E8F0" stroke-width="1.4"/>
      <line x1="268" y1="22" x2="256" y2="84" stroke="#94A3B8" stroke-width="3.5"/>
      <line x1="252" y1="28" x2="280" y2="32" stroke="#CBD5E1" stroke-width="2.2"/>
      <path d="M 134 34 Q 198 52 254 29" fill="none" stroke="#64748B" stroke-width="1.3" stroke-dasharray="4 3"/>
      <polygon points="280,32 288,45 282,46 291,59 277,48 282,47" fill="#FACC15"/>
      <g stroke="#93C5FD" stroke-width="1.1" opacity="0.55">
        <line x1="36" y1="6" x2="24" y2="26"/><line x1="72" y1="8" x2="60" y2="28"/>
        <line x1="108" y1="5" x2="96" y2="25"/><line x1="148" y1="8" x2="136" y2="28"/>
        <line x1="168" y1="22" x2="156" y2="39"/><line x1="230" y1="24" x2="218" y2="42"/>
      </g>
      <rect x="190" y="6" width="132" height="16" rx="3" fill="#991B1B"/>
      <text x="256" y="17" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="9.2" font-weight="700">900,000+ WITHOUT POWER</text>
      <rect x="8" y="65" width="136" height="14" rx="2" fill="#0F172A" opacity="0.9"/>
      <text x="76" y="75" text-anchor="middle" fill="#FDE68A" font-family="Arial,sans-serif" font-size="8.4" font-weight="700">60 MPH GUSTS · 6TH AVE EMPTY</text>
    </svg>`
  },
  {
    num: 2,
    regionColor: REGION_COLORS.MIDEAST,
    kicker: 'KUWAIT · MIDDLE EAST · IRAN WAR',
    status: 'CONFIRMED',
    headline: 'Drone strike in Kuwait kills two Italian defence staff',
    body: 'A drone attack hits an air-defence site in Kuwait, killing two Italian Rheinmetall technicians and injuring two others; Italy and Kuwait blame Iranian-made drones while Tehran denies any role.',
    why: 'Widens Gulf war risk to European contractors as Jazan refinery is also hit.',
    source: 'BBC · Al Jazeera',
    svg: `<svg viewBox="0 0 328 84" width="100%" height="84" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1C1917"/>
          <stop offset="100%" stop-color="#451A03"/>
        </linearGradient>
      </defs>
      <rect width="328" height="84" fill="url(#g2)"/>
      <rect y="68" width="328" height="16" fill="#292524"/>
      <line x1="48" y1="24" x2="48" y2="68" stroke="#A8A29E" stroke-width="2.4"/>
      <circle cx="48" cy="40" r="7" fill="#78716C"/>
      <circle cx="48" cy="53" r="5" fill="#78716C"/>
      <line x1="64" y1="32" x2="64" y2="68" stroke="#A8A29E" stroke-width="2"/>
      <circle cx="64" cy="48" r="5.5" fill="#78716C"/>
      <rect x="98" y="52" width="56" height="16" fill="#44403C"/>
      <path d="M 111 52 A 15 15 0 0 1 141 52 Z" fill="#E7E5E4"/>
      <line x1="126" y1="37" x2="126" y2="28" stroke="#E7E5E4" stroke-width="2"/>
      <polygon points="242,27 268,31 252,37" fill="#FB7185"/>
      <line x1="268" y1="29" x2="312" y2="23" stroke="#FDA4AF" stroke-width="1.3" stroke-dasharray="3 2"/>
      <circle cx="192" cy="34" r="14" fill="#F97316" opacity="0.38"/>
      <polygon points="192,18 196,29 208,26 199,35 207,44 195,40 190,51 187,39 176,42 184,33 177,24 188,29" fill="#FACC15"/>
      <line x1="141" y1="48" x2="186" y2="35" stroke="#FDE047" stroke-width="1.6" stroke-dasharray="4 2"/>
      <rect x="206" y="6" width="116" height="16" rx="3" fill="#991B1B"/>
      <text x="264" y="17" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="9.2" font-weight="700">2 ITALIANS KILLED</text>
      <rect x="176" y="65" width="146" height="14" rx="2" fill="#0F172A" opacity="0.9"/>
      <text x="249" y="75" text-anchor="middle" fill="#FCA5A5" font-family="Arial,sans-serif" font-size="8.3" font-weight="700">RHEINMETALL SITE · IRAN DENIES</text>
    </svg>`
  },
  {
    num: 3,
    regionColor: REGION_COLORS.EUR,
    kicker: 'BRUSSELS · EUROPE · SUMMIT & ECB',
    status: 'OFFICIAL',
    headline: 'EU stalls on €1.58tn budget; Spain’s de Cos picked for ECB',
    body: 'After 12+ hours in Brussels, EU leaders defer the 2028–34 budget and a €45bn Ukraine loan to December amid 3-nation holdouts, while backing Pablo Hernández de Cos to succeed Lagarde.',
    why: 'Sets eurozone chief for Feb 2027 while leaving Kyiv’s 2027 EU money open.',
    source: 'EU Council · FT · Reuters',
    svg: `<svg viewBox="0 0 328 84" width="100%" height="84" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="328" height="84" fill="#172554"/>
      <path d="M 24 66 A 64 22 0 0 1 118 50 L 112 66 Z" fill="#3B82F6" opacity="0.4"/>
      <path d="M 128 50 A 64 22 0 0 1 214 66 L 134 66 Z" fill="#EF4444" opacity="0.4"/>
      <circle cx="116" cy="38" r="23" fill="none" stroke="#FACC15" stroke-width="2.1" stroke-dasharray="5 5.2"/>
      <circle cx="116" cy="38" r="12.5" fill="#EFF6FF" stroke="#1E3A8A" stroke-width="1.5"/>
      <line x1="116" y1="38" x2="116" y2="29" stroke="#0F172A" stroke-width="1.8"/>
      <line x1="116" y1="38" x2="123" y2="41" stroke="#DC2626" stroke-width="1.8"/>
      <rect x="236" y="25" width="84" height="38" rx="4" fill="#1E40AF" stroke="#60A5FA" stroke-width="1.2"/>
      <text x="278" y="42" text-anchor="middle" fill="#FACC15" font-family="Georgia,serif" font-size="16" font-weight="700">€ ECB</text>
      <text x="278" y="56" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="8.6" font-weight="700">DE COS PICKED</text>
      <rect x="198" y="6" width="124" height="16" rx="3" fill="#B91C1C"/>
      <text x="260" y="17" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="9" font-weight="700">NO DEAL ON €1.58TN</text>
      <rect x="8" y="65" width="146" height="14" rx="2" fill="#0F172A" opacity="0.9"/>
      <text x="81" y="75" text-anchor="middle" fill="#BFDBFE" font-family="Arial,sans-serif" font-size="8.4" font-weight="700">€45BN KYIV LOAN DEFERRED</text>
    </svg>`
  }
];

const GRID_CARDS = [
  {
    num: 4,
    regionColor: REGION_COLORS.RUKR,
    kicker: 'KYIV · ODESA · WAR',
    status: 'OFFICIAL',
    headline: 'Russia fires 113 drones; Kyiv mall & ships hit',
    body: 'Ukraine downs 87 drones overnight; missiles wound 7 in Kyiv and hit Black Sea grain ships.',
    source: 'Ukr. Air Force · NV',
    svg: `<svg viewBox="0 0 190 54" width="100%" height="54"><rect width="190" height="54" fill="#1E1B4B"/><rect x="12" y="26" width="52" height="28" fill="#312E81"/><polygon points="36,18 43,29 29,29" fill="#F97316"/><circle cx="36" cy="24" r="7" fill="#FACC15" opacity="0.7"/><line x1="8" y1="6" x2="36" y2="23" stroke="#F87171" stroke-width="1.8" stroke-dasharray="3 2"/><path d="M 82 40 L 142 40 L 134 50 L 90 50 Z" fill="#475569"/><rect x="98" y="33" width="24" height="7" fill="#FBBF24"/><rect x="108" y="6" width="76" height="14" rx="2" fill="#991B1B"/><text x="146" y="16" text-anchor="middle" fill="#FFF" font-family="Arial" font-size="8.5" font-weight="700">113 DRONES</text></svg>`
  },
  {
    num: 5,
    regionColor: REGION_COLORS.SSAF,
    kicker: 'DR CONGO · HEALTH',
    status: 'OFFICIAL',
    headline: 'Congo Ebola outbreak passes 12,000 cases',
    body: 'Bundibugyo-strain toll hits 12,021 cases and 5,904 deaths as clashes hinder aid workers.',
    source: 'DRC Health · Xinhua',
    svg: `<svg viewBox="0 0 190 54" width="100%" height="54"><rect width="190" height="54" fill="#ECFDF5"/><polygon points="16,48 48,18 80,48" fill="#FFFFFF" stroke="#047857" stroke-width="1.8"/><rect x="43" y="30" width="10" height="3.5" fill="#DC2626"/><rect x="46.2" y="26.8" width="3.5" height="10" fill="#DC2626"/><polyline points="92,42 114,38 136,29 162,16" fill="none" stroke="#DC2626" stroke-width="2.4"/><circle cx="162" cy="16" r="3.5" fill="#DC2626"/><rect x="98" y="6" width="86" height="14" rx="2" fill="#065F46"/><text x="141" y="16" text-anchor="middle" fill="#FFF" font-family="Arial" font-size="8.5" font-weight="700">12,021 CASES</text></svg>`
  },
  {
    num: 6,
    regionColor: REGION_COLORS.MIDEAST,
    kicker: 'DEIR AL-BALAH · WAR',
    status: 'OFFICIAL',
    headline: 'Israeli strike kills Hamas official Abu Nada',
    body: 'Khaled Abu Nada and his wife die in Gaza raid as Israel Katz threatens to displace 1m Gazans.',
    source: 'Gov.il · CNN · CNA',
    svg: `<svg viewBox="0 0 190 54" width="100%" height="54"><rect width="190" height="54" fill="#292524"/><rect x="16" y="24" width="34" height="30" fill="#57534E"/><rect x="56" y="30" width="38" height="24" fill="#44403C"/><circle cx="52" cy="24" r="10" fill="#EA580C" opacity="0.8"/><circle cx="62" cy="16" r="8" fill="#78716C" opacity="0.8"/><polygon points="118,46 132,32 146,46" fill="#D6D3D1"/><polygon points="142,46 156,32 170,46" fill="#D6D3D1"/><rect x="96" y="6" width="88" height="14" rx="2" fill="#B45309"/><text x="140" y="16" text-anchor="middle" fill="#FFF" font-family="Arial" font-size="8.5" font-weight="700">ABU NADA KILLED</text></svg>`
  },
  {
    num: 7,
    regionColor: REGION_COLORS.EASIA,
    kicker: 'SEOUL · CENTRAL BANK',
    status: 'OFFICIAL',
    headline: 'Bank of Korea hikes key rate to 3.25%',
    body: '5–2 vote lifts policy rate 25bp on chip-led export growth and sticky inflation pressures.',
    source: 'BOK · Yonhap',
    svg: `<svg viewBox="0 0 190 54" width="100%" height="54"><rect width="190" height="54" fill="#FFF7ED"/><rect x="18" y="34" width="18" height="16" fill="#94A3B8"/><rect x="42" y="30" width="18" height="20" fill="#64748B"/><rect x="66" y="26" width="18" height="24" fill="#475569"/><rect x="90" y="16" width="20" height="34" fill="#C2410C"/><polyline points="26,30 50,26 74,22 100,12" fill="none" stroke="#9A3412" stroke-width="2"/><rect x="104" y="6" width="80" height="14" rx="2" fill="#7C2D12"/><text x="144" y="16" text-anchor="middle" fill="#FFF" font-family="Arial" font-size="8.5" font-weight="700">3.00% → 3.25%</text></svg>`
  },
  {
    num: 8,
    regionColor: REGION_COLORS.SSEASIA,
    kicker: 'SAVAR & GAZIPUR · LABOUR',
    status: 'CONFIRMED',
    headline: '400 Bangladesh garment factories stay shut',
    body: 'Workers rejecting Wednesday’s ৳17,000 pay floor block two highways; police fire tear gas.',
    source: 'Daily Star · TBS',
    svg: `<svg viewBox="0 0 190 54" width="100%" height="54"><rect width="190" height="54" fill="#F0FDFA"/><polygon points="14,50 14,28 34,20 34,28 54,20 54,28 74,20 74,50" fill="#334155"/><rect x="82" y="14" width="10" height="36" fill="#475569"/><circle cx="116" cy="36" r="10" fill="#94A3B8" opacity="0.65"/><circle cx="132" cy="32" r="12" fill="#CBD5E1" opacity="0.75"/><rect x="92" y="6" width="92" height="14" rx="2" fill="#0F766E"/><text x="138" y="16" text-anchor="middle" fill="#FFF" font-family="Arial" font-size="8.5" font-weight="700">400 PLANTS SHUT</text></svg>`
  },
  {
    num: 9,
    regionColor: REGION_COLORS.NAM,
    kicker: 'WASHINGTON · SPACE & AI',
    status: 'OFFICIAL',
    headline: 'FCC clears 1m SpaceX ‘Starmind’ satellites',
    body: 'Authorises orbital AI data-centre network despite debris and astronomy interference warnings.',
    source: 'FCC · AFP',
    svg: `<svg viewBox="0 0 190 54" width="100%" height="54"><rect width="190" height="54" fill="#0B1120"/><path d="M 0 54 Q 95 22 190 54 Z" fill="#1D4ED8" opacity="0.55"/><path d="M 10 42 Q 95 8 180 42" fill="none" stroke="#60A5FA" stroke-width="1.2" stroke-dasharray="3 3"/><g fill="#FDE047"><circle cx="34" cy="28" r="2.2"/><circle cx="58" cy="21" r="2.2"/><circle cx="84" cy="18" r="2.5"/><circle cx="110" cy="19" r="2.2"/><circle cx="136" cy="24" r="2.2"/><circle cx="158" cy="32" r="2.2"/></g><rect x="96" y="6" width="88" height="14" rx="2" fill="#1D4ED8"/><text x="140" y="16" text-anchor="middle" fill="#FFF" font-family="Arial" font-size="8.5" font-weight="700">UP TO 1M SATS</text></svg>`
  },
  {
    num: 10,
    regionColor: REGION_COLORS.SSEASIA,
    kicker: 'BANGKOK · DISASTER',
    status: 'CONFIRMED',
    headline: 'Blast and fire hit Bangkok oil refinery',
    body: 'Explosion at Bangchak Corporation facility injures at least nine people, three critically.',
    source: 'AP · BBC',
    svg: `<svg viewBox="0 0 190 54" width="100%" height="54"><rect width="190" height="54" fill="#1E293B"/><rect x="18" y="24" width="22" height="30" rx="2" fill="#94A3B8"/><rect x="46" y="28" width="26" height="26" rx="2" fill="#CBD5E1"/><rect x="80" y="14" width="7" height="40" fill="#64748B"/><path d="M 54 30 C 48 14, 72 8, 66 28 C 78 16, 86 28, 72 36 Z" fill="#F97316"/><circle cx="63" cy="26" r="6" fill="#FACC15"/><rect x="104" y="6" width="80" height="14" rx="2" fill="#B91C1C"/><text x="144" y="16" text-anchor="middle" fill="#FFF" font-family="Arial" font-size="8.5" font-weight="700">9 HURT · 3 CRIT.</text></svg>`
  },
  {
    num: 11,
    regionColor: REGION_COLORS.NAF,
    kicker: 'CAIRO · GIZA · JUSTICE',
    status: 'OFFICIAL',
    headline: 'Egypt arrests driver over 31-dead tanker fire',
    body: 'Prosecutors detain motorist accused of speeding into fuel truck on Cairo’s Ring Road.',
    source: 'Egypt Prosecutors · AFP',
    svg: `<svg viewBox="0 0 190 54" width="100%" height="54" preserveAspectRatio="none"><rect width="190" height="54" fill="#FEFCE8"/><rect y="39" width="190" height="15" fill="#334155"/><line x1="10" y1="46.5" x2="180" y2="46.5" stroke="#FACC15" stroke-width="1.4" stroke-dasharray="6 5"/><rect x="16" y="25" width="44" height="13" rx="4" fill="#475569"/><rect x="62" y="27" width="14" height="11" rx="2" fill="#DC2626"/><rect x="86" y="20" width="8" height="19" fill="#78350F"/><rect x="78" y="16" width="24" height="7" rx="2" fill="#92400E"/><rect x="98" y="6" width="86" height="14" rx="2" fill="#A16207"/><text x="141" y="16" text-anchor="middle" fill="#FFF" font-family="Arial" font-size="8.4" font-weight="700">DRIVER DETAINED</text></svg>`
  },
  {
    num: 12,
    regionColor: REGION_COLORS.SSAF,
    kicker: 'BISSAU · POLITICS',
    status: 'OFFICIAL',
    headline: 'Guinea-Bissau junta delays vote to Nov 2028',
    body: 'Military rulers postpone Dec 2026 presidential and legislative polls a year after coup.',
    source: 'Reuters · Al Jazeera',
    svg: `<svg viewBox="0 0 190 54" width="100%" height="54"><rect width="190" height="54" fill="#F8FAFC"/><rect x="18" y="18" width="44" height="30" rx="3" fill="#FFFFFF" stroke="#334155" stroke-width="1.8"/><rect x="18" y="18" width="44" height="9" fill="#DC2626"/><text x="40" y="40" text-anchor="middle" fill="#64748B" font-family="Arial" font-size="10" font-weight="700">2026</text><line x1="22" y1="44" x2="58" y2="29" stroke="#DC2626" stroke-width="2.2"/><text x="76" y="38" fill="#0F172A" font-family="Arial" font-size="13" font-weight="700">→ 2028</text><rect x="102" y="6" width="82" height="14" rx="2" fill="#047857"/><text x="143" y="16" text-anchor="middle" fill="#FFF" font-family="Arial" font-size="8.5" font-weight="700">2-YEAR DELAY</text></svg>`
  },
  {
    num: 13,
    regionColor: REGION_COLORS.LATAM,
    kicker: 'BUENOS AIRES · ECONOMY',
    status: 'OFFICIAL',
    headline: 'Argentina bars central-bank money printing',
    body: 'Chamber of Deputies approves Milei’s BCRA charter reform banning deficit financing.',
    source: 'Kompas · Al Jazeera',
    svg: `<svg viewBox="0 0 190 54" width="100%" height="54"><rect width="190" height="54" fill="#F5F3FF"/><polygon points="16,22 46,10 76,22" fill="#4C1D95"/><rect x="20" y="22" width="52" height="24" fill="#DDD6FE" stroke="#4C1D95" stroke-width="1.4"/><line x1="30" y1="22" x2="30" y2="46" stroke="#4C1D95" stroke-width="2"/><line x1="46" y1="22" x2="46" y2="46" stroke="#4C1D95" stroke-width="2"/><line x1="62" y1="22" x2="62" y2="46" stroke="#4C1D95" stroke-width="2"/><circle cx="104" cy="33" r="12" fill="#FEE2E2" stroke="#DC2626" stroke-width="2.2"/><text x="104" y="37" text-anchor="middle" fill="#991B1B" font-family="Arial" font-size="11" font-weight="700">$</text><line x1="95" y1="42" x2="113" y2="24" stroke="#DC2626" stroke-width="2.2"/><rect x="98" y="6" width="86" height="14" rx="2" fill="#6D28D9"/><text x="141" y="16" text-anchor="middle" fill="#FFF" font-family="Arial" font-size="8.5" font-weight="700">BCRA CHARTER</text></svg>`
  },
];

const DISPATCHES = [
  // Column 1: 14–26
  { n: 14, c: REGION_COLORS.EUR, city: 'Ibiza', text: 'Malta-flagged diesel tanker sinks off Spain; 1 crew dies, 16 saved', src: 'Reuters', st: 'OFFICIAL' },
  { n: 15, c: REGION_COLORS.EUR, city: 'London', text: 'UK net migration falls to 77,000 in year to June, lowest since 1997', src: 'ONS', st: 'OFFICIAL' },
  { n: 16, c: REGION_COLORS.EUR, city: 'Cambridge', text: 'Court convicts Anthony Williams of 14 attempted murders on LNER train', src: 'AP', st: 'OFFICIAL' },
  { n: 17, c: REGION_COLORS.EUR, city: 'Paris', text: 'Appeals court upholds order for Gérard Depardieu to stand rape trial', src: 'AFP', st: 'OFFICIAL' },
  { n: 18, c: REGION_COLORS.EUR, city: 'Belgrade', text: 'Serbian parliament sets presidential election for 27 December', src: 'AP', st: 'OFFICIAL' },
  { n: 19, c: REGION_COLORS.EUR, city: 'London', text: 'RMT Tube drivers stage 24-hour walkout across Underground lines', src: 'TfL · RMT', st: 'CONFIRMED' },
  { n: 20, c: REGION_COLORS.EUR, city: 'Geneva', text: 'Gukesh and Sindarov draw 60-move Game 3; World Chess tied 1½–1½', src: 'FIDE', st: 'OFFICIAL' },
  { n: 21, c: REGION_COLORS.MIDEAST, city: 'Jazan', text: 'Projectile hits Saudi Aramco refinery, killing a Nepalese worker', src: 'CNN · AA', st: 'CONFIRMED' },
  { n: 22, c: REGION_COLORS.MIDEAST, city: 'Yemen', text: 'Saudi-led coalition says airstrikes destroyed 50 Houthi military targets', src: 'AFP · AA', st: 'OFFICIAL' },
  { n: 23, c: REGION_COLORS.MIDEAST, city: 'Hormuz', text: 'Iran’s IRGC says two tankers hit mines off Khasab, Oman; unverified', src: 'Tasnim', st: 'CLAIM' },
  { n: 24, c: REGION_COLORS.MIDEAST, city: 'Beirut', text: 'Daylight shootout between minibus drivers kills two and wounds three', src: 'L’Orient', st: 'REPORTED' },
  { n: 25, c: REGION_COLORS.NAM, city: 'New York', text: 'US Eldridge consortium agrees to buy sanctioned Lukoil’s foreign assets', src: 'AP', st: 'CONFIRMED' },
  { n: 26, c: REGION_COLORS.NAM, city: 'Ottawa', text: 'Canadian government tables Bill C-43 to enact federal budget measures', src: 'Parl.ca', st: 'OFFICIAL' },
  // Column 2: 27–39
  { n: 27, c: REGION_COLORS.RUKR, city: 'S. Russia', text: 'Ukrainian long-range drones strike power and industrial sites in Russia', src: 'NV · KI', st: 'REPORTED' },
  { n: 28, c: REGION_COLORS.SSAF, city: 'Nairobi', text: 'High Court blocks US-backed Laikipia Ebola quarantine site over secrecy', src: 'AP', st: 'OFFICIAL' },
  { n: 29, c: REGION_COLORS.SSAF, city: 'Conakry', text: 'Guinea orders emergency clean-up across waste-choked capital districts', src: 'BBC', st: 'OFFICIAL' },
  { n: 30, c: REGION_COLORS.NAF, city: 'Khartoum', text: 'Sudanese families return to ruined capital areas despite war damage', src: 'AFP', st: 'REPORTED' },
  { n: 31, c: REGION_COLORS.EASIA, city: 'Pyongyang', text: 'Kim Jong Un tours nuclear sites, urges wider tactical nuke deployment', src: 'KCNA', st: 'OFFICIAL' },
  { n: 32, c: REGION_COLORS.EASIA, city: 'Hong Kong', text: 'Vigils mark one year since Tai Po’s Wang Fuk Court fire killed 168', src: 'SCMP · JT', st: 'CONFIRMED' },
  { n: 33, c: REGION_COLORS.EASIA, city: 'Beijing', text: 'China shuts 18+ golf courses, 10 in Beijing, in anti-graft clampdown', src: 'AFP', st: 'CONFIRMED' },
  { n: 34, c: REGION_COLORS.SSEASIA, city: 'SE Asia', text: 'Nvidia halts AI server shipments to ID, MY, SG, TH & Brazil on US rule', src: 'FT', st: 'REPORTED' },
  { n: 35, c: REGION_COLORS.SSEASIA, city: 'Mumbai', text: 'India marks 18 years since 26/11 attacks and 77th Constitution Day', src: 'PTI', st: 'OFFICIAL' },
  { n: 36, c: REGION_COLORS.LATAM, city: 'Brasília', text: 'Brazil, China and Japan formally push back on US 14-partner tariff plan', src: 'AJ · JT', st: 'CONFIRMED' },
  { n: 37, c: REGION_COLORS.LATAM, city: 'Port-au-Prince', text: 'WHO chief Tedros visits Haiti, pledges $1m emergency hospital aid', src: 'WHO', st: 'OFFICIAL' },
  { n: 38, c: REGION_COLORS.OCORB, city: 'Tasmania', text: 'Flinders Island bushfire burns 15,000 ha and destroys at least 6 homes', src: 'ABC · Tas', st: 'OFFICIAL' },
  { n: 39, c: REGION_COLORS.OCORB, city: 'ISS & Mahia', text: 'Roscosmos Progress 97 docks at ISS; Rocket Lab flies 101st Electron', src: 'NASA · RL', st: 'OFFICIAL' },
];

// Wait: let's check #39 — make #39 strictly ISS Progress 97 OR Rocket Lab so zero items ever pair two events!
DISPATCHES[25] = {
  n: 39,
  c: REGION_COLORS.OCORB,
  city: 'Earth Orbit',
  text: 'Roscosmos unpiloted Progress 97 cargo ship docks autonomously at ISS',
  src: 'NASA',
  st: 'OFFICIAL',
};
// And let's check Oceania & Orbit count: #38 Tasmania + #39 ISS Orbit -> if Oceania & Orbit = 3, where is the 3rd? Let's make #26 Mahia NZ Rocket Lab 101st Electron (or adjust region pill to N. AMERICA 4, OCEANIA & ORBIT 2, EUROPE 8, MIDDLE EAST 6? Wait: let's count exact colors in HERO_CARDS + GRID_CARDS + DISPATCHES!)

function verifyCounts() {
  const counts = {};
  for (const c of [...HERO_CARDS, ...GRID_CARDS]) {
    counts[c.regionColor] = (counts[c.regionColor] || 0) + 1;
  }
  for (const d of DISPATCHES) {
    counts[d.c] = (counts[d.c] || 0) + 1;
  }
  return counts;
}

const exactCounts = verifyCounts();
const VERIFIED_REGIONS_BAR = [
  { label: `EUROPE ${exactCounts[REGION_COLORS.EUR]}`, color: REGION_COLORS.EUR },
  { label: `MIDDLE EAST ${exactCounts[REGION_COLORS.MIDEAST]}`, color: REGION_COLORS.MIDEAST },
  { label: `N. AMERICA ${exactCounts[REGION_COLORS.NAM]}`, color: REGION_COLORS.NAM },
  { label: `EAST ASIA ${exactCounts[REGION_COLORS.EASIA]}`, color: REGION_COLORS.EASIA },
  { label: `S. & SE ASIA ${exactCounts[REGION_COLORS.SSEASIA]}`, color: REGION_COLORS.SSEASIA },
  { label: `SUB-SAHARAN ${exactCounts[REGION_COLORS.SSAF]}`, color: REGION_COLORS.SSAF },
  { label: `LATIN AM. & CARIB. ${exactCounts[REGION_COLORS.LATAM]}`, color: REGION_COLORS.LATAM },
  { label: `RUSSIA–UKRAINE ${exactCounts[REGION_COLORS.RUKR]}`, color: REGION_COLORS.RUKR },
  { label: `N. AFRICA ${exactCounts[REGION_COLORS.NAF]}`, color: REGION_COLORS.NAF },
  { label: `OCEANIA & ORBIT ${exactCounts[REGION_COLORS.OCORB]}`, color: REGION_COLORS.OCORB },
];

const totalStories = Object.values(exactCounts).reduce((a, b) => a + b, 0);
console.log('Verified region sum:', totalStories, VERIFIED_REGIONS_BAR.map(r => r.label).join(' | '));

function worldMapSvg() {
  const pins = [
    { n: 1, x: 68, y: 46, c: REGION_COLORS.NAM },      // Eastern US / NYC
    { n: 9, x: 55, y: 53, c: REGION_COLORS.NAM },      // Washington
    { n: 13, x: 84, y: 112, c: REGION_COLORS.LATAM },  // Buenos Aires
    { n: 3, x: 124, y: 37, c: REGION_COLORS.EUR },     // Brussels
    { n: 4, x: 145, y: 38, c: REGION_COLORS.RUKR },    // Kyiv / Odesa
    { n: 12, x: 112, y: 74, c: REGION_COLORS.SSAF },   // Bissau
    { n: 11, x: 141, y: 62, c: REGION_COLORS.NAF },    // Cairo
    { n: 6, x: 151, y: 52, c: REGION_COLORS.MIDEAST }, // Gaza
    { n: 2, x: 165, y: 58, c: REGION_COLORS.MIDEAST }, // Kuwait
    { n: 5, x: 143, y: 88, c: REGION_COLORS.SSAF },    // DR Congo
    { n: 8, x: 191, y: 62, c: REGION_COLORS.SSEASIA }, // Bangladesh
    { n: 10, x: 202, y: 73, c: REGION_COLORS.SSEASIA },// Bangkok
    { n: 7, x: 219, y: 46, c: REGION_COLORS.EASIA },   // Seoul
  ];
  const dots = [
    [119,45,REGION_COLORS.EUR],[120,33,REGION_COLORS.EUR],[136,43,REGION_COLORS.EUR],
    [162,67,REGION_COLORS.MIDEAST],[172,62,REGION_COLORS.MIDEAST],[62,38,REGION_COLORS.NAM],
    [154,86,REGION_COLORS.SSAF],[146,73,REGION_COLORS.NAF],[214,41,REGION_COLORS.EASIA],
    [209,61,REGION_COLORS.EASIA],[205,47,REGION_COLORS.EASIA],[183,65,REGION_COLORS.SSEASIA],
    [88,95,REGION_COLORS.LATAM],[72,66,REGION_COLORS.LATAM],[225,116,REGION_COLORS.OCORB],
    [204,14,REGION_COLORS.OCORB]
  ];
  return `<svg viewBox="0 0 246 138" width="100%" height="138" xmlns="http://www.w3.org/2000/svg">
    <rect width="246" height="138" rx="4" fill="#E8EEF5" stroke="#CBD5E1" stroke-width="1"/>
    <line x1="0" y1="69" x2="246" y2="69" stroke="#CBD5E1" stroke-width="0.6" stroke-dasharray="2 2"/>
    <line x1="123" y1="0" x2="123" y2="138" stroke="#CBD5E1" stroke-width="0.6" stroke-dasharray="2 2"/>
    <!-- North America + Greenland -->
    <path d="M 14 22 L 42 16 L 74 20 L 84 34 L 74 54 L 64 62 L 54 58 L 38 44 L 18 34 Z" fill="#C7D2FE" stroke="#64748B" stroke-width="0.65"/>
    <path d="M 80 10 L 98 9 L 94 21 L 82 19 Z" fill="#CBD5E1" stroke="#64748B" stroke-width="0.55"/>
    <!-- South America -->
    <path d="M 68 68 L 94 75 L 99 95 L 86 125 L 77 121 L 71 92 Z" fill="#DDD6FE" stroke="#64748B" stroke-width="0.65"/>
    <!-- Europe -->
    <path d="M 114 21 L 154 18 L 160 36 L 146 46 L 116 45 Z" fill="#BFDBFE" stroke="#64748B" stroke-width="0.65"/>
    <!-- Africa + Madagascar -->
    <path d="M 111 50 L 151 50 L 161 72 L 150 112 L 135 113 L 126 86 L 109 72 Z" fill="#BBF7D0" stroke="#64748B" stroke-width="0.65"/>
    <path d="M 157 96 L 161 95 L 160 106 L 156 105 Z" fill="#BBF7D0" stroke="#64748B" stroke-width="0.5"/>
    <!-- Asia + Japan + Maritime SE Asia -->
    <path d="M 154 20 L 232 22 L 236 52 L 214 76 L 192 75 L 176 64 L 155 63 Z" fill="#FED7AA" stroke="#64748B" stroke-width="0.65"/>
    <path d="M 225 40 L 230 43 L 227 52 L 223 49 Z" fill="#FED7AA" stroke="#64748B" stroke-width="0.5"/>
    <path d="M 196 80 L 218 81 L 216 87 L 195 86 Z" fill="#99F6E4" stroke="#64748B" stroke-width="0.5"/>
    <!-- Australia + Tasmania + NZ -->
    <path d="M 204 94 L 233 93 L 235 112 L 209 114 Z" fill="#BAE6FD" stroke="#64748B" stroke-width="0.65"/>
    <circle cx="225" cy="118" r="2.2" fill="#BAE6FD" stroke="#64748B" stroke-width="0.5"/>
    <path d="M 239 114 L 243 119 L 240 124 L 237 120 Z" fill="#BAE6FD" stroke="#64748B" stroke-width="0.5"/>
    ${dots.map(([x,y,c]) => `<circle cx="${x}" cy="${y}" r="2.1" fill="${c}" opacity="0.8"/>`).join('')}
    ${pins.map(p => `<g>
      <circle cx="${p.x}" cy="${p.y}" r="5.5" fill="${p.c}" stroke="#FFFFFF" stroke-width="1"/>
      <text x="${p.x}" y="${p.y + 2.4}" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="6.7" font-weight="700">${p.n}</text>
    </g>`).join('')}
    <rect x="4" y="124" width="238" height="11" rx="2" fill="#FFFFFF" opacity="0.86"/>
    <text x="123" y="132" text-anchor="middle" fill="#334155" font-family="Arial,sans-serif" font-size="6.9" font-weight="700">PINS 1–13 = ILLUSTRATED CARDS · DOTS = DISPATCHES 14–39</text>
  </svg>`;
}

const col1 = DISPATCHES.slice(0, 13);
const col2 = DISPATCHES.slice(13, 26);

function renderDispatch(d) {
  const shortSt = d.st === 'OFFICIAL' ? 'OFF' : d.st === 'CONFIRMED' ? 'CNF' : d.st === 'REPORTED' ? 'RPT' : 'CLM';
  return `<div class="d-row">
    <span class="d-num" style="background:${d.c}">${d.n}</span>
    <span class="d-txt"><b>${d.city}:</b> ${d.text} <span class="d-src">(${d.src})</span></span>
    <span class="d-tag" style="${statusStyle(d.st)}">${shortSt}</span>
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
    background: #FAF7F0;
    color: #0F172A;
    font-family: 'Segoe UI', Arial, Helvetica, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .page {
    width: 1024px;
    height: 1024px;
    display: flex;
    flex-direction: column;
    padding: 0 12px 7px 12px;
  }
  .eyebrow {
    margin: 0 -12px;
    padding: 4px 14px;
    background: #0F172A;
    color: #F8FAFC;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 9.5px;
    font-weight: 700;
    letter-spacing: 0.45px;
  }
  .eyebrow .gold { color: #FDE047; }
  .masthead {
    text-align: center;
    padding: 4px 0 4px 0;
    border-bottom: 2px solid #0F172A;
  }
  .masthead h1 {
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 45px;
    line-height: 1.02;
    font-weight: 700;
    letter-spacing: -0.6px;
    color: #0F172A;
  }
  .masthead h1 .date-red { color: #991B1B; }
  .masthead .deck {
    margin-top: 2px;
    font-size: 11.2px;
    font-weight: 700;
    color: #334155;
  }
  .stats-strip {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    border-bottom: 1.5px solid #0F172A;
    background: #FFFDF9;
  }
  .stat-cell {
    padding: 4px 6px;
    border-right: 1px solid #CBD5E1;
  }
  .stat-cell:last-child { border-right: none; }
  .stat-num {
    font-family: Georgia, serif;
    font-size: 16.5px;
    font-weight: 700;
    line-height: 1.05;
    color: #991B1B;
  }
  .stat-sub {
    font-size: 8.5px;
    color: #334155;
    font-weight: 600;
    line-height: 1.15;
  }
  .regions-row {
    display: flex;
    gap: 3px;
    padding: 4px 0 3px 0;
  }
  .r-pill {
    flex: 1;
    text-align: center;
    color: #FFFFFF;
    font-size: 7.7px;
    font-weight: 700;
    padding: 2.5px 2px;
    border-radius: 2px;
    white-space: nowrap;
  }
  .utc-bar {
    background: #1E293B;
    color: #F8FAFC;
    padding: 3.5px 7px;
    border-radius: 2px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 8px;
    white-space: nowrap;
    margin-bottom: 5px;
  }
  .utc-label {
    background: #FACC15;
    color: #0F172A;
    font-weight: 800;
    padding: 1px 5px;
    border-radius: 2px;
    font-size: 7.6px;
  }
  .utc-item b { color: #93C5FD; }
  .hero-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 7px;
    margin-bottom: 6px;
  }
  .card {
    background: #FFFFFF;
    border: 1px solid #CBD5E1;
    border-radius: 4px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }
  .card-art { position: relative; line-height: 0; }
  .num-badge {
    position: absolute;
    top: 5px;
    left: 5px;
    width: 17px;
    height: 17px;
    border-radius: 50%;
    color: #FFF;
    font-size: 9.5px;
    font-weight: 800;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1.2px solid #FFF;
    line-height: 1;
  }
  .card-body {
    padding: 5px 7px 5px 7px;
    display: flex;
    flex-direction: column;
    flex: 1;
  }
  .meta-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2px;
  }
  .kicker {
    font-size: 7.8px;
    font-weight: 800;
    letter-spacing: 0.3px;
    color: #475569;
  }
  .st-badge {
    font-size: 7.2px;
    font-weight: 800;
    padding: 0.5px 4px;
    border-radius: 2px;
  }
  .hero-title {
    font-family: Georgia, serif;
    font-size: 13.8px;
    font-weight: 700;
    line-height: 1.13;
    color: #0F172A;
    margin-bottom: 3px;
  }
  .hero-desc {
    font-size: 9.1px;
    line-height: 1.24;
    color: #334155;
    margin-bottom: 3px;
  }
  .hero-foot {
    margin-top: auto;
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 4px;
    border-top: 1px dotted #E2E8F0;
    padding-top: 2px;
    font-size: 8px;
  }
  .why { color: #991B1B; font-weight: 700; }
  .src { color: #64748B; font-weight: 600; white-space: nowrap; }
  .mid-grid {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 6px;
    margin-bottom: 5px;
  }
  .mid-title {
    font-family: Georgia, serif;
    font-size: 11px;
    font-weight: 700;
    line-height: 1.13;
    color: #0F172A;
    margin-bottom: 2px;
  }
  .mid-desc {
    font-size: 8.3px;
    line-height: 1.2;
    color: #334155;
    margin-bottom: 2px;
  }
  .mid-src {
    margin-top: auto;
    font-size: 7.6px;
    color: #64748B;
    font-weight: 700;
  }
  .bottom-zone {
    display: grid;
    grid-template-columns: 246px minmax(0, 1fr);
    gap: 8px;
    flex: 1;
    min-height: 0;
  }
  .bottom-zone > div { min-width: 0; }
  .sec-head {
    font-size: 9.1px;
    font-weight: 800;
    letter-spacing: 0.35px;
    color: #0F172A;
    border-bottom: 1.5px solid #0F172A;
    padding-bottom: 2px;
    margin-bottom: 4px;
    display: flex;
    justify-content: space-between;
    align-items: baseline;
  }
  .sec-head span { color: #64748B; font-weight: 700; font-size: 7.8px; }
  .legend-box {
    margin-top: 4px;
    background: #FFFFFF;
    border: 1px solid #CBD5E1;
    border-radius: 3px;
    padding: 4px 6px;
    font-size: 7.5px;
    line-height: 1.35;
    color: #334155;
  }
  .dispatches-cols {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 7px;
  }
  .dispatches-cols > div { min-width: 0; }
  .d-row {
    display: flex;
    align-items: center;
    gap: 3.5px;
    padding: 1.6px 0;
    border-bottom: 1px solid #ECE8DF;
    font-size: 7.95px;
    line-height: 1.2;
  }
  .d-num {
    min-width: 14px;
    height: 13px;
    border-radius: 2px;
    color: #FFF;
    font-size: 7.3px;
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
    color: #1E293B;
  }
  .d-src { color: #64748B; font-weight: 600; }
  .d-tag {
    font-size: 6.5px;
    font-weight: 800;
    padding: 0.5px 3px;
    border-radius: 2px;
    flex-shrink: 0;
  }
  .date-check {
    margin-top: auto;
    background: #FFF5F5;
    border: 1.2px solid #DC2626;
    border-radius: 3px;
    padding: 4px 7px;
    font-size: 7.85px;
    line-height: 1.28;
    color: #1E293B;
  }
  .date-check b.dc {
    color: #991B1B;
    font-weight: 800;
  }
</style>
</head>
<body>
<div class="page">
  <div class="eyebrow">
    <div>THE WORLD IN ONE DAY · GLOBAL FRONT PAGE</div>
    <div><span class="gold">${totalStories} VERIFIED STORIES · 10 REGIONS · 18 BEATS</span> · EVERY STORY FROM THURSDAY 26 NOV 2026</div>
  </div>

  <div class="masthead">
    <h1>Thursday <span class="date-red">26 November 2026</span></h1>
    <div class="deck">Storm cuts power to 900,000+ Americans on Thanksgiving · Kuwait drone strike kills two Italians · EU budget talks stall as De Cos is backed for ECB</div>
  </div>

  <div class="stats-strip">
    ${STATS.map(s => `<div class="stat-cell"><div class="stat-num">${s.num}</div><div class="stat-sub">${s.sub}</div></div>`).join('')}
  </div>

  <div class="regions-row">
    ${VERIFIED_REGIONS_BAR.map(r => `<div class="r-pill" style="background:${r.color}">${r.label}</div>`).join('')}
  </div>

  <div class="utc-bar">
    <span class="utc-label">THE DAY IN UTC</span>
    ${TIMELINE.map(t => `<span class="utc-item"><b>${t.t}</b> ${t.e}</span>`).join(' · ')}
  </div>

  <div class="hero-grid">
    ${HERO_CARDS.map(c => `<div class="card">
      <div class="card-art">${c.svg}<div class="num-badge" style="background:${c.regionColor}">${c.num}</div></div>
      <div class="card-body">
        <div class="meta-row">
          <span class="kicker" style="color:${c.regionColor}">${c.kicker}</span>
          <span class="st-badge" style="${statusStyle(c.status)}">${c.status}</span>
        </div>
        <div class="hero-title">${c.headline}</div>
        <div class="hero-desc">${c.body}</div>
        <div class="hero-foot"><span class="why">${c.why}</span><span class="src">${c.source}</span></div>
      </div>
    </div>`).join('')}
  </div>

  <div class="mid-grid">
    ${GRID_CARDS.slice(0, 5).map(c => `<div class="card">
      <div class="card-art">${c.svg}<div class="num-badge" style="background:${c.regionColor}">${c.num}</div></div>
      <div class="card-body">
        <div class="meta-row">
          <span class="kicker" style="color:${c.regionColor}">${c.kicker}</span>
          <span class="st-badge" style="${statusStyle(c.status)}">${c.status}</span>
        </div>
        <div class="mid-title">${c.headline}</div>
        <div class="mid-desc">${c.body}</div>
        <div class="mid-src">Source: ${c.source}</div>
      </div>
    </div>`).join('')}
  </div>

  <div class="mid-grid">
    ${GRID_CARDS.slice(5, 10).map(c => `<div class="card">
      <div class="card-art">${c.svg}<div class="num-badge" style="background:${c.regionColor}">${c.num}</div></div>
      <div class="card-body">
        <div class="meta-row">
          <span class="kicker" style="color:${c.regionColor}">${c.kicker}</span>
          <span class="st-badge" style="${statusStyle(c.status)}">${c.status}</span>
        </div>
        <div class="mid-title">${c.headline}</div>
        <div class="mid-desc">${c.body}</div>
        <div class="mid-src">Source: ${c.source}</div>
      </div>
    </div>`).join('')}
  </div>

  <div class="bottom-zone">
    <div>
      <div class="sec-head">WHERE IT HAPPENED <span>10 REGIONS</span></div>
      ${worldMapSvg()}
      <div class="legend-box">
        <b>VERIFICATION:</b>
        <span class="d-tag" style="${statusStyle('OFFICIAL')}">OFF</span> authority/court ·
        <span class="d-tag" style="${statusStyle('CONFIRMED')}">CNF</span> 2+ outlets ·
        <span class="d-tag" style="${statusStyle('REPORTED')}">RPT</span> 1 outlet ·
        <span class="d-tag" style="${statusStyle('CLAIM')}">CLM</span> unverified claim.<br/>
        <b>CRAFT:</b> Original vector scenes &amp; map built in code for this edition.
      </div>
    </div>
    <div>
      <div class="sec-head">ALSO ON THURSDAY 26 NOVEMBER — 26 MORE SOURCED DISPATCHES <span>STORIES 14–39 · ONE EVENT PER LINE</span></div>
      <div class="dispatches-cols">
        <div>${col1.map(renderDispatch).join('')}</div>
        <div>${col2.map(renderDispatch).join('')}</div>
      </div>
    </div>
  </div>

  <div class="date-check">
    <b class="dc">DATE CHECK (STRICT 26 NOV 2026):</b> Every story above happened or was first reported on Thursday 26 November 2026 (00:00–23:59 UTC / local).
    <b>Excluded as Wednesday 25 Nov (earlier news):</b> USTR’s initial 14-economy tariff unveiling (26 Nov = formal protests by Brazil, China &amp; Japan), Shenzhou-24 / Pakistani astronaut docking at Tiangong, Kospi −6.2% chip rout, Australia–Solomons pact, UK +26% energy cap, Ras Tanura drone attack, Dhaka’s ৳17,000 wage vote (26 Nov = 400 factories shut), Giza tanker crash itself (26 Nov = driver’s arrest), Macy’s postponement announcement (26 Nov = storm &amp; 900k+ blackouts).
    <b>Not yet (27–28 Nov):</b> Norse Atlantic bankruptcy, NZ special-vote majority loss, Saturday’s rescheduled Macy’s parade.
  </div>
</div>
</body>
</html>`;

const outHtml = process.env.OUT_HTML ?? join(__dirname, 'page.html');
writeFileSync(outHtml, html, 'utf8');
console.log('Wrote', outHtml);
