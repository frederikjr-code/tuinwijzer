// Aanvulling uit een beplantingsplan (plantenlijst, november 2026).
// Uit de bron: alleen de botanische naam (incl. cultivar). Aantallen en prijzen zijn bewust weggelaten.
// Nederlandse naam, snoeimaanden, tips, standplaats, grond, hoogte en bloeitijd zijn aangevuld op basis
// van algemene tuinpraktijk (niet uit de bron). Spelfouten uit de bron zijn gecorrigeerd.
//
// Soorten die al in de app stonden zijn niet nog eens toegevoegd (Achillea millefolium, Brunnera,
// Centranthus, Digitalis purpurea, Echinacea purpurea, Helenium 'Moerheim Beauty', Phlox paniculata,
// Salvia nemorosa, Sanguisorba officinalis, Deschampsia cespitosa, Rosmarinus officinalis).
// Rododendron, blauwe regen en druif stonden er wel, maar zonder eigenschappen: die vult EIGENSCHAPPEN aan.

import type { Plant } from './plants';

export const BEPLANTINGSPLAN: Plant[] = [
  // Vaste planten
  { id: 'aquilegia-caerulea', name: 'Akelei (blauw)', latin: 'Aquilegia caerulea', group: 'Vaste planten & kruiden', months: [6], tip: 'Knip na de bloei de bloemstengels weg als je niet wilt dat hij overal uitzaait.', light: ['zon', 'halfschaduw'], soil: ['vochtig'], height: '40-60', bloom: [5, 6] },
  { id: 'campanula-lactiflora-prichards-variety', name: "Klokjesbloem 'Prichard's Variety'", latin: "Campanula lactiflora 'Prichard's Variety'", group: 'Vaste planten & kruiden', months: [3, 7], tip: 'Knip na de eerste bloei terug voor een tweede bloei. Knip in maart de oude stengels weg.', light: ['zon', 'halfschaduw'], soil: ['vochtig'], height: '60-80', bloom: [6, 7, 8] },
  { id: 'echinacea-paradoxa', name: 'Gele zonnehoed', latin: 'Echinacea paradoxa', group: 'Vaste planten & kruiden', months: [3], tip: 'Laat de zaadhoofden in de winter staan voor vogels en structuur. Knip in maart terug tot net boven de grond.', light: ['zon'], soil: ['droog'], height: '60-90', bloom: [6, 7, 8] },
  { id: 'geum-chiloense-mrs-bradshaw', name: "Nagelkruid 'Mrs. Bradshaw'", latin: "Geum chiloense 'Mrs. Bradshaw'", group: 'Vaste planten & kruiden', months: [3, 7], tip: 'Knip uitgebloeide stengels weg voor nabloei. Haal in maart het oude, lelijke blad weg.', light: ['zon', 'halfschaduw'], soil: ['vochtig'], height: '50-60', bloom: [5, 6, 7, 8] },
  { id: 'geum-mai-tai', name: "Nagelkruid 'Mai Tai'", latin: "Geum 'Mai Tai'", group: 'Vaste planten & kruiden', months: [3, 7], tip: 'Knip uitgebloeide stengels weg voor nabloei. Haal in maart het oude blad weg.', light: ['zon', 'halfschaduw'], soil: ['vochtig'], height: '30-45', bloom: [5, 6, 7] },
  { id: 'heuchera-caramel', name: "Purperklokje 'Caramel'", latin: "Heuchera 'Caramel'", group: 'Vaste planten & kruiden', months: [3], tip: 'Wintergroen. Haal in maart alleen het oude of beschadigde blad weg en knip na de bloei de bloemstelen af.', light: ['halfschaduw'], soil: ['vochtig'], height: '25-40', bloom: [6, 7] },
  { id: 'knautia-macedonica', name: 'Macedonisch knautia', latin: 'Knautia macedonica', group: 'Vaste planten & kruiden', months: [3, 7], tip: "Knip uitgebloeide stengels regelmatig weg, dan bloeit hij tot de herfst. Knip in maart terug. Ook de compacte 'Mars Midget' (40 cm) snoei je zo.", light: ['zon'], soil: ['droog'], height: '40-70', bloom: [6, 7, 8, 9] },
  { id: 'kniphofia-uvaria', name: 'Vuurpijl', latin: 'Kniphofia uvaria', group: 'Vaste planten & kruiden', months: [4], tip: 'Niet in de herfst terugknippen: bind het blad in de winter samen zodat het hart droog blijft. Haal in april het oude blad weg.', light: ['zon'], soil: ['droog'], height: '80-120', bloom: [7, 8, 9] },
  { id: 'ligularia-przewalskii', name: 'Kruiskruid (Ligularia)', latin: 'Ligularia przewalskii', group: 'Vaste planten & kruiden', months: [3], tip: 'Knip in maart de oude stengels weg. Hij heeft vochtige grond nodig en wordt graag gegeten door slakken.', light: ['halfschaduw'], soil: ['vochtig', 'nat'], height: '150-180', bloom: [7, 8] },
  { id: 'rudbeckia-fulgida-goldsturm', name: "Zonnehoed 'Goldsturm'", latin: "Rudbeckia fulgida 'Goldsturm'", group: 'Vaste planten & kruiden', months: [3], tip: 'Laat de zwarte zaadhoofden in de winter staan. Knip in maart terug.', light: ['zon', 'halfschaduw'], soil: ['vochtig'], height: '60-70', bloom: [8, 9, 10] },
  { id: 'verbena-bonariensis', name: 'IJzerhard', latin: 'Verbena bonariensis', group: 'Vaste planten & kruiden', months: [4], tip: 'Laat hem in de winter staan, de oude stengels beschermen de plant. Knip pas in april terug. Zaait zich graag uit.', light: ['zon'], soil: ['droog'], height: '120-150', bloom: [7, 8, 9, 10] },
  { id: 'allium-sphaerocephalon', name: 'Kogelprei (sierui)', latin: 'Allium sphaerocephalon', group: 'Vaste planten & kruiden', months: [], tip: 'Bolgewas: niet snoeien. Laat het blad na de bloei vanzelf afsterven, dan krijgt de bol energie voor volgend jaar.', light: ['zon'], soil: ['droog'], height: '50-60', bloom: [6, 7] },

  // Grassen
  { id: 'sesleria-autumnalis', name: 'Herfstblauwgras', latin: 'Sesleria autumnalis', group: 'Grassen & zeggen', months: [3], tip: 'Halfwintergroen. Kam in maart het oude blad eruit of knip licht terug, niet te kort.', light: ['zon', 'halfschaduw'], soil: ['droog', 'vochtig'], height: '40-50', bloom: [8, 9, 10] },

  // Heesters
  { id: 'choisya-ternata', name: 'Mexicaanse oranjebloesem', latin: 'Choisya ternata', group: 'Heesters', months: [6], tip: 'Wintergroen. Snoei licht direct na de voorjaarsbloei. Vorstschade in het voorjaar wegknippen.', light: ['zon', 'halfschaduw'], soil: ['vochtig'], height: '150-200', bloom: [5, 6] },
  { id: 'cornus-sanguinea-midwinter-fire', name: "Rode kornoelje 'Midwinter Fire'", latin: "Cornus sanguinea 'Midwinter Fire'", group: 'Heesters', months: [3], tip: 'Snoei om de 1 à 2 jaar in maart flink terug: alleen jonge twijgen krijgen de oranjerode winterkleur.', light: ['zon', 'halfschaduw'], soil: ['vochtig'], height: '100-150', bloom: [5, 6], inheems: true },
  { id: 'philadelphus-coronarius', name: 'Boerenjasmijn', latin: 'Philadelphus coronarius', group: 'Heesters', months: [7], tip: 'Snoei direct na de bloei: haal een paar van de oudste takken bij de grond weg. Hij bloeit op het hout van vorig jaar.', light: ['zon', 'halfschaduw'], soil: ['droog', 'vochtig'], height: '200-300', bloom: [6] },

  // Bomen
  { id: 'amelanchier-lamarckii', name: 'Krentenboompje', latin: 'Amelanchier lamarckii', group: 'Bomen', months: [2], tip: 'Weinig snoei nodig. Haal zo nodig eind winter dood, kruisend of laag hangend hout weg. Als boomvorm de stamscheuten wegknippen.', light: ['zon', 'halfschaduw'], soil: ['vochtig'], height: '400-600', bloom: [4] },
  { id: 'liquidambar-styraciflua', name: 'Amberboom', latin: 'Liquidambar styraciflua', group: 'Bomen', months: [2], tip: 'Snoei alleen als het nodig is, eind winter: dood en kruisend hout weg. Vormsnoei alleen bij jonge bomen.', light: ['zon'], soil: ['vochtig'], height: '1000-2000' },
  { id: 'nyssa-sylvatica', name: 'Tupeloboom', latin: 'Nyssa sylvatica', group: 'Bomen', months: [2], tip: 'Nauwelijks snoei nodig. Zo nodig eind winter dood of kruisend hout weg. Prachtige herfstkleur.', light: ['zon', 'halfschaduw'], soil: ['vochtig', 'nat'], height: '800-1500' },
  { id: 'parrotia-persica', name: 'Perzisch ijzerhout', latin: 'Parrotia persica', group: 'Bomen', months: [3], tip: 'Weinig snoei nodig. Als struikvorm na de bloei (maart) alleen te lange of kruisende takken wegnemen.', light: ['zon', 'halfschaduw'], soil: ['vochtig'], height: '400-800', bloom: [2, 3] },
  { id: 'salix-matsudana-tortuosa', name: 'Kronkelwilg', latin: "Salix matsudana 'Tortuosa'", group: 'Bomen', months: [2], tip: 'Snoei eind winter: dun uit en haal dood hout weg. Groeit snel en verdraagt flink terugsnoeien. Takken zijn mooi voor in een vaas.', light: ['zon'], soil: ['vochtig', 'nat'], height: '800-1200', bloom: [3, 4] },
];

/** Eigenschappen voor planten die al in de basislijst stonden. Snoeimaanden en tip blijven zoals ze zijn. */
export const EIGENSCHAPPEN: Record<string, Pick<Plant, 'latin' | 'light' | 'soil' | 'height' | 'bloom'>> = {
  rododendron: { latin: 'Rhododendron', light: ['halfschaduw'], soil: ['vochtig'], height: '200-300', bloom: [5, 6] },
  blauweregen: { latin: 'Wisteria sinensis', light: ['zon'], soil: ['vochtig'], height: '800-1000', bloom: [5, 6] },
  druif: { latin: 'Vitis vinifera', light: ['zon'], soil: ['droog', 'vochtig'], height: '200-400', bloom: [6] },
};

/** Al bestaande planten die het beplantingsplan als inheems aanmerkt. */
export const OOK_INHEEMS_BEPLANTINGSPLAN = ['digitalis-purpurea', 'sanguisorba-officinalis'];
