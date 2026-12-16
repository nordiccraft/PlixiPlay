export type ModelId = 'plixiplay' | 'pro' | 'promax';
export type EnclosureColorId = 'yellow' | 'coral' | 'blue' | 'white' | 'plum' | 'custom';
export type MountTypeId = 'wall' | 'table' | 'back-to-back' | 'post' | 'floor-stand';
export type GamePackSize = 8 | 16 | 24;
export type BillingMode = 'rent' | 'buy';
export type Lang = 'no' | 'en';

export interface HardwareModel {
  id: ModelId;
  name: string;
  sizeInches: string;
  sizeLabel: string;
  image: string;
  mountNo: string;
  mountEn: string;
  resolution: string;
  dimensions: string;
  popular?: boolean;
  buyPriceNok: number;
  buyPriceEur: number;
  rentMonthlyNok: number;
  rentMonthlyEur: number;
  badgeNo: string;
  badgeEn: string;
  idealForNo: string;
  idealForEn: string;
  descriptionNo: string;
  descriptionEn: string;
}

export const HARDWARE_MODELS: HardwareModel[] = [
  {
    id: 'plixiplay',
    name: 'PlixiPlay',
    sizeInches: '15,6"',
    sizeLabel: '15.6"',
    image: '/images/plixiplay-15.png',
    mountNo: 'Alle 5 festemåter',
    mountEn: 'All 5 mount options',
    resolution: '1920 × 1080 Full HD',
    dimensions: '38 × 24 × 3,5 cm',
    popular: true,
    buyPriceNok: 28900,
    buyPriceEur: 2490,
    rentMonthlyNok: 1190,
    rentMonthlyEur: 105,
    badgeNo: 'Mest populær',
    badgeEn: 'Most popular',
    idealForNo: 'Små venterom, frisør og skranke',
    idealForEn: 'Small waiting rooms, salons & counters',
    descriptionNo:
      'Smidig og plasseringsvennlig touchskjerm som passer rett på vegg, bordstativ eller resepsjonsdisk.',
    descriptionEn:
      'Sleek, space-saving commercial touchscreen built for walls, counter stands, and compact waiting areas.',
  },
  {
    id: 'pro',
    name: 'PlixiPlay Pro',
    sizeInches: '18,5"',
    sizeLabel: '18.5"',
    image: '/images/plixiplay-pro-18.png',
    mountNo: 'Alle 5 festemåter',
    mountEn: 'All 5 mount options',
    resolution: '1920 × 1080 Full HD',
    dimensions: '46 × 29 × 3,8 cm',
    buyPriceNok: 34900,
    buyPriceEur: 2990,
    rentMonthlyNok: 1390,
    rentMonthlyEur: 125,
    badgeNo: 'Mellomstor',
    badgeEn: 'Mid-size',
    idealForNo: 'Tannleger, legekontor og bilforhandlere',
    idealForEn: 'Dental clinics, medical & car dealerships',
    descriptionNo:
      'Vår bestselger med perfekt balanse mellom størrelse og oversikt — god plass for to små hender samtidig.',
    descriptionEn:
      'Our bestseller with the sweet-spot footprint — roomy enough for two kids to play side by side.',
  },
  {
    id: 'promax',
    name: 'PlixiPlay Pro Max',
    sizeInches: '21,5"',
    sizeLabel: '21.5"',
    image: '/images/plixiplay-promax-21.png',
    mountNo: 'Alle 5 festemåter',
    mountEn: 'All 5 mount options',
    resolution: '1920 × 1080 Full HD',
    dimensions: '53 × 33 × 4,0 cm',
    buyPriceNok: 39900,
    buyPriceEur: 3490,
    rentMonthlyNok: 1590,
    rentMonthlyEur: 145,
    badgeNo: 'Stor opplevelse',
    badgeEn: 'Max impact',
    idealForNo: 'Restauranter, hotell, ferge og kjøpesenter',
    idealForEn: 'Restaurants, hotels, ferries & malls',
    descriptionNo:
      'Maksimal synlighet i travle fellesområder. Imponerende skjermflate for flerbruker-lek og sterk merkevarebygging.',
    descriptionEn:
      'Maximum visibility in busy lobbies and family zones. Generous surface for multiplayer fun and bold branding.',
  },
];

export interface GamePackOption {
  count: GamePackSize;
  buyAddNok: number;
  buyAddEur: number;
  rentAddMonthlyNok: number;
  rentAddMonthlyEur: number;
  labelNo: string;
  labelEn: string;
  subNo: string;
  subEn: string;
}

export const GAME_PACKS: GamePackOption[] = [
  {
    count: 8,
    buyAddNok: 0,
    buyAddEur: 0,
    rentAddMonthlyNok: 0,
    rentAddMonthlyEur: 0,
    labelNo: '8 spill',
    labelEn: '8 games',
    subNo: 'Inkludert startpakke',
    subEn: 'Included starter pack',
  },
  {
    count: 16,
    buyAddNok: 4900,
    buyAddEur: 420,
    rentAddMonthlyNok: 150,
    rentAddMonthlyEur: 15,
    labelNo: '16 spill',
    labelEn: '16 games',
    subNo: 'Variert utvalg for alle aldre',
    subEn: 'Rich variety for all ages',
  },
  {
    count: 24,
    buyAddNok: 7900,
    buyAddEur: 690,
    rentAddMonthlyNok: 290,
    rentAddMonthlyEur: 25,
    labelNo: '24 spill (Komplett)',
    labelEn: '24 games (Full)',
    subNo: 'Hele spillbiblioteket',
    subEn: 'Complete game library',
  },
];

export const PLIXICARE_MONTHLY = {
  nok: 490,
  eur: 45,
};

export const PLIXI_INSIGHTS_MONTHLY = {
  nok: 249,
  eur: 22,
};

export const CUSTOM_COLOR_PRICE = {
  nok: 2900,
  eur: 250,
};

export interface EnclosureColorOption {
  id: EnclosureColorId;
  labelNo: string;
  labelEn: string;
  hex: string;
  isCustom?: boolean;
}

export const ENCLOSURE_COLORS: EnclosureColorOption[] = [
  { id: 'yellow', labelNo: 'Solgul', labelEn: 'Sunny Yellow', hex: '#FFB703' },
  { id: 'coral', labelNo: 'Koralloransje', labelEn: 'Coral Orange', hex: '#FF5A1F' },
  { id: 'blue', labelNo: 'Elektrisk blå', labelEn: 'Electric Blue', hex: '#2563EB' },
  { id: 'white', labelNo: 'Ren hvit', labelEn: 'Crisp White', hex: '#F8FAFC' },
  { id: 'plum', labelNo: 'Mørk plomme', labelEn: 'Deep Plum', hex: '#230B38' },
  {
    id: 'custom',
    labelNo: 'Egen RAL-farge',
    labelEn: 'Custom RAL color',
    hex: 'conic-gradient(from 0deg, #FFB703, #FF5A1F, #3B82F6, #10B981, #FFB703)',
    isCustom: true,
  },
];

export interface MountOption {
  id: MountTypeId;
  labelNo: string;
  labelEn: string;
  included: boolean;
}

export const MOUNT_OPTIONS: MountOption[] = [
  { id: 'wall', labelNo: 'Veggfeste', labelEn: 'Wall Mount', included: true },
  { id: 'table', labelNo: 'Bordfeste', labelEn: 'Table Mount', included: true },
  { id: 'back-to-back', labelNo: 'Rygg mot rygg', labelEn: 'Back to Back', included: false },
  { id: 'post', labelNo: 'Søylefeste', labelEn: 'Post Mount', included: false },
  { id: 'floor-stand', labelNo: 'Gulvstativ', labelEn: 'Floor Stand', included: false },
];

export const MENU_BRANDING_PRICE = {
  nok: 4900,
  eur: 420,
};

export function formatCurrency(amount: number, lang: Lang): string {
  if (lang === 'no') {
    return `${amount.toLocaleString('nb-NO')} kr`;
  }
  return `€${amount.toLocaleString('en-US')}`;
}
