/**
 * Addis Commercial Motors - Vanilla Application Logic
 * All vehicle and machinery images loaded from the /img folder
 */

// ================= DATA REPOSITORY =================
const FLEET_INVENTORY = [
  {
    id: 'howo-white-fleet-tx',
    name: 'Sinotruk HOWO 371 Fleet Tipper',
    brand: 'Sinotruk HOWO',
    category: 'Dump Trucks',
    modelCode: 'ZZ3257N3847A',
    availability: 'Ready for Immediate Delivery',
    yardCount: 28,
    image: 'img/IMG_20261129_074050_604.jpg',
    imageAlt: 'Long tarmac lineup of white Sinotruk HOWO heavy-duty commercial trucks ready for fleet delivery',
    summary: 'Bulk-ready 6x4 heavy commercial dump trucks built for highway corridor construction, quarry haulage, and regional logistics contracts.',
    highlights: ['371 HP WD615', '6x4 Heavy Axle', '20 m³ Tipper'],
    specs: [
      { label: 'Engine Model', value: 'WD615.47 · 9.726L Diesel' },
      { label: 'Rated Power', value: '371 HP @ 2,200 rpm' },
      { label: 'Transmission', value: 'HW19710 · 10 Forward / 2 Reverse' },
      { label: 'Drive Configuration', value: '6x4 Double-Reduction Rear Axle' },
      { label: 'Cargo Body Volume', value: '20 m³ High-Tensile Steel' },
      { label: 'Gross Vehicle Weight', value: '25,000 kg Rated / 40T Structural' },
    ],
  },
  {
    id: 'develon-dx225lc-excavator',
    name: 'DEVELON DX225LC Hydraulic Excavator',
    brand: 'DEVELON',
    category: 'Excavators',
    modelCode: 'DX225LC-7M',
    availability: 'Factory-Sealed Arrival',
    yardCount: 6,
    image: 'img/IMG_20261129_074052_120.jpg',
    imageAlt: 'Lineup of brand-new orange DEVELON tracked hydraulic excavators with protective cylinder wrapping',
    summary: '22.5-ton crawler excavator engineered for continuous trenching, roadbed excavation, and hard-rock quarry loading with electronic hydraulic flow control.',
    highlights: ['166 HP Diesel', '1.05 m³ Bucket', '22.5 Ton Class'],
    specs: [
      { label: 'Operating Weight', value: '22,500 kg' },
      { label: 'Engine Output', value: '166 HP (124 kW) @ 1,800 rpm' },
      { label: 'Standard Bucket', value: '1.05 m³ Heavy Rock Bucket' },
      { label: 'Max Digging Depth', value: '6,620 mm' },
      { label: 'Max Digging Reach', value: '9,900 mm' },
      { label: 'Hydraulic Flow', value: '2 x 211 L/min Axial Piston Pumps' },
    ],
  },
  {
    id: 'xcmg-zl50gn-loader',
    name: 'XCMG ZL50GN Wheel Loader',
    brand: 'XCMG',
    category: 'Wheel Loaders',
    modelCode: 'ZL50GN · 5T',
    availability: 'In Yard Stock',
    yardCount: 5,
    image: 'img/IMG_20261129_074053_492.jpg',
    imageAlt: 'Yellow and charcoal XCMG ZL50GN heavy wheel loader stationed in the dealership yard',
    summary: 'Heavy-duty 5-ton articulated wheel loader featuring high breakout force, reinforced Z-bar linkage, and pressurized ROPS/FOPS operator cabin.',
    highlights: ['220 HP Weichai', '3.0 m³ Bucket', '5,000 kg Payload'],
    specs: [
      { label: 'Rated Load Capacity', value: '5,000 kg' },
      { label: 'Bucket Capacity', value: '3.0 m³ Reinforced Blade' },
      { label: 'Engine Power', value: '162 kW (220 HP) @ 2,000 rpm' },
      { label: 'Max Breakout Force', value: '170 kN' },
      { label: 'Dumping Clearance', value: '3,100 mm' },
      { label: 'Operating Weight', value: '17,500 kg' },
    ],
  },
  {
    id: 'howo-red-371-yard',
    name: 'Sinotruk HOWO 371 Mining Dump Truck',
    brand: 'Sinotruk HOWO',
    category: 'Dump Trucks',
    modelCode: 'ZZ3257N3847W',
    availability: 'Ready for Immediate Delivery',
    yardCount: 14,
    image: 'img/IMG_20261129_074049_805.jpg',
    imageAlt: 'Crimson red Sinotruk HOWO dump trucks lined up beside a heavy rear tipper box in the yard',
    summary: 'Reinforced U-shape and square-box mining tippers equipped with steel headlamp guards, dual-circuit air brakes, and front-mounted Hyva-type hydraulic lift.',
    highlights: ['371 HP Turbo', '8 mm Floor Plate', 'Headlamp Guards'],
    specs: [
      { label: 'Engine Output', value: '371 HP Euro II Mechanical Pump' },
      { label: 'Tipper Box Spec', value: '5,600 x 2,300 x 1,500 mm' },
      { label: 'Plate Thickness', value: '8 mm Floor / 6 mm Side Wall' },
      { label: 'Front / Rear Axles', value: 'HF9 9T Front / HC16 2x16T Rear' },
      { label: 'Fuel Capacity', value: '400 L Aluminum Tank' },
      { label: 'Tire Specification', value: '12.00R20 Mining Radial (10+1)' },
    ],
  },
  {
    id: 'howo-red-336-series',
    name: 'Sinotruk HOWO 336 / 340 Construction Tipper',
    brand: 'Sinotruk HOWO',
    category: 'Dump Trucks',
    modelCode: 'ZZ3257M3641A',
    availability: 'In Yard Stock',
    yardCount: 18,
    image: 'img/IMG_20261129_074056_317.jpg',
    imageAlt: 'Row of red Sinotruk HOWO 336 and 340 heavy commercial trucks parked in sunlight',
    summary: 'Versatile municipal and civil-engineering 336–340 HP tippers tuned for optimal fuel economy across mixed urban haul routes and steep highland grades.',
    highlights: ['336 HP Engine', '18 m³ Tipper', 'Sleeper Cab'],
    specs: [
      { label: 'Engine Output', value: '336 HP / 340 HP Inline-6 Diesel' },
      { label: 'Torque Peak', value: '1,350 Nm @ 1,100–1,600 rpm' },
      { label: 'Transmission', value: 'HW19710 Manual 10-Speed' },
      { label: 'Cabin Configuration', value: 'HW76 Single Sleeper with A/C' },
      { label: 'Cargo Body Volume', value: '18 m³ Reinforced Tipper' },
      { label: 'Gradeability', value: '38% Fully Loaded' },
    ],
  },
  {
    id: 'howo-white-quarry-6x4',
    name: 'Sinotruk HOWO 6x4 Quarry Fleet Batch',
    brand: 'Sinotruk HOWO',
    category: 'Dump Trucks',
    modelCode: 'ZZ3257N3647Q',
    availability: 'Multi-Unit Fleet Pricing',
    yardCount: 22,
    image: 'img/IMG_20261129_074054_574.jpg',
    imageAlt: 'Row of white Sinotruk HOWO commercial heavy trucks with reinforced front grilles on quarry gravel yard',
    summary: 'All-terrain white fleet configuration with factory steel bumper grilles, multi-leaf heavy suspension springs, and optional telematics fleet tracking.',
    highlights: ['Multi-Leaf Spring', '400L Fuel Tank', 'Fleet Batch Ready'],
    specs: [
      { label: 'Engine Power', value: '371 HP High-Altitude Calibrated' },
      { label: 'Suspension', value: '10/12 Heavy Multi-Leaf Semi-Elliptical' },
      { label: 'Chassis Frame', value: '8+8 mm Double-Layer U-Profile' },
      { label: 'Steering System', value: 'ZF8118 Hydraulic Power Steering' },
      { label: 'Braking System', value: 'Dual-Circuit Air + Exhaust Brake' },
      { label: 'Warranty Coverage', value: '12 Months / 60,000 km Powertrain' },
    ],
  },
];

const HERO_SLIDES = [
  {
    brandLine: 'Sinotruk HOWO · Addis Ababa Yard Stock',
    headline: 'Heavy-Duty Commercial Fleets Ready for Immediate Dispatch',
    description: 'Authorized commercial truck and earthmoving equipment dealership serving highway contractors, mining operations, and national logistics operators.',
    image: 'img/IMG_20261129_074050_604.jpg',
    unitId: 'howo-white-fleet-tx',
  },
  {
    brandLine: 'DEVELON Construction Equipment · New Yard Arrival',
    headline: 'Factory-Delivered DX225LC Hydraulic Excavators',
    description: 'Brand-new crawler excavators with reinforced rock buckets, high-efficiency axial piston hydraulics, and full Addis Ababa parts depot backing.',
    image: 'img/IMG_20261129_074052_120.jpg',
    unitId: 'develon-dx225lc-excavator',
  },
  {
    brandLine: 'XCMG Earthmoving · 5-Ton Loader Series',
    headline: 'XCMG ZL50GN Wheel Loaders Built for Quarry Production',
    description: '220 HP Weichai powertrains paired with 3.0 m³ high-strength buckets, ready for immediate Pre-Delivery Inspection and regional dispatch.',
    image: 'img/IMG_20261129_074053_492.jpg',
    unitId: 'xcmg-zl50gn-loader',
  },
  {
    brandLine: 'Sinotruk HOWO 371 · Mining Tipper Fleet',
    headline: 'Reinforced 6x4 Dump Trucks for Heavy Civil Works',
    description: 'High-tensile 20 m³ tipper bodies, double-reduction axles, and steel headlamp protection stocked in bulk for turnkey fleet handover.',
    image: 'img/IMG_20261129_074056_317.jpg',
    unitId: 'howo-red-336-series',
  },
];

const BRAND_PORTFOLIOS = [
  {
    brand: 'Sinotruk HOWO',
    segment: 'Commercial Haulage & Tippers',
    units: '82 Units Stocked',
    description: 'Heavy-duty 6x4 mining dump trucks, 336/371 HP construction tippers, and regional tractor units backed by factory-matched driveline assemblies.',
    models: 'HOWO 371 · HOWO 336 · HOWO 340',
  },
  {
    brand: 'XCMG',
    segment: 'Wheel Loaders & Quarry Handling',
    units: '5 Units Stocked',
    description: 'High-breakout articulated loaders engineered for aggregate batching, crushed stone loading, and high-altitude civil infrastructure sites.',
    models: 'ZL50GN · 5-Ton Heavy Loader',
  },
  {
    brand: 'DEVELON',
    segment: 'Hydraulic Crawler Excavators',
    units: '6 Units Stocked',
    description: 'Next-generation Korean hydraulic excavators built for sustained rock trenching, foundation excavation, and bulk earthmoving productivity.',
    models: 'DX225LC-7M · 22.5 Ton Class',
  },
];

const DEALERSHIP_SERVICES = [
  {
    index: '01',
    title: 'Pre-Delivery Inspection & Fleet Commissioning',
    summary: 'Every Sinotruk HOWO truck, XCMG loader, and DEVELON excavator undergoes a 64-point hydraulic, powertrain, and electrical commissioning check before leaving our Addis Ababa yard.',
    metric: '64-Point PDI Sign-Off',
    deliverables: [
      'Full fluid, grease, and hydraulic pressure calibration',
      'Tipper hoist load test and brake circuit certification',
      'Regional road registration and customs clearance dossier',
    ],
  },
  {
    index: '02',
    title: 'Genuine OEM Spare Parts Warehousing',
    summary: 'Dedicated bonded parts warehouse stocking fast-moving filters, clutch assemblies, hydraulic seal kits, injectors, and undercarriage rollers for zero-downtime fleet operations.',
    metric: '14,500+ OEM SKUs Stocked',
    deliverables: [
      'Genuine Sinotruk, Weichai, XCMG, and DEVELON components',
      'Same-day counter dispatch in Addis Ababa and overnight branch courier',
      'Bulk fleet maintenance filter kits packaged by service interval',
    ],
  },
  {
    index: '03',
    title: 'Certified Workshop & Mobile Field Service',
    summary: 'Heavy-bay maintenance hangars and equipped mobile diagnostic trucks deploy directly to highway corridors, dam sites, and quarry operations nationwide.',
    metric: '24-Hour Field Dispatch',
    deliverables: [
      'Engine overhaul, transmission rebuild, and hydraulic pump calibration',
      'Preventive maintenance contracts tailored to engine hours or kilometers',
      'On-site emergency roadside and quarry recovery support',
    ],
  },
  {
    index: '04',
    title: 'Operator & Technician Training Academy',
    summary: 'Structured handover training equips client drivers and site mechanics with fuel-efficient shifting practices, daily inspection routines, and diagnostic fault isolation.',
    metric: 'Certified Handover Included',
    deliverables: [
      'Practical yard orientation for HOWO 10-speed & 12-speed gearboxes',
      'Hydraulic care and bucket cycle efficiency for XCMG & DEVELON operators',
      'Bilingual Amharic & English maintenance checklists',
    ],
  },
];

const SPARE_PARTS_CATALOG = [
  {
    id: 'part-1',
    brand: 'Sinotruk HOWO',
    partName: 'WD615 Overhaul Gasket & Piston Liner Kit',
    partNumber: 'VG1540040018-OEM',
    compatibility: 'HOWO 336 / 371 · 6x4 Tippers',
    stockStatus: 'In Stock · Addis Main Depot',
  },
  {
    id: 'part-2',
    brand: 'Sinotruk HOWO',
    partName: '430mm Diaphragm Clutch Plate & Pressure Assembly',
    partNumber: 'AZ9725160200-OEM',
    compatibility: 'HW19710 / HW19712 Gearboxes',
    stockStatus: 'In Stock · All 6 Branches',
  },
  {
    id: 'part-3',
    brand: 'DEVELON',
    partName: 'High-Pressure Main Hydraulic Boom Seal Kit',
    partNumber: 'K1045792B-GEN',
    compatibility: 'DX225LC / DX300LC Excavators',
    stockStatus: 'In Stock · Addis Main Depot',
  },
  {
    id: 'part-4',
    brand: 'XCMG',
    partName: 'ZL50GN Transmission Torque Converter Filter & Pump',
    partNumber: '800304215-OEM',
    compatibility: 'XCMG ZL50GN / LW500FN Loaders',
    stockStatus: 'In Stock · Addis Main Depot',
  },
];

const BRANCH_LOCATIONS = [
  {
    id: 'addis',
    city: 'Addis Ababa (Head Office)',
    role: 'Main Showroom, Heavy Yard & Central Parts Depot',
    address: 'Bole Sub-City, Ring Road Industrial Corridor, Addis Ababa',
    phone: '+251 11 661 0000',
    hours: 'Mon – Sat · 08:00 – 17:30',
    bays: '18 Heavy Service Bays',
  },
  {
    id: 'hawassa',
    city: 'Hawassa',
    role: 'Southern Corridor Fleet & Machinery Branch',
    address: 'Hawassa Industrial Zone, Main Highway South',
    phone: '+251 46 220 4410',
    hours: 'Mon – Sat · 08:00 – 17:00',
    bays: '6 Heavy Service Bays',
  },
  {
    id: 'bahir-dar',
    city: 'Bahir Dar',
    role: 'Amhara Regional Truck & Parts Center',
    address: 'Kebele 14 Logistics Avenue, Bahir Dar',
    phone: '+251 58 220 8820',
    hours: 'Mon – Sat · 08:00 – 17:00',
    bays: '5 Heavy Service Bays',
  },
  {
    id: 'dire-dawa',
    city: 'Dire Dawa',
    role: 'Eastern Freight & Port Transit Support Hub',
    address: 'Sabian Freight Terminal Road, Dire Dawa',
    phone: '+251 25 111 3390',
    hours: 'Mon – Sat · 08:00 – 17:30',
    bays: '8 Heavy Service Bays',
  },
  {
    id: 'jimma',
    city: 'Jimma',
    role: 'Western Construction & Quarry Support Desk',
    address: 'Merkato Commercial District, Jimma',
    phone: '+251 47 111 7205',
    hours: 'Mon – Fri · 08:00 – 17:00',
    bays: '4 Heavy Service Bays',
  },
  {
    id: 'mekelle',
    city: 'Mekelle',
    role: 'Northern Infrastructure & Parts Distribution',
    address: 'Quiha Industrial Road, Mekelle',
    phone: '+251 34 440 5190',
    hours: 'Mon – Sat · 08:00 – 17:00',
    bays: '6 Heavy Service Bays',
  },
];

// ================= APP STATE =================
let activeHeroSlide = 0;
let heroTimer = null;
let currentCategory = 'All';
let currentBrand = 'All';
let currentSearch = '';
let currentPartBrand = 'All';
let activeBranchId = 'addis';
let activeModalUnit = null;

// ================= INITIALIZATION =================
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('currentYear').textContent = new Date().getFullYear();

  initMobileNav();
  initHero();
  renderBrands();
  initFleetFilters();
  renderInventory();
  renderServices();
  initPartsFilters();
  renderParts();
  initBranches();
  initQuoteForm();
  initModal();
});

// ================= MOBILE NAVIGATION =================
function initMobileNav() {
  const btn = document.getElementById('mobileMenuBtn');
  const menu = document.getElementById('mobileMenu');
  const menuIcon = document.getElementById('menuIcon');
  const closeIcon = document.getElementById('closeIcon');

  btn.addEventListener('click', () => {
    const isHidden = menu.classList.contains('hidden');
    if (isHidden) {
      menu.classList.remove('hidden');
      menuIcon.classList.add('hidden');
      closeIcon.classList.remove('hidden');
    } else {
      menu.classList.add('hidden');
      menuIcon.classList.remove('hidden');
      closeIcon.classList.add('hidden');
    }
  });

  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      menu.classList.add('hidden');
      menuIcon.classList.remove('hidden');
      closeIcon.classList.add('hidden');
    });
  });
}

// ================= HERO CAROUSEL =================
function initHero() {
  const updateSlide = () => {
    const slide = HERO_SLIDES[activeHeroSlide];
    document.getElementById('heroBrandLine').textContent = slide.brandLine;
    document.getElementById('heroHeadline').textContent = slide.headline;
    document.getElementById('heroDesc').textContent = slide.description;

    const img = document.getElementById('heroImage');
    img.src = slide.image;
    img.alt = slide.headline;

    const dotsContainer = document.getElementById('heroDots');
    dotsContainer.innerHTML = HERO_SLIDES.map((_, i) => `
      <button type="button" aria-label="Slide ${i + 1}" class="hero-dot-btn h-1.5 rounded-sm transition-all duration-200 ${
        i === activeHeroSlide ? 'w-8 bg-red-700' : 'w-4 bg-slate-300 hover:bg-slate-400'
      }" data-index="${i}"></button>
    `).join('') + `<span class="ml-2 font-mono text-xs text-slate-500 tabular-nums">0${activeHeroSlide + 1} / 0${HERO_SLIDES.length}</span>`;

    dotsContainer.querySelectorAll('.hero-dot-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        activeHeroSlide = parseInt(e.currentTarget.getAttribute('data-index'), 10);
        updateSlide();
        resetTimer();
      });
    });
  };

  const nextSlide = () => {
    activeHeroSlide = (activeHeroSlide + 1) % HERO_SLIDES.length;
    updateSlide();
  };

  const prevSlide = () => {
    activeHeroSlide = (activeHeroSlide - 1 + HERO_SLIDES.length) % HERO_SLIDES.length;
    updateSlide();
  };

  const resetTimer = () => {
    if (heroTimer) clearInterval(heroTimer);
    heroTimer = setInterval(nextSlide, 6500);
  };

  document.getElementById('heroNextBtn').addEventListener('click', () => {
    nextSlide();
    resetTimer();
  });

  document.getElementById('heroPrevBtn').addEventListener('click', () => {
    prevSlide();
    resetTimer();
  });

  const inspectFeatured = () => {
    const slide = HERO_SLIDES[activeHeroSlide];
    const unit = FLEET_INVENTORY.find((u) => u.id === slide.unitId);
    if (unit) openModal(unit);
  };

  document.getElementById('heroSpecBtn').addEventListener('click', inspectFeatured);
  document.getElementById('heroOverlaySpecBtn').addEventListener('click', inspectFeatured);

  updateSlide();
  resetTimer();
}

// ================= BRANDS OVERVIEW =================
function renderBrands() {
  const container = document.getElementById('brandsGrid');
  container.innerHTML = BRAND_PORTFOLIOS.map((item) => {
    const isActive = currentBrand === item.brand;
    return `
      <button type="button" data-brand="${item.brand}" class="brand-card text-left p-6 rounded-lg border transition-colors cursor-pointer flex flex-col justify-between ${
        isActive
          ? 'bg-slate-900 text-white border-slate-900'
          : 'bg-slate-50 text-slate-900 border-slate-200 hover:border-slate-300 hover:bg-white'
      }">
        <div>
          <div class="flex items-center justify-between gap-2 text-xs mb-4 ${isActive ? 'text-slate-300' : 'text-slate-500'}">
            <span>${item.segment}</span>
            <span class="font-mono tabular-nums">${item.units}</span>
          </div>
          <h3 class="font-display text-xl font-bold tracking-tight mb-2">${item.brand}</h3>
          <p class="text-sm leading-relaxed mb-6 ${isActive ? 'text-slate-300' : 'text-slate-600'}">${item.description}</p>
        </div>
        <div class="pt-4 border-t flex items-center justify-between gap-3 text-xs font-medium ${
          isActive ? 'border-slate-700 text-white' : 'border-slate-200 text-slate-800'
        }">
          <span class="truncate">${item.models}</span>
          <span class="inline-flex items-center gap-1 shrink-0">
            Filter Fleet
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 17L17 7m0 0H7m10 0v10"></path></svg>
          </span>
        </div>
      </button>
    `;
  }).join('');

  container.querySelectorAll('.brand-card').forEach((card) => {
    card.addEventListener('click', (e) => {
      const b = e.currentTarget.getAttribute('data-brand');
      currentBrand = (currentBrand === b) ? 'All' : b;
      renderBrands();
      renderBrandFilterButtons();
      renderInventory();
      document.getElementById('fleet').scrollIntoView({ behavior: 'smooth' });
    });
  });
}

// ================= FLEET CATALOG & FILTERS =================
const CATEGORIES = ['All', 'Dump Trucks', 'Wheel Loaders', 'Excavators'];
const BRANDS = ['All', 'Sinotruk HOWO', 'XCMG', 'DEVELON'];

function initFleetFilters() {
  const catContainer = document.getElementById('categoryFilters');
  catContainer.innerHTML = CATEGORIES.map((c) => `
    <button type="button" data-category="${c}" class="category-btn px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
      c === currentCategory ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
    }">
      ${c === 'All' ? 'All Equipment' : c}
    </button>
  `).join('');

  catContainer.querySelectorAll('.category-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      currentCategory = e.currentTarget.getAttribute('data-category');
      initFleetFilters();
      renderInventory();
    });
  });

  renderBrandFilterButtons();

  const searchInput = document.getElementById('searchInput');
  searchInput.addEventListener('input', (e) => {
    currentSearch = e.target.value.toLowerCase().trim();
    renderInventory();
  });

  document.getElementById('resetFiltersBtn').addEventListener('click', () => {
    currentCategory = 'All';
    currentBrand = 'All';
    currentSearch = '';
    searchInput.value = '';
    initFleetFilters();
    renderBrands();
    renderInventory();
  });
}

function renderBrandFilterButtons() {
  const brandContainer = document.getElementById('brandFilters');
  brandContainer.innerHTML = BRANDS.map((b) => `
    <button type="button" data-brand="${b}" class="brand-filter-btn px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap ${
      b === currentBrand
        ? 'bg-slate-900 text-white border-slate-900'
        : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:text-slate-900'
    }">
      ${b === 'All' ? 'All Brands' : b}
    </button>
  `).join('');

  brandContainer.querySelectorAll('.brand-filter-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      currentBrand = e.currentTarget.getAttribute('data-brand');
      renderBrandFilterButtons();
      renderBrands();
      renderInventory();
    });
  });
}

function renderInventory() {
  const grid = document.getElementById('inventoryGrid');
  const emptyState = document.getElementById('inventoryEmptyState');

  const filtered = FLEET_INVENTORY.filter((unit) => {
    const matchesCategory = currentCategory === 'All' || unit.category === currentCategory;
    const matchesBrand = currentBrand === 'All' || unit.brand === currentBrand;
    const matchesSearch =
      !currentSearch ||
      unit.name.toLowerCase().includes(currentSearch) ||
      unit.modelCode.toLowerCase().includes(currentSearch) ||
      unit.brand.toLowerCase().includes(currentSearch) ||
      unit.summary.toLowerCase().includes(currentSearch);
    return matchesCategory && matchesBrand && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');
  grid.innerHTML = filtered.map((unit) => `
    <article class="group bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col justify-between transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-md">
      <div>
        <button type="button" data-id="${unit.id}" class="open-spec-trigger block w-full aspect-[4/3] bg-slate-100 overflow-hidden cursor-pointer">
          <img src="${unit.image}" alt="${unit.imageAlt}" class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]" />
        </button>
        <div class="p-5 sm:p-6">
          <div class="flex items-center gap-2 text-xs text-slate-500 mb-2">
            <span class="font-medium text-slate-700">${unit.brand}</span>
            <span>·</span>
            <span>${unit.category}</span>
            <span>·</span>
            <span class="font-mono tabular-nums text-slate-700">${unit.yardCount} Ready</span>
          </div>
          <h3 class="font-display text-lg font-bold text-slate-900 tracking-tight mb-1">${unit.name}</h3>
          <p class="font-mono text-xs text-slate-500 mb-3">Model ${unit.modelCode} · ${unit.availability}</p>
          <p class="text-sm text-slate-600 leading-relaxed mb-5 line-clamp-2">${unit.summary}</p>
          <div class="grid grid-cols-3 gap-2 py-3 border-y border-slate-100 text-xs">
            ${unit.highlights.map((h) => `<div class="font-mono text-slate-700 truncate" title="${h}">${h}</div>`).join('')}
          </div>
        </div>
      </div>
      <div class="px-5 sm:px-6 pb-5 sm:pb-6 flex items-center justify-between gap-3">
        <button type="button" data-id="${unit.id}" class="open-spec-trigger px-4 py-2 text-xs font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors">
          Technical Specs
        </button>
        <button type="button" data-id="${unit.id}" class="quote-unit-btn inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-red-700 hover:bg-red-800 rounded-md transition-colors">
          <span>Request Quote</span>
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
        </button>
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('.open-spec-trigger').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const id = e.currentTarget.getAttribute('data-id');
      const unit = FLEET_INVENTORY.find((u) => u.id === id);
      if (unit) openModal(unit);
    });
  });

  grid.querySelectorAll('.quote-unit-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const id = e.currentTarget.getAttribute('data-id');
      const unit = FLEET_INVENTORY.find((u) => u.id === id);
      if (unit) prefillQuote(`${unit.name} (${unit.modelCode})`);
    });
  });
}

// ================= SERVICES =================
function renderServices() {
  const container = document.getElementById('servicesContainer');
  container.innerHTML = DEALERSHIP_SERVICES.map((s) => `
    <div class="bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between gap-2 text-xs text-slate-500 mb-3">
          <span class="font-mono font-medium text-slate-900">${s.index}. Service Pillar</span>
          <span class="font-mono text-red-700">${s.metric}</span>
        </div>
        <h3 class="font-display text-lg font-bold text-slate-900 mb-2">${s.title}</h3>
        <p class="text-sm text-slate-600 leading-relaxed mb-4">${s.summary}</p>
      </div>
      <ul class="space-y-2 pt-4 border-t border-slate-100">
        ${s.deliverables.map((d) => `
          <li class="flex items-start gap-2 text-xs text-slate-700 leading-relaxed">
            <svg class="w-3.5 h-3.5 text-red-700 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
            <span>${d}</span>
          </li>
        `).join('')}
      </ul>
    </div>
  `).join('');

  document.querySelectorAll('.prefill-quote-link').forEach((link) => {
    link.addEventListener('click', (e) => {
      const subject = e.currentTarget.getAttribute('data-subject');
      if (subject) prefillQuote(subject);
    });
  });
}

// ================= GENUINE SPARE PARTS =================
const PART_BRANDS = ['All', 'Sinotruk HOWO', 'XCMG', 'DEVELON'];

function initPartsFilters() {
  const container = document.getElementById('partBrandFilters');
  container.innerHTML = PART_BRANDS.map((b) => `
    <button type="button" data-partbrand="${b}" class="part-brand-btn px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
      b === currentPartBrand ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
    }">
      ${b === 'All' ? 'All OEM Parts' : b}
    </button>
  `).join('');

  container.querySelectorAll('.part-brand-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      currentPartBrand = e.currentTarget.getAttribute('data-partbrand');
      initPartsFilters();
      renderParts();
    });
  });
}

function renderParts() {
  const tbody = document.getElementById('partsTableBody');
  const filtered = SPARE_PARTS_CATALOG.filter(
    (p) => currentPartBrand === 'All' || p.brand === currentPartBrand
  );

  tbody.innerHTML = filtered.map((p) => `
    <tr class="hover:bg-slate-50 transition-colors">
      <td class="py-4 px-5 font-medium text-slate-900 whitespace-nowrap">${p.brand}</td>
      <td class="py-4 px-5 text-slate-800">${p.partName}</td>
      <td class="py-4 px-5 font-mono text-xs text-slate-600 tabular-nums whitespace-nowrap">${p.partNumber}</td>
      <td class="py-4 px-5 text-slate-600">${p.compatibility}</td>
      <td class="py-4 px-5 text-slate-700 whitespace-nowrap">${p.stockStatus}</td>
      <td class="py-4 px-5 text-right whitespace-nowrap">
        <button type="button" data-part="Spare Part Inquiry: ${p.partName} (${p.partNumber})" class="order-part-btn text-xs font-medium text-red-700 hover:text-red-800 underline underline-offset-4">
          Order Part
        </button>
      </td>
    </tr>
  `).join('');

  tbody.querySelectorAll('.order-part-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const partSubject = e.currentTarget.getAttribute('data-part');
      prefillQuote(partSubject);
    });
  });
}

// ================= BRANCHES =================
function initBranches() {
  const tabsContainer = document.getElementById('branchTabs');
  const citySelect = document.getElementById('branchCitySelect');

  citySelect.innerHTML = BRANCH_LOCATIONS.map((b) => `
    <option value="${b.city}">${b.city}</option>
  `).join('');

  const renderTabs = () => {
    tabsContainer.innerHTML = BRANCH_LOCATIONS.map((b) => `
      <button type="button" data-id="${b.id}" class="branch-tab-btn px-3.5 py-2.5 text-left text-xs font-medium rounded-md border transition-colors ${
        b.id === activeBranchId
          ? 'bg-slate-900 text-white border-slate-900'
          : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
      }">
        <span class="block truncate">${b.city}</span>
      </button>
    `).join('');

    tabsContainer.querySelectorAll('.branch-tab-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        activeBranchId = e.currentTarget.getAttribute('data-id');
        renderTabs();
        updateBranchCard();
      });
    });
  };

  const updateBranchCard = () => {
    const b = BRANCH_LOCATIONS.find((loc) => loc.id === activeBranchId) || BRANCH_LOCATIONS[0];
    document.getElementById('branchRole').textContent = b.role;
    document.getElementById('branchCity').textContent = b.city;
    document.getElementById('branchAddress').textContent = b.address;
    document.getElementById('branchPhone').textContent = b.phone;
    document.getElementById('branchHours').textContent = b.hours;
    document.getElementById('branchBays').textContent = b.bays;
  };

  renderTabs();
  updateBranchCard();
}

// ================= QUOTE & PROFORMA FORM =================
function initQuoteForm() {
  const datalist = document.getElementById('fleetModelsDatalist');
  datalist.innerHTML = FLEET_INVENTORY.map((item) => `
    <option value="${item.name} (${item.modelCode})"></option>
  `).join('') + `
    <option value="Workshop Maintenance / PDI Service Booking"></option>
    <option value="Genuine OEM Spare Parts Order"></option>
  `;

  const form = document.getElementById('quoteForm');
  const successView = document.getElementById('formSuccessView');
  const resetBtn = document.getElementById('resetFormBtn');

  document.getElementById('modelInterest').value = `${FLEET_INVENTORY[0].name} (${FLEET_INVENTORY[0].modelCode})`;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const fullName = document.getElementById('fullName').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();
    const company = document.getElementById('companyName').value.trim();
    const model = document.getElementById('modelInterest').value.trim();
    const quantity = document.getElementById('quantity').value;
    const branch = document.getElementById('branchCitySelect').value;

    let hasError = false;

    if (!fullName || fullName.length < 2) {
      document.getElementById('errFullName').classList.remove('hidden');
      document.getElementById('fullName').classList.add('border-red-600');
      hasError = true;
    } else {
      document.getElementById('errFullName').classList.add('hidden');
      document.getElementById('fullName').classList.remove('border-red-600');
    }

    const phoneRegex = /^[+\d\s()-]{7,20}$/;
    if (!phoneRegex.test(phone)) {
      document.getElementById('errPhone').classList.remove('hidden');
      document.getElementById('phone').classList.add('border-red-600');
      hasError = true;
    } else {
      document.getElementById('errPhone').classList.add('hidden');
      document.getElementById('phone').classList.remove('border-red-600');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      document.getElementById('errEmail').classList.remove('hidden');
      document.getElementById('email').classList.add('border-red-600');
      hasError = true;
    } else {
      document.getElementById('errEmail').classList.add('hidden');
      document.getElementById('email').classList.remove('border-red-600');
    }

    if (hasError) return;

    const refNum = `ACM-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    document.getElementById('successRefNumber').textContent = refNum;
    document.getElementById('successSummaryMessage').innerHTML = `
      Our commercial sales desk at ${branch} has received your request for 
      <span class="font-medium text-slate-900">${quantity} unit(s)</span> of 
      <span class="font-medium text-slate-900">${model}</span>. 
      A proforma invoice and yard inspection slot will be sent to 
      <span class="font-medium text-slate-900">${email}</span>.
    `;

    document.getElementById('successDetailsBox').innerHTML = `
      <div>Contact: ${fullName} (${phone})</div>
      ${company ? `<div>Organization: ${company}</div>` : ''}
      <div>Requested Item: ${model}</div>
      <div>Preferred Branch: ${branch}</div>
    `;

    form.classList.add('hidden');
    successView.classList.remove('hidden');
  });

  resetBtn.addEventListener('click', () => {
    form.reset();
    document.getElementById('modelInterest').value = `${FLEET_INVENTORY[0].name} (${FLEET_INVENTORY[0].modelCode})`;
    successView.classList.add('hidden');
    form.classList.remove('hidden');
  });
}

function prefillQuote(subjectText) {
  const modelInput = document.getElementById('modelInterest');
  const form = document.getElementById('quoteForm');
  const successView = document.getElementById('formSuccessView');

  if (modelInput) modelInput.value = subjectText;
  if (successView) successView.classList.add('hidden');
  if (form) form.classList.remove('hidden');

  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
}

// ================= MODAL =================
function initModal() {
  const modal = document.getElementById('specModal');
  const modalBox = document.getElementById('specModalBox');
  const closeBtn = document.getElementById('closeModalBtn');
  const dismissBtn = document.getElementById('modalDismissBtn');
  const quoteBtn = document.getElementById('modalRequestQuoteBtn');

  const closeModal = () => {
    modal.classList.add('hidden');
    activeModalUnit = null;
  };

  closeBtn.addEventListener('click', closeModal);
  dismissBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (!modalBox.contains(e.target)) {
      closeModal();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
      closeModal();
    }
  });

  quoteBtn.addEventListener('click', () => {
    if (activeModalUnit) {
      prefillQuote(`${activeModalUnit.name} (${activeModalUnit.modelCode})`);
      closeModal();
    }
  });
}

function openModal(unit) {
  activeModalUnit = unit;
  const modal = document.getElementById('specModal');

  document.getElementById('modalSubTitle').textContent = `${unit.brand} · Model ${unit.modelCode}`;
  document.getElementById('modalTitle').textContent = unit.name;
  document.getElementById('modalImage').src = unit.image;
  document.getElementById('modalImage').alt = unit.imageAlt;
  document.getElementById('modalAvailability').textContent = unit.availability;
  document.getElementById('modalYardCount').textContent = `${unit.yardCount} Units Available`;
  document.getElementById('modalSummary').textContent = unit.summary;

  const tableBody = document.getElementById('modalSpecsTableBody');
  tableBody.innerHTML = unit.specs.map((s) => `
    <tr class="hover:bg-slate-50">
      <th class="py-3 px-4 font-medium text-slate-600 bg-slate-50/60 w-2/5">${s.label}</th>
      <td class="py-3 px-4 font-mono text-xs sm:text-sm text-slate-900 tabular-nums">${s.value}</td>
    </tr>
  `).join('');

  modal.classList.remove('hidden');
}