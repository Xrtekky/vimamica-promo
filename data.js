/**
 * ============================================================================
 * FIȘIER DE DATE — Comuna Vima Mică
 * ============================================================================
 * Aici poți modifica sau adăuga cu ușurință:
 *   1. FOTOGRAFII în Albumul Foto (GALLERY_ITEMS)
 *   2. SATELE comunei și detaliile lor (VILLAGES_DATA)
 *   3. ITINERARIILE recomandate (ITINERARIES)
 *
 * Nu trebuie să modifici index.html pentru a adăuga o fotografie sau a edita
 * textele unui sat — totul se generează automat din acest fișier.
 * ============================================================================
 */

// ----------------------------------------------------------------------------
// 1. ALBUM FOTO — Pentru a adăuga o poză nouă:
//    a) Pune imaginea în folderul assets/galerie/
//    b) Adaugă un bloc nou în lista de mai jos (category: 'peisaje' | 'biserici' | 'sate')
// ----------------------------------------------------------------------------
const GALLERY_ITEMS = [
  {
    src: 'assets/galerie/cheile-lapusului.jpg',
    title: 'Cheile Lăpușului',
    subtitle: 'Defileul râului Lăpuș · Vima Mică',
    badge: 'Peisaj & Natură',
    category: 'peisaje',
    desc: 'Sectorul sălbatic al defileului râului Lăpuș în zona Comunei Vima Mică.',
    credit: 'Foto: Ciprian78 · Domeniu Public'
  },
  {
    src: 'assets/galerie/vima-mica-biserica.jpg',
    title: 'Biserica de lemn Vima Mică',
    subtitle: 'Sec. XVII · LMI MM-II-m-A-04795',
    badge: 'Monument Istoric',
    category: 'biserici',
    desc: 'Monument istoric din sec. XVII (LMI: MM-II-m-A-04795), cu hramul Sfinții Arhangheli Mihail și Gavriil.',
    credit: 'Foto: Țetcu Mircea Rareș · CC BY-SA 2.5'
  },
  {
    src: 'assets/galerie/vima-mica-sat.jpg',
    title: 'Vima Mică — vedere generală',
    subtitle: 'Dealurile și gospodăriile comunei',
    badge: 'Sat reședință',
    category: 'sate',
    desc: 'Satul de reședință al comunei, răsfirat pe colinele dintre Țara Chioarului și Țara Lăpușului.',
    credit: 'Foto: Ciprian78 · Domeniu Public'
  },
  {
    src: 'assets/galerie/vima-mica-peisaj.jpg',
    title: 'Culmile din Vima Mică',
    subtitle: 'Țara Lăpușului · Maramureș',
    badge: 'Peisaj & Natură',
    category: 'peisaje',
    desc: 'Dealurile împădurite și văile liniștite din jurul satului Vima Mică.',
    credit: 'Foto: Ciprian78 · Domeniu Public'
  },
  {
    src: 'assets/galerie/peteritea-vedere.jpg',
    title: 'Vedere asupra satului Peteritea',
    subtitle: 'Panoramă colinară',
    badge: 'Sat component',
    category: 'sate',
    desc: 'Panoramă colinară asupra satului Peteritea, poartă spre traseele de creastă.',
    credit: 'Foto: Vlad Cristian Rus · CC BY-SA 4.0'
  },
  {
    src: 'assets/galerie/peteritea-biserica.jpg',
    title: 'Biserica de lemn Peteritea',
    subtitle: 'Cca. 1842 · LMI MM-II-m-B-04602',
    badge: 'Monument Istoric',
    category: 'biserici',
    desc: 'Ridicată cca. 1842 (LMI: MM-II-m-B-04602), cu pridvor deschis pe șase stâlpi de lemn.',
    credit: 'Foto: Țetcu Mircea Rareș · CC BY 2.5'
  },
  {
    src: 'assets/galerie/jugastreni-biserica.jpg',
    title: 'Biserica de lemn Jugăstreni',
    subtitle: '1846–1866 · LMI MM-II-m-B-04593',
    badge: 'Monument Istoric',
    category: 'biserici',
    desc: 'Construită între 1846–1866 de meșterii Horța (LMI: MM-II-m-B-04593).',
    credit: 'Foto: Țetcu Mircea Rareș · CC BY-SA 2.5'
  },
  {
    src: 'assets/galerie/jugastreni-sat.jpg',
    title: 'Satul Jugăstreni',
    subtitle: 'Peisaj rural tradițional',
    badge: 'Sat component',
    category: 'sate',
    desc: 'Atmosferă rurală autentică în satul Jugăstreni.',
    credit: 'Foto: Țetcu Mircea Rareș · CC BY-SA 4.0'
  }
];

// ----------------------------------------------------------------------------
// 2. CELE 7 SATE ALE COMUNEI (carduri + fereastra de detalii)
//    categories: combinații de 'monument', 'chei', 'culmi'
// ----------------------------------------------------------------------------
const VILLAGES_DATA = [
  {
    id: 'vima-mica',
    name: 'Vima Mică',
    role: 'Sat de reședință',
    categories: ['monument', 'chei'],
    shortDesc: 'Centrul comunei, gazda bisericii de lemn din secolul XVII (MM-II-m-A-04795) și punct de pornire direct spre Custura Vimei și Cheile Lăpușului.',
    tags: ['Monument Istoric', 'Primărie', 'Cheile Lăpușului'],
    summary: 'Centrul administrativ al comunei, situat la poalele Dealului Vimii, cu acces direct spre spectaculosul sector de canion al Cheilor Lăpușului.',
    highlights: 'Biserica de lemn „Sfinții Arhangheli Mihail și Gavriil” (sec. XVII, Monument Istoric LMI: MM-II-m-A-04795), cu portal decorat cu torsade și pictură interioară rară („Visul și Scara lui Iacov”). Aici se află și sediul Primăriei Comunei Vima Mică.',
    nature: 'Poartă de acces către formațiunile stâncoase Custura Vimei, Cotul cel Mare și Ochiul Gropiței din Cheile Lăpușului.',
    activities: 'Vizită la monumentul istoric, drumeții spre Custura Vimei, punct de pornire pentru tururi de rafting pe râul Lăpuș.'
  },
  {
    id: 'vima-mare',
    name: 'Vima Mare',
    role: 'Microzona Vimei',
    categories: ['culmi'],
    shortDesc: 'Sat cu tradiție istorică, înconjurat de dealuri împădurite și văi adânci, unde gospodăriile tradiționale păstrează farmecul autentic maramureșean.',
    tags: ['Arhitectură rurală', 'Dealuri & Livezi'],
    summary: 'Așezare liniștită în microzona Vimei, înconjurată de dealuri împădurite și văi adânci, care păstrează arhitectura rurală tradițională.',
    highlights: 'Gospodării tradiționale cu șuri masive și porți din lemn specifice zonei de interferență Țara Lăpușului – Țara Chioarului.',
    nature: 'Priveliști ample spre culmile domoale ale Dealului Vimii și pajiști naturale ideale pentru plimbări.',
    activities: 'Turism etnografic, fotografie de peisaj, degustare de produse locale din gospodării.'
  },
  {
    id: 'salnita',
    name: 'Sălnița',
    role: 'Poarta Defileului',
    categories: ['chei', 'culmi'],
    shortDesc: 'Așezată la baza versanților ce coboară spre râul Lăpuș, este punctul de plecare spre podul din defileu, canionul Vima Mică – Sălnița și Culmea Prelucilor.',
    tags: ['Canionul Lăpușului', 'Rafting', 'Podul din defileu'],
    summary: 'Localitate pitorească așezată la baza versanților ce coboară spre râul Lăpuș, recunoscută ca principal punct de acces spre canion și Culmea Prelucilor.',
    highlights: 'Podul din defileul Lăpușului și sectorul de canion Vima Mică – Sălnița, unul dintre cele mai sălbatice segmente ale râului.',
    nature: 'Pereți de dolomită, meandre sălbatice și formațiuni stâncoase spectaculoase în imediata apropiere.',
    activities: 'Rafting și caiac (primăvara și după ploi), drumeție pe ruta spre Dealu Corbului și Culmea Prelucilor.'
  },
  {
    id: 'peteritea',
    name: 'Peteritea',
    role: 'Patrimoniu & Trasee',
    categories: ['monument', 'chei'],
    shortDesc: 'Găzduiește biserica de lemn din cca. 1842 (MM-II-m-B-04602) cu pridvor pe șase stâlpi și este punct de start pe traseul spre Custura Cetățelei.',
    tags: ['Monument Istoric', 'Pridvor pe 6 stâlpi', 'Drumeții'],
    summary: 'Sat primitor aflat pe ruta de acces dinspre Dealul Mesteacăn, cu o biserică de lemn de secol XVIII–XIX și trasee montane apreciate.',
    highlights: 'Biserica de lemn „Sfinții Arhangheli Mihail și Gavriil” (ridicată cca. 1842, LMI: MM-II-m-B-04602), cu pridvor deschis pe șase stâlpi, pictură pe fond albastru și vechea masă de altar din piatră.',
    nature: 'Coline verzi și punct de pornire pe traseul de aventură Peteritea – Vima Mică – Custura Cetățelei – Scărița Asprei.',
    activities: 'Turism cultural-religios, drumeții de creastă, cicloturism pe drumurile colinare.'
  },
  {
    id: 'jugastreni',
    name: 'Jugăstreni',
    role: 'Meșteri Lemnari',
    categories: ['monument'],
    shortDesc: 'Cunoscut pentru biserica de lemn ridicată între 1846–1866 de familia de meșteri Horța (MM-II-m-B-04593), cu pictură interioară valoroasă și icoane vechi.',
    tags: ['Monument Istoric', 'Meșterii Horța', 'Icoane sec. XIX'],
    summary: 'Sat cunoscut pentru biserica sa monumentală de lemn, operă a celebrei familii de meșteri lemnari Horța din Țara Lăpușului.',
    highlights: 'Biserica de lemn „Sfinții Arhangheli Mihail și Gavriil” (1846–1866, LMI: MM-II-m-B-04593), cu pridvor vestic monumental, pictură interioară din 1866 („Fecioarele înțelepte și Fecioarele nebune”) și icoane din sec. XIX.',
    nature: 'Dealuri liniștite cu livezi tradiționale și atmosferă autentică de sat lăpușean.',
    activities: 'Descoperirea artei lemnului și a iconografiei locale, plimbări în natură.'
  },
  {
    id: 'aspra',
    name: 'Aspra',
    role: 'Cătun de Culme',
    categories: ['chei', 'culmi'],
    shortDesc: 'Cătun izolat de o liniște profundă, așezat pe preluci înalte, legat de spectaculoasa zonă Scărița Asprei, puntea suspendată și Peștera Bursucilor.',
    tags: ['Scărița Asprei', 'Punte suspendată', 'Ecoturism'],
    summary: 'Sat retras și plin de liniște, așezat pe dealurile înalte de lângă Culmea Prelucilor, cu gospodării risipite și natură neatinsă.',
    highlights: 'Puntea suspendată peste râul Lăpuș și apropierea de spectaculoasa zonă Scărița Asprei și Peștera Bursucilor.',
    nature: 'Microformațiuni de gresii alveolate, păduri de foioase și liniște absolută departe de aglomerația urbană.',
    activities: 'Ecoturism, drumeții spre Scărița Asprei, observarea florei și faunei locale.'
  },
  {
    id: 'dealu-corbului',
    name: 'Dealu Corbului',
    role: 'Panorame pe Culmi',
    categories: ['culmi'],
    shortDesc: 'Sat de culme pe Culmea Prelucilor, păstrând aerul arhaic al satului de munte și oferind panorame impresionante spre Țara Lăpușului și Munții Țibleș.',
    tags: ['Culmea Prelucilor', 'Belvedere Țibleș', 'Sat arhaic'],
    summary: 'Unul dintre cele mai înalte și pitorești sate ale comunei, situat pe Culmea Prelucilor, păstrând aerul arhaic al satului de munte.',
    highlights: 'Bisericuța veche de lemn a satului și drumul spectaculos care urcă dinspre Sălnița peste podul din defileu.',
    nature: 'Puncte de belvedere extraordinare asupra întregii Țări a Lăpușului și spre vârfurile îndepărtate ale Munților Țibleș.',
    activities: 'Fotografie de răsărit/apus, drumeții de belvedere, deconectare totală.'
  }
];

// ----------------------------------------------------------------------------
// 3. ITINERARII RECOMANDATE
// ----------------------------------------------------------------------------
const ITINERARIES = {
  '1-zi': [
    {
      time: '09:00',
      title: 'Sosire în Vima Mică & Biserica Monument',
      desc: 'Vizitarea Bisericii de lemn „Sfinții Arhangheli Mihail și Gavriil” (sec. XVII) și a centrului comunei.'
    },
    {
      time: '11:00',
      title: 'Drumeție în Cheile Lăpușului (sectorul Vima Mică – Sălnița)',
      desc: 'Plimbare pe malul defileului spre Custura Vimei și Cotul cel Mare, cu opriri pentru fotografie.'
    },
    {
      time: '14:00',
      title: 'Prânz tradițional & popas în Sălnița',
      desc: 'Degustare de produse locale (brânzeturi, pâine de casă) și traversarea podului din defileu.'
    },
    {
      time: '16:30',
      title: 'Belvedere spre Culmea Prelucilor & Peteritea',
      desc: 'Urcare ușoară spre punctele de panoramă și vizitarea bisericii de lemn din Peteritea la apus.'
    }
  ],
  'weekend': [
    {
      time: 'Ziua 1 · Dimineața',
      title: 'Circuitul Bisericilor de Lemn (Vima Mică – Peteritea – Jugăstreni)',
      desc: 'Descoperirea celor 3 monumente istorice și a picturilor murale unice realizate de meșterii locali.'
    },
    {
      time: 'Ziua 1 · După-amiaza',
      title: 'Cheile Lăpușului & Puntea din Scărița Asprei',
      desc: 'Traseu spre Custura Vimei, Ochiul Gropiței și traversarea punții suspendate spre Aspra.'
    },
    {
      time: 'Ziua 2 · Dimineața',
      title: 'Urcare spre Culmea Prelucilor & Dealu Corbului',
      desc: 'Drumeție din Sălnița spre Dealu Corbului pentru panorame către Țara Lăpușului și Munții Țibleș.'
    },
    {
      time: 'Ziua 2 · După-amiaza',
      title: 'Aventură pe râul Lăpuș sau Tur Etnografic în Vima Mare',
      desc: 'Primăvara: sesiune de caiac/rafting pe Lăpuș; în restul anului: vizită la gospodăriile tradiționale din Vima Mare.'
    }
  ]
};
