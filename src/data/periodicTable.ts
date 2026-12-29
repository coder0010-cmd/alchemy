export type ElementCategory =
  | 'alkali'
  | 'alkaline'
  | 'transition'
  | 'post-transition'
  | 'metalloid'
  | 'nonmetal'
  | 'halogen'
  | 'noble'
  | 'lanthanide'
  | 'actinide';

export interface PeriodicElement {
  z: number;
  symbol: string;
  name: string;
  mass: number;
  period: number;
  group: number; // 1..18 (f-block uses column index 3..17 for display)
  category: ElementCategory;
  en: number | null; // Pauling electronegativity
  radiusPm: number | null; // Empirical/calculated covalent/atomic radius (pm)
  ie1Kj: number | null; // First ionization energy (kJ/mol)
  config: string;
  exception?: string;
}

const CAT_MAP: Record<string, ElementCategory> = {
  am: 'alkali',
  ae: 'alkaline',
  tm: 'transition',
  pt: 'post-transition',
  md: 'metalloid',
  nm: 'nonmetal',
  ha: 'halogen',
  ng: 'noble',
  la: 'lanthanide',
  ac: 'actinide',
};

/** Compact verified tuple format: [z, sym, name, mass, period, group, cat, en, rad, ie1, config, exception?] */
const RAW: Array<
  [number, string, string, number, number, number, string, number | null, number | null, number | null, string, string?]
> = [
  [1,'H','Hydrogen',1.008,1,1,'nm',2.20,31,1312,'1s¹'],
  [2,'He','Helium',4.0026,1,18,'ng',null,28,2372,'1s²'],
  [3,'Li','Lithium',6.94,2,1,'am',0.98,128,520,'[He] 2s¹'],
  [4,'Be','Beryllium',9.0122,2,2,'ae',1.57,96,900,'[He] 2s²','Higher IE₁ than B (filled 2s² subshell)'],
  [5,'B','Boron',10.81,2,13,'md',2.04,84,801,'[He] 2s² 2p¹','Lower IE₁ than Be (single 2p¹ electron)'],
  [6,'C','Carbon',12.011,2,14,'nm',2.55,76,1086,'[He] 2s² 2p²'],
  [7,'N','Nitrogen',14.007,2,15,'nm',3.04,71,1402,'[He] 2s² 2p³','Higher IE₁ than O (half-filled 2p³)'],
  [8,'O','Oxygen',15.999,2,16,'nm',3.44,66,1314,'[He] 2s² 2p⁴','Lower IE₁ than N (paired 2p⁴ repulsion)'],
  [9,'F','Fluorine',18.998,2,17,'ha',3.98,57,1681,'[He] 2s² 2p⁵','Lower |EA| than Cl (compact 2p repulsion)'],
  [10,'Ne','Neon',20.18,2,18,'ng',null,58,2081,'[He] 2s² 2p⁶'],
  [11,'Na','Sodium',22.99,3,1,'am',0.93,166,496,'[Ne] 3s¹'],
  [12,'Mg','Magnesium',24.305,3,2,'ae',1.31,141,738,'[Ne] 3s²','Higher IE₁ than Al (filled 3s²)'],
  [13,'Al','Aluminium',26.982,3,13,'pt',1.61,121,578,'[Ne] 3s² 3p¹'],
  [14,'Si','Silicon',28.085,3,14,'md',1.90,111,787,'[Ne] 3s² 3p²'],
  [15,'P','Phosphorus',30.974,3,15,'nm',2.19,107,1012,'[Ne] 3s² 3p³','Higher IE₁ than S (half-filled 3p³)'],
  [16,'S','Sulfur',32.06,3,16,'nm',2.58,105,1000,'[Ne] 3s² 3p⁴'],
  [17,'Cl','Chlorine',35.45,3,17,'ha',3.16,102,1251,'[Ne] 3s² 3p⁵','Highest electron affinity (−349 kJ/mol)'],
  [18,'Ar','Argon',39.948,3,18,'ng',null,106,1521,'[Ne] 3s² 3p⁶'],
  [19,'K','Potassium',39.098,4,1,'am',0.82,203,419,'[Ar] 4s¹'],
  [20,'Ca','Calcium',40.078,4,2,'ae',1.00,176,590,'[Ar] 4s²'],
  [21,'Sc','Scandium',44.956,4,3,'tm',1.36,170,633,'[Ar] 3d¹ 4s²'],
  [22,'Ti','Titanium',47.867,4,4,'tm',1.54,160,659,'[Ar] 3d² 4s²'],
  [23,'V','Vanadium',50.942,4,5,'tm',1.63,153,651,'[Ar] 3d³ 4s²'],
  [24,'Cr','Chromium',51.996,4,6,'tm',1.66,139,653,'[Ar] 3d⁵ 4s¹','Exception: half-filled 3d⁵ 4s¹'],
  [25,'Mn','Manganese',54.938,4,7,'tm',1.55,139,717,'[Ar] 3d⁵ 4s²'],
  [26,'Fe','Iron',55.845,4,8,'tm',1.83,132,762,'[Ar] 3d⁶ 4s²'],
  [27,'Co','Cobalt',58.933,4,9,'tm',1.88,126,760,'[Ar] 3d⁷ 4s²'],
  [28,'Ni','Nickel',58.693,4,10,'tm',1.91,124,737,'[Ar] 3d⁸ 4s²'],
  [29,'Cu','Copper',63.546,4,11,'tm',1.90,132,745,'[Ar] 3d¹⁰ 4s¹','Exception: full 3d¹⁰ 4s¹'],
  [30,'Zn','Zinc',65.38,4,12,'tm',1.65,122,906,'[Ar] 3d¹⁰ 4s²','Not strictly transition (full d¹⁰)'],
  [31,'Ga','Gallium',69.723,4,13,'pt',1.81,122,579,'[Ar] 3d¹⁰ 4s² 4p¹','Smaller radius than Al (poor 3d shielding)'],
  [32,'Ge','Germanium',72.63,4,14,'md',2.01,120,762,'[Ar] 3d¹⁰ 4s² 4p²'],
  [33,'As','Arsenic',74.922,4,15,'md',2.18,119,947,'[Ar] 3d¹⁰ 4s² 4p³'],
  [34,'Se','Selenium',78.971,4,16,'nm',2.55,120,941,'[Ar] 3d¹⁰ 4s² 4p⁴'],
  [35,'Br','Bromine',79.904,4,17,'ha',2.96,120,1140,'[Ar] 3d¹⁰ 4s² 4p⁵'],
  [36,'Kr','Krypton',83.798,4,18,'ng',3.00,116,1351,'[Ar] 3d¹⁰ 4s² 4p⁶'],
  [37,'Rb','Rubidium',85.468,5,1,'am',0.82,220,403,'[Kr] 5s¹'],
  [38,'Sr','Strontium',87.62,5,2,'ae',0.95,195,550,'[Kr] 5s²'],
  [39,'Y','Yttrium',88.906,5,3,'tm',1.22,190,600,'[Kr] 4d¹ 5s²'],
  [40,'Zr','Zirconium',91.224,5,4,'tm',1.33,175,640,'[Kr] 4d² 5s²'],
  [41,'Nb','Niobium',92.906,5,5,'tm',1.60,164,652,'[Kr] 4d⁴ 5s¹','Exception: 4d⁴ 5s¹'],
  [42,'Mo','Molybdenum',95.95,5,6,'tm',2.16,154,684,'[Kr] 4d⁵ 5s¹','Exception: 4d⁵ 5s¹'],
  [43,'Tc','Technetium',98,5,7,'tm',1.90,147,702,'[Kr] 4d⁵ 5s²'],
  [44,'Ru','Ruthenium',101.07,5,8,'tm',2.20,146,710,'[Kr] 4d⁷ 5s¹','Exception: 4d⁷ 5s¹'],
  [45,'Rh','Rhodium',102.91,5,9,'tm',2.28,142,720,'[Kr] 4d⁸ 5s¹','Exception: 4d⁸ 5s¹'],
  [46,'Pd','Palladium',106.42,5,10,'tm',2.20,139,804,'[Kr] 4d¹⁰','Exception: zero 5s electrons (4d¹⁰)'],
  [47,'Ag','Silver',107.87,5,11,'tm',1.93,145,731,'[Kr] 4d¹⁰ 5s¹','Exception: full 4d¹⁰ 5s¹'],
  [48,'Cd','Cadmium',112.41,5,12,'tm',1.69,144,868,'[Kr] 4d¹⁰ 5s²'],
  [49,'In','Indium',114.82,5,13,'pt',1.78,142,558,'[Kr] 4d¹⁰ 5s² 5p¹'],
  [50,'Sn','Tin',118.71,5,14,'pt',1.96,139,709,'[Kr] 4d¹⁰ 5s² 5p²'],
  [51,'Sb','Antimony',121.76,5,15,'md',2.05,139,834,'[Kr] 4d¹⁰ 5s² 5p³'],
  [52,'Te','Tellurium',127.6,5,16,'md',2.10,138,869,'[Kr] 4d¹⁰ 5s² 5p⁴'],
  [53,'I','Iodine',126.9,5,17,'ha',2.66,139,1008,'[Kr] 4d¹⁰ 5s² 5p⁵'],
  [54,'Xe','Xenon',131.29,5,18,'ng',2.60,140,1170,'[Kr] 4d¹⁰ 5s² 5p⁶'],
  [55,'Cs','Caesium',132.91,6,1,'am',0.79,244,376,'[Xe] 6s¹'],
  [56,'Ba','Barium',137.33,6,2,'ae',0.89,215,503,'[Xe] 6s²'],
  [57,'La','Lanthanum',138.91,6,3,'la',1.10,207,538,'[Xe] 5d¹ 6s²'],
  [58,'Ce','Cerium',140.12,8,4,'la',1.12,204,534,'[Xe] 4f¹ 5d¹ 6s²'],
  [59,'Pr','Praseodymium',140.91,8,5,'la',1.13,203,527,'[Xe] 4f³ 6s²'],
  [60,'Nd','Neodymium',144.24,8,6,'la',1.14,201,533,'[Xe] 4f⁴ 6s²'],
  [61,'Pm','Promethium',145,8,7,'la',1.13,199,540,'[Xe] 4f⁵ 6s²'],
  [62,'Sm','Samarium',150.36,8,8,'la',1.17,198,545,'[Xe] 4f⁶ 6s²'],
  [63,'Eu','Europium',151.96,8,9,'la',1.20,198,547,'[Xe] 4f⁷ 6s²','Exceptionally large metallic radius'],
  [64,'Gd','Gadolinium',157.25,8,10,'la',1.20,196,593,'[Xe] 4f⁷ 5d¹ 6s²','Exception: half-filled 4f⁷ 5d¹'],
  [65,'Tb','Terbium',158.93,8,11,'la',1.20,194,566,'[Xe] 4f⁹ 6s²'],
  [66,'Dy','Dysprosium',162.5,8,12,'la',1.22,192,573,'[Xe] 4f¹⁰ 6s²'],
  [67,'Ho','Holmium',164.93,8,13,'la',1.23,192,581,'[Xe] 4f¹¹ 6s²'],
  [68,'Er','Erbium',167.26,8,14,'la',1.24,189,589,'[Xe] 4f¹² 6s²'],
  [69,'Tm','Thulium',168.93,8,15,'la',1.25,190,597,'[Xe] 4f¹³ 6s²'],
  [70,'Yb','Ytterbium',173.05,8,16,'la',1.10,187,603,'[Xe] 4f¹⁴ 6s²'],
  [71,'Lu','Lutetium',174.97,8,17,'la',1.27,187,524,'[Xe] 4f¹⁴ 5d¹ 6s²'],
  [72,'Hf','Hafnium',178.49,6,4,'tm',1.30,175,659,'[Xe] 4f¹⁴ 5d² 6s²','Lanthanoid contraction: radius ≈ Zr'],
  [73,'Ta','Tantalum',180.95,6,5,'tm',1.50,170,761,'[Xe] 4f¹⁴ 5d³ 6s²'],
  [74,'W','Tungsten',183.84,6,6,'tm',2.36,162,770,'[Xe] 4f¹⁴ 5d⁴ 6s²'],
  [75,'Re','Rhenium',186.21,6,7,'tm',1.90,151,760,'[Xe] 4f¹⁴ 5d⁵ 6s²'],
  [76,'Os','Osmium',190.23,6,8,'tm',2.20,144,840,'[Xe] 4f¹⁴ 5d⁶ 6s²'],
  [77,'Ir','Iridium',192.22,6,9,'tm',2.20,141,880,'[Xe] 4f¹⁴ 5d⁷ 6s²'],
  [78,'Pt','Platinum',195.08,6,10,'tm',2.28,136,870,'[Xe] 4f¹⁴ 5d⁹ 6s¹','Exception: 5d⁹ 6s¹'],
  [79,'Au','Gold',196.97,6,11,'tm',2.54,136,890,'[Xe] 4f¹⁴ 5d¹⁰ 6s¹','Exception + relativistic contraction'],
  [80,'Hg','Mercury',200.59,6,12,'tm',2.00,132,1007,'[Xe] 4f¹⁴ 5d¹⁰ 6s²'],
  [81,'Tl','Thallium',204.38,6,13,'pt',1.62,145,589,'[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p¹','Inert-pair effect favors +1'],
  [82,'Pb','Lead',207.2,6,14,'pt',2.33,146,716,'[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²','Inert-pair effect favors +2'],
  [83,'Bi','Bismuth',208.98,6,15,'pt',2.02,148,703,'[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p³','Inert-pair effect favors +3'],
  [84,'Po','Polonium',209,6,16,'pt',2.00,140,812,'[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁴'],
  [85,'At','Astatine',210,6,17,'ha',2.20,150,890,'[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁵'],
  [86,'Rn','Radon',222,6,18,'ng',2.20,150,1037,'[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁶'],
  [87,'Fr','Francium',223,7,1,'am',0.70,260,380,'[Rn] 7s¹'],
  [88,'Ra','Radium',226,7,2,'ae',0.90,221,509,'[Rn] 7s²'],
  [89,'Ac','Actinium',227,7,3,'ac',1.10,215,499,'[Rn] 6d¹ 7s²'],
  [90,'Th','Thorium',232.04,9,4,'ac',1.30,206,587,'[Rn] 6d² 7s²'],
  [91,'Pa','Protactinium',231.04,9,5,'ac',1.50,200,568,'[Rn] 5f² 6d¹ 7s²'],
  [92,'U','Uranium',238.03,9,6,'ac',1.38,196,598,'[Rn] 5f³ 6d¹ 7s²'],
  [93,'Np','Neptunium',237,9,7,'ac',1.36,190,605,'[Rn] 5f⁴ 6d¹ 7s²'],
  [94,'Pu','Plutonium',244,9,8,'ac',1.28,187,585,'[Rn] 5f⁶ 7s²'],
  [95,'Am','Americium',243,9,9,'ac',1.30,180,578,'[Rn] 5f⁷ 7s²'],
  [96,'Cm','Curium',247,9,10,'ac',1.30,169,581,'[Rn] 5f⁷ 6d¹ 7s²'],
  [97,'Bk','Berkelium',247,9,11,'ac',1.30,null,601,'[Rn] 5f⁹ 7s²'],
  [98,'Cf','Californium',251,9,12,'ac',1.30,null,608,'[Rn] 5f¹⁰ 7s²'],
  [99,'Es','Einsteinium',252,9,13,'ac',1.30,null,619,'[Rn] 5f¹¹ 7s²'],
  [100,'Fm','Fermium',257,9,14,'ac',1.30,null,627,'[Rn] 5f¹² 7s²'],
  [101,'Md','Mendelevium',258,9,15,'ac',1.30,null,635,'[Rn] 5f¹³ 7s²'],
  [102,'No','Nobelium',259,9,16,'ac',1.30,null,642,'[Rn] 5f¹⁴ 7s²'],
  [103,'Lr','Lawrencium',266,9,17,'ac',1.30,null,470,'[Rn] 5f¹⁴ 7s² 7p¹'],
  [104,'Rf','Rutherfordium',267,7,4,'tm',null,null,null,'[Rn] 5f¹⁴ 6d² 7s²'],
  [105,'Db','Dubnium',268,7,5,'tm',null,null,null,'[Rn] 5f¹⁴ 6d³ 7s²'],
  [106,'Sg','Seaborgium',269,7,6,'tm',null,null,null,'[Rn] 5f¹⁴ 6d⁴ 7s²'],
  [107,'Bh','Bohrium',270,7,7,'tm',null,null,null,'[Rn] 5f¹⁴ 6d⁵ 7s²'],
  [108,'Hs','Hassium',277,7,8,'tm',null,null,null,'[Rn] 5f¹⁴ 6d⁶ 7s²'],
  [109,'Mt','Meitnerium',278,7,9,'tm',null,null,null,'[Rn] 5f¹⁴ 6d⁷ 7s²'],
  [110,'Ds','Darmstadtium',281,7,10,'tm',null,null,null,'[Rn] 5f¹⁴ 6d⁸ 7s²'],
  [111,'Rg','Roentgenium',282,7,11,'tm',null,null,null,'[Rn] 5f¹⁴ 6d⁹ 7s²'],
  [112,'Cn','Copernicium',285,7,12,'tm',null,null,null,'[Rn] 5f¹⁴ 6d¹⁰ 7s²'],
  [113,'Nh','Nihonium',286,7,13,'pt',null,null,null,'[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p¹'],
  [114,'Fl','Flerovium',289,7,14,'pt',null,null,null,'[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p²'],
  [115,'Mc','Moscovium',290,7,15,'pt',null,null,null,'[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p³'],
  [116,'Lv','Livermorium',293,7,16,'pt',null,null,null,'[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁴'],
  [117,'Ts','Tennessine',294,7,17,'ha',null,null,null,'[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁵'],
  [118,'Og','Oganesson',294,7,18,'ng',null,null,null,'[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁶'],
];

export const PERIODIC_ELEMENTS: PeriodicElement[] = RAW.map(
  ([z, symbol, name, mass, period, group, cat, en, radiusPm, ie1Kj, config, exception]) => ({
    z,
    symbol,
    name,
    mass,
    period,
    group,
    category: CAT_MAP[cat],
    en,
    radiusPm,
    ie1Kj,
    config,
    exception,
  }),
);
