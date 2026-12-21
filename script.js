// Date interactive pentru cele 7 sate ale Comunei Vima Mică
const VILLAGES_DATA = {
  'vima-mica': {
    name: 'Vima Mică',
    role: 'Sat de reședință',
    summary:
      'Centrul administrativ al comunei, situat la poalele Dealului Vimii, cu acces direct spre spectaculosul sector de canion al Cheilor Lăpușului.',
    highlights:
      'Biserica de lemn „Sfinții Arhangheli Mihail și Gavriil” (sec. XVII, Monument Istoric LMI: MM-II-m-A-04795), cu portal decorat cu torsade și pictură interioară rară („Visul și Scara lui Iacov”). Aici se află și sediul Primăriei Comunei Vima Mică.',
    nature:
      'Poartă de acces către formațiunile stâncoase Custura Vimei, Cotul cel Mare și Ochiul Gropiței din Cheile Lăpușului.',
    activities:
      'Vizită la monumentul istoric, drumeții spre Custura Vimei, punct de pornire pentru tururi de rafting pe râul Lăpuș.'
  },
  'vima-mare': {
    name: 'Vima Mare',
    role: 'Sat cu tradiție istorică',
    summary:
      'Așezare liniștită în microzona Vimei, înconjurată de dealuri împădurite și văi adânci, care păstrează arhitectura rurală tradițională.',
    highlights:
      'Gospodării tradiționale cu șuri masive și porți din lemn specifice zonei de interferență Țara Lăpușului – Țara Chioarului.',
    nature:
      'Priveliști ample spre culmile domoale ale Dealului Vimii și pajiști naturale ideale pentru plimbări.',
    activities:
      'Turism etnografic, fotografie de peisaj, degustare de produse locale din gospodării.'
  },
  'salnita': {
    name: 'Sălnița',
    role: 'Poarta Defileului',
    summary:
      'Localitate pitorească așezată la baza versanților ce coboară spre râul Lăpuș, recunoscută ca principal punct de acces spre canion și Culmea Prelucilor.',
    highlights:
      'Podul din defileul Lăpușului și sectorul de canion Vima Mică – Sălnița, unul dintre cele mai sălbatice segmente ale râului.',
    nature:
      'Pereți de dolomită, meandre sălbatice și formațiuni stâncoase spectaculoase în imediata apropiere.',
    activities:
      'Rafting și caiac (primăvara și după ploi), drumeție pe ruta spre Dealu Corbului și Culmea Prelucilor.'
  },
  'peteritea': {
    name: 'Peteritea',
    role: 'Patrimoniu & Trasee',
    summary:
      'Sat primitor aflat pe ruta de acces dinspre Dealul Mesteacăn, cu o biserică de lemn de secol XVIII–XIX și trasee montane apreciate.',
    highlights:
      'Biserica de lemn „Sfinții Arhangheli Mihail și Gavriil” (ridicată cca. 1842, LMI: MM-II-m-B-04602), cu pridvor deschis pe șase stâlpi, pictură pe fond albastru și vechea masă de altar din piatră.',
    nature:
      'Coline verzi și punct de pornire pe traseul de aventură Peteritea – Vima Mică – Custura Cetățelei – Scărița Asprei.',
    activities:
      'Turism cultural-religios, drumeții de creastă, cicloturism pe drumurile colinare.'
  },
  'jugastreni': {
    name: 'Jugăstreni',
    role: 'Meșteri Lemnari',
    summary:
      'Sat cunoscut pentru biserica sa monumentală de lemn, operă a celebrei familii de meșteri lemnari Horța din Țara Lăpușului.',
    highlights:
      'Biserica de lemn „Sfinții Arhangheli Mihail și Gavriil” (1846–1866, LMI: MM-II-m-B-04593), cu pridvor vestic monumental, pictură interioară din 1866 („Fecioarele înțelepte și Fecioarele nebune”) și icoane din sec. XIX.',
    nature:
      'Dealuri liniștite cu livezi tradiționale și atmosferă autentică de sat lăpușean.',
    activities:
      'Descoperirea artei lemnului și a iconografiei locale, plimbări în natură.'
  },
  'aspra': {
    name: 'Aspra',
    role: 'Cătun de Culme',
    summary:
      'Sat retras și plin de liniște, așezat pe dealurile înalte de lângă Culmea Prelucilor, cu gospodării risipite și natură neatinsă.',
    highlights:
      'Puntea suspendată peste râul Lăpuș și apropierea de spectaculoasa zonă Scărița Asprei și Peștera Bursucilor.',
    nature:
      'Microformațiuni de gresii alveolate, păduri de foioase și liniște absolută departe de aglomerația urbană.',
    activities:
      'Ecoturism, drumeții spre Scărița Asprei, observarea florei și faunei locale.'
  },
  'dealu-corbului': {
    name: 'Dealu Corbului',
    role: 'Panorame pe Culmi',
    summary:
      'Unul dintre cele mai înalte și pitorești sate ale comunei, situat pe Culmea Prelucilor, păstrând aerul arhaic al satului de munte.',
    highlights:
      'Bisericuța veche de lemn a satului și drumul spectaculos care urcă dinspre Sălnița peste podul din defileu.',
    nature:
      'Puncte de belvedere extraordinare asupra întregii Țări a Lăpușului și spre vârfurile îndepărtate ale Munților Țibleș.',
    activities:
      'Fotografie de răsărit/apus, drumeții de belvedere, deconectare totală.'
  }
};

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

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation
  const mobileBtn = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');

  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Village Filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const villageCards = document.querySelectorAll('.village-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      villageCards.forEach((card) => {
        const categories = (card.dataset.category || '').split(' ');
        if (filter === 'all' || categories.includes(filter)) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // 3. Village Modal
  const modal = document.getElementById('village-modal');
  const modalClose = document.getElementById('modal-close');
  const modalRole = document.getElementById('modal-role');
  const modalTitle = document.getElementById('modal-title');
  const modalSummary = document.getElementById('modal-summary');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalNature = document.getElementById('modal-nature');
  const modalActivities = document.getElementById('modal-activities');

  function openVillageModal(id) {
    const data = VILLAGES_DATA[id];
    if (!data || !modal) return;
    modalRole.textContent = data.role;
    modalTitle.textContent = data.name;
    modalSummary.textContent = data.summary;
    modalHighlights.textContent = data.highlights;
    modalNature.textContent = data.nature;
    modalActivities.textContent = data.activities;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeVillageModal() {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  villageCards.forEach((card) => {
    card.addEventListener('click', () => openVillageModal(card.dataset.village));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openVillageModal(card.dataset.village);
      }
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeVillageModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeVillageModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeVillageModal();
  });

  // 4. Attractions Tabs
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      tabPanels.forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      const target = document.getElementById(`tab-${btn.dataset.tab}`);
      if (target) target.classList.add('active');
    });
  });

  // 5. Itinerary Switcher
  const itinBtns = document.querySelectorAll('.itin-btn');
  const itinTimeline = document.getElementById('itinerary-timeline');

  function renderItinerary(key) {
    if (!itinTimeline || !ITINERARIES[key]) return;
    itinTimeline.innerHTML = ITINERARIES[key]
      .map(
        (step) => `
        <div class="timeline-step">
          <div class="step-time">${step.time}</div>
          <div class="step-content">
            <h4>${step.title}</h4>
            <p>${step.desc}</p>
          </div>
        </div>
      `
      )
      .join('');
  }

  itinBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      itinBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderItinerary(btn.dataset.itin);
    });
  });

  renderItinerary('1-zi');
});
