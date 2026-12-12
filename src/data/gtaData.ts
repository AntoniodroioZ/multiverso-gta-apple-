export type UniverseId = '2D' | '3D' | 'HD';
export type SectionTheme = 'dark' | 'light';

export interface SectionMeta {
  id: string;
  shortTitle: string;
  title: string;
  theme: SectionTheme;
}

export const SECTIONS: SectionMeta[] = [
  { id: 'hero', shortTitle: 'Inicio', title: 'El Multiverso de GTA', theme: 'dark' },
  { id: 'universos', shortTitle: '3 Universos', title: 'Los 3 Universos y Mapas', theme: 'dark' },
  { id: 'numeracion', shortTitle: 'Numeración', title: 'Presente vs. Pasado', theme: 'light' },
  { id: 'cronologia', shortTitle: 'Cronología', title: 'Línea de Tiempo Dual', theme: 'dark' },
  { id: 'personajes', shortTitle: 'Personajes', title: 'La Regla de los Puentes', theme: 'dark' },
  { id: 'marcas', shortTitle: 'Marcas', title: '10 Marcas Omnipresentes', theme: 'light' },
  { id: 'otras-ips', shortTitle: 'Otras IPs', title: 'Manhunt, Bully y Epsilon', theme: 'dark' },
  { id: 'cierre', shortTitle: 'Cierre', title: 'Conclusiones y Fuentes', theme: 'light' },
];

export const UNIVERSE_TOKENS: Record<
  UniverseId,
  {
    label: string;
    shortLabel: string;
    darkText: string;
    darkBg: string;
    darkBorder: string;
    darkHex: string;
    lightText: string;
    lightBg: string;
    lightBorder: string;
    lightHex: string;
    glow: string;
  }
> = {
  '2D': {
    label: 'Universo 2D',
    shortLabel: '2D',
    darkText: 'text-[#F5A623]',
    darkBg: 'bg-[#F5A623]/15',
    darkBorder: 'border-[#F5A623]/30',
    darkHex: '#F5A623',
    lightText: 'text-[#A35E00]',
    lightBg: 'bg-[#A35E00]/10',
    lightBorder: 'border-[#A35E00]/25',
    lightHex: '#A35E00',
    glow: 'radial-gradient(circle at 50% 45%, rgba(245, 166, 35, 0.22), transparent 65%)',
  },
  '3D': {
    label: 'Universo 3D',
    shortLabel: '3D',
    darkText: 'text-[#FF375F]',
    darkBg: 'bg-[#FF375F]/15',
    darkBorder: 'border-[#FF375F]/30',
    darkHex: '#FF375F',
    lightText: 'text-[#C41E3A]',
    lightBg: 'bg-[#C41E3A]/10',
    lightBorder: 'border-[#C41E3A]/25',
    lightHex: '#C41E3A',
    glow: 'radial-gradient(circle at 50% 45%, rgba(255, 55, 95, 0.22), transparent 65%)',
  },
  HD: {
    label: 'Universo HD',
    shortLabel: 'HD',
    darkText: 'text-[#2997FF]',
    darkBg: 'bg-[#2997FF]/15',
    darkBorder: 'border-[#2997FF]/30',
    darkHex: '#2997FF',
    lightText: 'text-[#0066CC]',
    lightBg: 'bg-[#0066CC]/10',
    lightBorder: 'border-[#0066CC]/25',
    lightHex: '#0066CC',
    glow: 'radial-gradient(circle at 50% 45%, rgba(41, 151, 255, 0.24), transparent 65%)',
  },
};

export interface UniverseInfo {
  id: UniverseId;
  name: string;
  years: string;
  tagline: string;
  studio: string;
  cover: string;
  coverAlt: string;
  statValue: string;
  statLabel: string;
  summary: string;
  narrativeFocus: string;
  houserNote: string;
  games: string[];
  hallmarks: string[];
}

export const UNIVERSES: UniverseInfo[] = [
  {
    id: '2D',
    name: 'Universo 2D',
    years: '1997 – 1999',
    tagline: 'Enfoque arcade cenital y humor irreverente.',
    studio: 'DMA Design (hoy Rockstar North)',
    cover: './assets/cover-gta1.png',
    coverAlt: 'Portada oficial de Grand Theft Auto (1997)',
    statValue: '4',
    statLabel: 'Entregas · 1997–1999',
    summary:
      'La génesis de la franquicia. Acción vista desde arriba centrada en puntuación, caos urbano y misiones estructuradas por llamadas telefónicas sin una trama cinematográfica continua.',
    narrativeFocus:
      'Las ciudades funcionan como tableros arcade estilizados. Aunque ya aparecen Liberty City, Vice City y San Andreas, su escala y tono son caricaturescos y no comparten continuidad con la era 3D.',
    houserNote:
      'Rockstar North confirmó oficialmente que el salto de 2D a 3D constituyó un reinicio completo de continuidad para aprovechar el lenguaje cinematográfico.',
    games: [
      'Grand Theft Auto (1997)',
      'GTA: London 1969 (1999)',
      'GTA: London 1961 (1999)',
      'Grand Theft Auto 2 (1999)',
    ],
    hallmarks: [
      'Perspectiva cenital clásica y físicas arcade',
      'Primera y única visita oficial a una ciudad real: Londres',
      'GTA 2 experimenta con estética retrofuturista ("Anywhere City")',
    ],
  },
  {
    id: '3D',
    name: 'Universo 3D',
    years: '2001 – 2006',
    tagline: 'Sátira cinematográfica estilizada (era PS2 / PSP).',
    studio: 'Rockstar North & Rockstar Leeds',
    cover: './assets/cover-gta-sa.png',
    coverAlt: 'Portada oficial de Grand Theft Auto: San Andreas',
    statValue: '6',
    statLabel: 'Entregas · 1984–2001',
    summary:
      'La explosión cultural de la saga. Un arco narrativo fuertemente interconectado donde precuelas, secuelas y spin-offs portátiles entrelazan personajes, mafias y eventos entre 1984 y 2001.',
    narrativeFocus:
      'Tono colorido, caricaturesco y cinéfilo inspirado en Scorsese, Scarface y el cine urbano de los 90. Personajes como Ken Rosenberg, Salvatore Leone o Catalina cruzan libremente entre entregas.',
    houserNote:
      'Según Dan Houser, al pasar a consolas HD la densidad realista de las nuevas ciudades hacía incompatible el tono exagerado y las proporciones estilizadas de la era PS2.',
    games: [
      'Grand Theft Auto III (2001)',
      'GTA: Vice City (2002)',
      'GTA: San Andreas (2004)',
      'GTA Advance (2004)',
      'GTA: Liberty City Stories (2005)',
      'GTA: Vice City Stories (2006)',
    ],
    hallmarks: [
      'Continuidad cerrada de 1984 a 2001 con múltiples cameos cruzados',
      'Proporciones estilizadas y sátira pop de alto contraste',
      'Construye el panteón de marcas y emisoras icónicas de Rockstar',
    ],
  },
  {
    id: 'HD',
    name: 'Universo HD',
    years: '2008 – 2026',
    tagline: 'Hiperrealismo satírico moderno con motor RAGE.',
    studio: 'Rockstar North & Rockstar Studios',
    cover: './assets/cover-gta6.png',
    coverAlt: 'Arte oficial de Grand Theft Auto VI',
    statValue: '7',
    statLabel: 'Entregas · Rumbo a GTA VI',
    summary:
      'Inaugurado con GTA IV y el motor RAGE. Abandona la caricatura de PS2 para construir metrópolis hiperdetalladas con crítica social contemporánea, smartphones, redes sociales y memoria histórica propia.',
    narrativeFocus:
      'Cada ciudad se reimagina desde cero con historia colonial, distritos reconocibles y escala creíble. Con GTA Online (en evolución continua) y GTA VI (19 de noviembre de 2026), es el universo más extenso y longevo.',
    houserNote:
      'Rockstar estableció una separación estricta: los protagonistas de 3D (como CJ o Tommy Vercetti) pertenecen a su propio plano mítico y no existen físicamente en la continuidad HD.',
    games: [
      'Grand Theft Auto IV (2008)',
      'GTA IV: The Lost and Damned (2009)',
      'GTA: Chinatown Wars (2009)',
      'GTA IV: The Ballad of Gay Tony (2009)',
      'Grand Theft Auto V (2013)',
      'Grand Theft Auto Online (2013–presente)',
      'Grand Theft Auto VI (19 nov 2026)',
    ],
    hallmarks: [
      'Motor RAGE con físicas realistas y narrativa coral moderna',
      'Reescritura geográfica e histórica profunda de cada ciudad',
      'Expansión viva con GTA Online y salto generacional en Leonida (GTA VI)',
    ],
  },
];

export interface CityComparison {
  id: 'liberty' | 'san-andreas' | 'vice-city';
  name: string;
  inspiration: string;
  image?: string;
  headline: string;
  eras: {
    universe: UniverseId;
    period: string;
    description: string;
  }[];
  keyRewrite: string;
}

export const CITY_COMPARISONS: CityComparison[] = [
  {
    id: 'liberty',
    name: 'Liberty City',
    inspiration: 'Nueva York y Nueva Jersey',
    image: './assets/liberty-city-eras.png',
    headline: 'De tres islas estilizadas a una metrópoli con historia colonial propia.',
    eras: [
      {
        universe: '2D',
        period: 'GTA (1997)',
        description:
          'Aglomeración cenital inspirada en Nueva York y Nueva Jersey con distritos planos pensados para persecuciones rápidas.',
      },
      {
        universe: '3D',
        period: 'GTA III / Advance / LCS',
        description:
          'Tres islas compactas (Portland, Staunton Island y Shoreside Vale) conectadas por el puente Callahan y túneles, con estética gris e industrial.',
      },
      {
        universe: 'HD',
        period: 'GTA IV / EFLC / Chinatown Wars',
        description:
          'Cuatro distritos (Broker, Dukes, Bohan, Algonquin) más el estado vecino de Alderney. Fundada en el siglo XVII por colonos neerlandeses como "New Rotterdam".',
      },
    ],
    keyRewrite:
      'En el Universo 3D Liberty City celebraba su bicentenario en 1998 (fundada en 1798); en el Universo HD fue fundada en 1625 como New Rotterdam, haciendo imposible que ambas compartan línea histórica.',
  },
  {
    id: 'san-andreas',
    name: 'San Andreas',
    inspiration: 'California y Nevada',
    headline: 'De un estado tri-urbano compacto al hiperdetalle del sur de California.',
    eras: [
      {
        universe: '2D',
        period: 'GTA (1997)',
        description:
          'Era una sola ciudad basada exclusivamente en San Francisco, con colinas empinadas y tranvías en vista cenital.',
      },
      {
        universe: '3D',
        period: 'GTA: San Andreas (2004)',
        description:
          'Un estado entero con tres grandes metrópolis conectadas: Los Santos (L.A.), San Fierro (San Francisco) y Las Venturas (Las Vegas), separadas por bosques y desierto.',
      },
      {
        universe: 'HD',
        period: 'GTA V / GTA Online (2013–presente)',
        description:
          'Se reimagina como el Sur de San Andreas: una isla gigantesca centrada en Los Santos y Blaine County (Monte Chiliad, Alamo Sea y Sandy Shores).',
      },
    ],
    keyRewrite:
      'Grove Street existe en ambas eras, pero cambia de geografía y pasado: en HD los Families ya no dominan el callejón icónico, que ahora está bajo control de los Ballas.',
  },
  {
    id: 'vice-city',
    name: 'Vice City / Leonida',
    inspiration: 'Miami y el estado de Florida',
    headline: 'De postal ochentera neón al estado contemporáneo de Leonida.',
    eras: [
      {
        universe: '2D',
        period: 'GTA (1997)',
        description:
          'Versión cenital costera con canales y playas inspiradas en el Miami de finales de los 90.',
      },
      {
        universe: '3D',
        period: 'Vice City (1986) / VCS (1984)',
        description:
          'Dos islas principales (Vice City Beach y Mainland) bañadas en estética ochentera, pastel y neón, capturando la cultura pop de 1984–1986.',
      },
      {
        universe: 'HD',
        period: 'GTA VI (19 nov 2026)',
        description:
          'Vice City renace como joya contemporánea dentro del estado de Leonida: playas saturadas de redes sociales, cayos (Leonida Keys), pantanos (Grassrivers) y cultura viral del siglo XXI.',
      },
    ],
    keyRewrite:
      'Mientras la Vice City 3D vivía congelada en la nostalgia de los años 80, la Vice City HD se expande hacia todo el estado de Leonida para retratar la Florida hiperconectada de 2026.',
  },
];

export interface NumberingGame {
  title: string;
  releaseYear: string;
  settingYear: string;
  universe: UniverseId;
  deltaLabel: string;
  note: string;
}

export const NUMBERED_GAMES: NumberingGame[] = [
  {
    title: 'Grand Theft Auto',
    releaseYear: '1997',
    settingYear: '1997',
    universe: '2D',
    deltaLabel: '0 años',
    note: 'Inaugura la regla: lanzamiento en noviembre de 1997 y ambientación contemporánea en 1997.',
  },
  {
    title: 'Grand Theft Auto III',
    releaseYear: '2001',
    settingYear: '2001',
    universe: '3D',
    deltaLabel: '0 años',
    note: 'Retrata el otoño de 2001 en Liberty City, coincidiendo exactamente con su estreno en PS2.',
  },
  {
    title: 'Grand Theft Auto IV',
    releaseYear: '2008',
    settingYear: '2008',
    universe: 'HD',
    deltaLabel: '0 años',
    note: 'Tras su retraso de octubre 2007 al 29 de abril de 2008, su ambientación también se ajustó a 2008.',
  },
  {
    title: 'Grand Theft Auto V',
    releaseYear: '2013',
    settingYear: '2013',
    universe: 'HD',
    deltaLabel: '0 años*',
    note: 'Salvo el prólogo en Ludendorff (North Yankton, 2004), toda la campaña refleja el Los Ángeles satírico de 2013.',
  },
  {
    title: 'Grand Theft Auto VI',
    releaseYear: '2026',
    settingYear: '2026',
    universe: 'HD',
    deltaLabel: '0 años',
    note: 'Confirmado para el 19 de noviembre de 2026 en PS5 y Xbox Series X/S; ambientado en la Leonida de 2026.',
  },
];

export const SUBTITLED_GAMES: NumberingGame[] = [
  {
    title: 'GTA: London 1969 & 1961',
    releaseYear: '1999',
    settingYear: '1969 / 1961',
    universe: '2D',
    deltaLabel: '−30 / −38 años',
    note: 'Expansiones históricas ambientadas en el Londres de los años 60, tres décadas antes de su lanzamiento.',
  },
  {
    title: 'GTA: Vice City',
    releaseYear: '2002',
    settingYear: '1986',
    universe: '3D',
    deltaLabel: '−16 años',
    note: 'Viaja 16 años al pasado para retratar el apogeo del neón, el synth-pop y el imperio de Tommy Vercetti.',
  },
  {
    title: 'GTA: San Andreas',
    releaseYear: '2004',
    settingYear: '1992',
    universe: '3D',
    deltaLabel: '−12 años',
    note: 'Ambientado 12 años atrás en la California de 1992, marcada por el hip-hop de la costa oeste.',
  },
  {
    title: 'GTA Advance',
    releaseYear: '2004',
    settingYear: '2000',
    universe: '3D',
    deltaLabel: '−4 años',
    note: 'Spin-off portátil para Game Boy Advance que sirve como precuela directa un año antes de GTA III.',
  },
  {
    title: 'GTA: Liberty City Stories',
    releaseYear: '2005',
    settingYear: '1998',
    universe: '3D',
    deltaLabel: '−7 años',
    note: 'Precuela de GTA III protagonizada por Toni Cipriani tres años antes de la llegada de Claude.',
  },
  {
    title: 'GTA: Vice City Stories',
    releaseYear: '2006',
    settingYear: '1984',
    universe: '3D',
    deltaLabel: '−22 años',
    note: 'Precuela de Vice City centrada en Victor Vance dos años antes de la trama de 1986.',
  },
];

export interface NuanceItem {
  id: string;
  tag: string;
  title: string;
  games: string;
  explanation: string;
  detail: string;
}

export const NUMBERING_NUANCES: NuanceItem[] = [
  {
    id: 'eflc',
    tag: 'Expansiones paralelas',
    title: 'TLAD y TBoGT (2009 → 2008)',
    games: 'The Lost and Damned & The Ballad of Gay Tony',
    explanation:
      'Aunque se lanzaron en febrero y octubre de 2009, no son juegos del pasado lejano, sino episodios paralelos de GTA IV.',
    detail:
      'Sus historias ocurren simultáneamente a la trama de Niko Bellic en 2008, cruzándose en misiones clave como el trato de los diamantes en el museo Libertonian.',
  },
  {
    id: 'gta2',
    tag: 'Ambigüedad retrofuturista',
    title: 'GTA 2: entre 1999 y 2013*',
    games: 'Grand Theft Auto 2 (Universo 2D)',
    explanation:
      'Es la gran excepción entre los títulos numerados: apuesta por un "futuro cercano indefinido" en la ficticia Anywhere City.',
    detail:
      'Su campaña web promocional incluía menciones al efecto Y2K (1999), mientras que archivos internos del juego y registros policiales datan eventos en 2013.',
  },
  {
    id: 'ctw-online',
    tag: 'Portátil y servicio vivo',
    title: 'Chinatown Wars (2009) y GTA Online',
    games: 'Chinatown Wars & GTA Online (Universo HD)',
    explanation:
      'Chinatown Wars se ambienta en su propio año de estreno (2009) como spin-off portátil de nueva generación en Liberty City.',
    detail:
      'Por su parte, GTA Online comenzó en 2013 unos meses antes de GTA V, pero desde Gunrunning (2017) pasó a avanzar en tiempo real acompañando el año calendario actual.',
  },
];

export interface TimelineGame {
  id: string;
  title: string;
  shortTitle: string;
  universe: UniverseId;
  releaseOrder: number;
  settingOrder: number;
  releaseDate: string;
  releaseYearLabel: string;
  settingYear: string;
  settingSortLabel: string;
  cover: string;
  city: string;
  protagonists: string;
  platforms: string;
  continuityFact: string;
  isPrologueNote?: boolean;
  showInRelease?: boolean;
  showInSetting?: boolean;
}

export const GTA_TIMELINE_GAMES: TimelineGame[] = [
  {
    id: 'gta1',
    title: 'Grand Theft Auto',
    shortTitle: 'GTA (1997)',
    universe: '2D',
    releaseOrder: 1,
    settingOrder: 6,
    releaseDate: 'Noviembre 1997',
    releaseYearLabel: 'Nov 1997',
    settingYear: '1997',
    settingSortLabel: '1997',
    cover: './assets/cover-gta1.png',
    city: 'Liberty City, San Andreas y Vice City (2D)',
    protagonists: 'Protagonista elegible (8 avatares)',
    platforms: 'MS-DOS, Windows, PlayStation',
    continuityFact:
      'Establece los nombres de las tres ciudades icónicas de la saga, pero bajo el canon cerrado del Universo 2D.',
    showInRelease: true,
    showInSetting: true,
  },
  {
    id: 'london1969',
    title: 'GTA: London 1969 & 1961',
    shortTitle: 'London 1969 / 1961',
    universe: '2D',
    releaseOrder: 2,
    settingOrder: 2,
    releaseDate: 'Abril / Junio 1999',
    releaseYearLabel: 'Abr / Jun 1999',
    settingYear: '1969',
    settingSortLabel: '1969',
    cover: './assets/cover-gta-london.png',
    city: 'Londres (Reino Unido)',
    protagonists: 'Protagonista anónimo (banda de los hermanos Crisp)',
    platforms: 'PC y PlayStation (1969); PC gratuito (1961)',
    continuityFact:
      'London 1961 es cronológicamente el punto más antiguo de toda la franquicia GTA; junto a 1969 son los únicos títulos ambientados en una ciudad real.',
    showInRelease: true,
    showInSetting: true,
  },
  {
    id: 'london1961',
    title: 'GTA: London 1961',
    shortTitle: 'London 1961',
    universe: '2D',
    releaseOrder: 2.5,
    settingOrder: 1,
    releaseDate: 'Junio 1999',
    releaseYearLabel: 'Jun 1999',
    settingYear: '1961',
    settingSortLabel: '1961',
    cover: './assets/cover-gta-london.png',
    city: 'Londres (Reino Unido)',
    protagonists: 'Protagonista anónimo',
    platforms: 'PC (expansión gratuita)',
    continuityFact:
      'Precuela directa de London 1969 y el título situado más atrás en la cronología narrativa de toda la saga GTA.',
    showInRelease: false,
    showInSetting: true,
  },
  {
    id: 'gta2',
    title: 'Grand Theft Auto 2',
    shortTitle: 'GTA 2',
    universe: '2D',
    releaseOrder: 3,
    settingOrder: 8,
    releaseDate: 'Octubre 1999',
    releaseYearLabel: 'Oct 1999',
    settingYear: '1999 / 2013*',
    settingSortLabel: '1999/2013*',
    cover: './assets/cover-gta2.png',
    city: 'Anywhere City',
    protagonists: 'Claude Speed',
    platforms: 'PC, PlayStation, Dreamcast, GBC',
    continuityFact:
      'Presenta a Claude Speed, homónimo del protagonista mudo de GTA III pero canónicamente una persona distinta por pertenecer al Universo 2D.',
    showInRelease: true,
    showInSetting: true,
  },
  {
    id: 'gta3',
    title: 'Grand Theft Auto III',
    shortTitle: 'GTA III',
    universe: '3D',
    releaseOrder: 4,
    settingOrder: 10,
    releaseDate: 'Octubre 2001',
    releaseYearLabel: 'Oct 2001',
    settingYear: '2001',
    settingSortLabel: '2001',
    cover: './assets/cover-gta3.png',
    city: 'Liberty City (3D)',
    protagonists: 'Claude',
    platforms: 'PS2, PC, Xbox',
    continuityFact:
      'Inaugura el Universo 3D y cierra cronológicamente su línea temporal en 2001. Su radio menciona Carcer City dos años antes del estreno de Manhunt.',
    showInRelease: true,
    showInSetting: true,
  },
  {
    id: 'vc',
    title: 'GTA: Vice City',
    shortTitle: 'Vice City',
    universe: '3D',
    releaseOrder: 5,
    settingOrder: 4,
    releaseDate: 'Octubre 2002',
    releaseYearLabel: 'Oct 2002',
    settingYear: '1986',
    settingSortLabel: '1986',
    cover: './assets/cover-gta-vc.png',
    city: 'Vice City (3D)',
    protagonists: 'Tommy Vercetti',
    platforms: 'PS2, PC, Xbox',
    continuityFact:
      'Introduce a la banda Love Fist; su bajista Willy nunca aparece físicamente en escena aquí, lo que permitió que cruzara al Universo HD en GTA V.',
    showInRelease: true,
    showInSetting: true,
  },
  {
    id: 'sa',
    title: 'GTA: San Andreas',
    shortTitle: 'San Andreas',
    universe: '3D',
    releaseOrder: 6,
    settingOrder: 5,
    releaseDate: '26 de octubre de 2004',
    releaseYearLabel: 'Oct 2004',
    settingYear: '1992',
    settingSortLabel: '1992',
    cover: './assets/cover-gta-sa.png',
    city: 'Estado de San Andreas (Los Santos, San Fierro, Las Venturas)',
    protagonists: 'Carl "CJ" Johnson',
    platforms: 'PS2, PC, Xbox',
    continuityFact:
      'Conecta directamente con GTA III (aparición de Claude y Catalina) y Vice City (Ken Rosenberg), y siembra las primeras pistas del Programa Epsilon y Carcer City.',
    showInRelease: true,
    showInSetting: true,
  },
  {
    id: 'advance',
    title: 'GTA Advance',
    shortTitle: 'GTA Advance',
    universe: '3D',
    releaseOrder: 7,
    settingOrder: 9,
    releaseDate: '26 de octubre de 2004',
    releaseYearLabel: 'Oct 2004',
    settingYear: '2000',
    settingSortLabel: '2000',
    cover: './assets/cover-gta-advance.png',
    city: 'Liberty City (3D)',
    protagonists: 'Mike',
    platforms: 'Game Boy Advance',
    continuityFact:
      'Aunque usa vista cenital por limitaciones de GBA, pertenece canónicamente al Universo 3D como precuela directa de GTA III (aparece 8-Ball y Asuka Kasen).',
    showInRelease: true,
    showInSetting: true,
  },
  {
    id: 'lcs',
    title: 'GTA: Liberty City Stories',
    shortTitle: 'Liberty City Stories',
    universe: '3D',
    releaseOrder: 8,
    settingOrder: 7,
    releaseDate: 'Octubre 2005',
    releaseYearLabel: 'Oct 2005',
    settingYear: '1998',
    settingSortLabel: '1998',
    cover: './assets/cover-gta-lcs.png',
    city: 'Liberty City (3D)',
    protagonists: 'Toni Cipriani',
    platforms: 'PSP, PS2',
    continuityFact:
      'Explica cómo la familia Leone consolida su poder en Portland y narra la demolición de Fort Staunton antes de los hechos de GTA III.',
    showInRelease: true,
    showInSetting: true,
  },
  {
    id: 'vcs',
    title: 'GTA: Vice City Stories',
    shortTitle: 'Vice City Stories',
    universe: '3D',
    releaseOrder: 9,
    settingOrder: 3,
    releaseDate: 'Octubre 2006',
    releaseYearLabel: 'Oct 2006',
    settingYear: '1984',
    settingSortLabel: '1984',
    cover: './assets/cover-gta-vcs.png',
    city: 'Vice City (3D)',
    protagonists: 'Victor Vance',
    platforms: 'PSP, PS2',
    continuityFact:
      'Es el inicio cronológico del Universo 3D (1984) y muestra el ascenso de los hermanos Vance antes del trato fallido que abre GTA: Vice City.',
    showInRelease: true,
    showInSetting: true,
  },
  {
    id: 'gtav-prologue',
    title: 'Prólogo de GTA V (North Yankton)',
    shortTitle: 'Prólogo GTA V',
    universe: 'HD',
    releaseOrder: 13.5,
    settingOrder: 11,
    releaseDate: 'Septiembre 2013',
    releaseYearLabel: 'Sep 2013',
    settingYear: '2004',
    settingSortLabel: '2004',
    cover: './assets/cover-gta5.png',
    city: 'Ludendorff, North Yankton',
    protagonists: 'Michael Townley, Trevor Philips, Brad Snider',
    platforms: 'PS3, Xbox 360, PS4, Xbox One, PC, PS5, Xbox Series X/S',
    continuityFact:
      'Es el evento jugable más antiguo del Universo HD (invierno de 2004): el robo fallido que dispara la desaparición de Michael y el conflicto central de GTA V.',
    isPrologueNote: true,
    showInRelease: false,
    showInSetting: true,
  },
  {
    id: 'gta4',
    title: 'Grand Theft Auto IV',
    shortTitle: 'GTA IV',
    universe: 'HD',
    releaseOrder: 10,
    settingOrder: 12,
    releaseDate: '29 de abril de 2008',
    releaseYearLabel: 'Abr 2008',
    settingYear: '2008',
    settingSortLabel: '2008',
    cover: './assets/cover-gta4.png',
    city: 'Liberty City y Alderney (HD)',
    protagonists: 'Niko Bellic',
    platforms: 'PS3, Xbox 360, PC',
    continuityFact:
      'Inaugura oficialmente el Universo HD con el motor RAGE. Su historia se entrelaza en 2008 con The Lost and Damned y The Ballad of Gay Tony.',
    showInRelease: true,
    showInSetting: true,
  },
  {
    id: 'eflc',
    title: 'GTA IV: Episodes from Liberty City (TLAD & TBoGT)',
    shortTitle: 'TLAD & TBoGT',
    universe: 'HD',
    releaseOrder: 11,
    settingOrder: 12.5,
    releaseDate: 'Feb / Oct 2009',
    releaseYearLabel: '2009',
    settingYear: '2008 (paralelo)',
    settingSortLabel: '2008*',
    cover: './assets/cover-gta-eflc.png',
    city: 'Liberty City y Alderney (HD)',
    protagonists: 'Johnny Klebitz (TLAD) y Luis López (TBoGT)',
    platforms: 'Xbox 360, PS3, PC',
    continuityFact:
      'Lanzadas en 2009 pero ambientadas en paralelo a GTA IV (2008). Johnny Klebitz y Tony Prince reaparecen años después en GTA V y GTA Online.',
    showInRelease: true,
    showInSetting: true,
  },
  {
    id: 'ctw',
    title: 'GTA: Chinatown Wars',
    shortTitle: 'Chinatown Wars',
    universe: 'HD',
    releaseOrder: 12,
    settingOrder: 13,
    releaseDate: 'Marzo 2009',
    releaseYearLabel: 'Mar 2009',
    settingYear: '2009',
    settingSortLabel: '2009',
    cover: './assets/cover-gta-ctw.png',
    city: 'Liberty City (HD, sin Alderney)',
    protagonists: 'Huang Lee',
    platforms: 'Nintendo DS, PSP, iOS, Android',
    continuityFact:
      'A pesar de su cámara isométrica, pertenece plenamente al Universo HD (usa el mapa y la base policial de GTA IV).',
    showInRelease: true,
    showInSetting: true,
  },
  {
    id: 'gta5',
    title: 'Grand Theft Auto V',
    shortTitle: 'GTA V',
    universe: 'HD',
    releaseOrder: 13,
    settingOrder: 14,
    releaseDate: 'Septiembre 2013',
    releaseYearLabel: 'Sep 2013',
    settingYear: '2013',
    settingSortLabel: '2013',
    cover: './assets/cover-gta5.png',
    city: 'Los Santos y Blaine County (HD)',
    protagonists: 'Michael De Santa, Franklin Clinton, Trevor Philips',
    platforms: 'PS3/360 → PS4/One/PC → PS5/Series X|S',
    continuityFact:
      'Conecta con GTA IV mediante Packie McReary, Johnny Klebitz, Karen Daniels y menciones directas a Niko Bellic; además debuta físicamente a Lazlow, Cris Formage y Willy.',
    showInRelease: true,
    showInSetting: true,
  },
  {
    id: 'gta-online',
    title: 'Grand Theft Auto Online',
    shortTitle: 'GTA Online',
    universe: 'HD',
    releaseOrder: 14,
    settingOrder: 15,
    releaseDate: 'Octubre 2013 (en vivo)',
    releaseYearLabel: '2013–hoy',
    settingYear: '2013 – presente',
    settingSortLabel: '2013–hoy',
    cover: './assets/cover-gta-online.png',
    city: 'Los Santos, Blaine County y Cayo Perico',
    protagonists: 'Protagonista personalizado',
    platforms: 'PS3/360 (cerrado) · PS4/One/PC/PS5/Series X|S',
    continuityFact:
      'Arranca unos meses antes de GTA V en 2013, pero desde Gunrunning (2017) avanza en tiempo real. Confirma el final "Opción C" de GTA V como canónico.',
    showInRelease: true,
    showInSetting: true,
  },
  {
    id: 'gta6',
    title: 'Grand Theft Auto VI',
    shortTitle: 'GTA VI',
    universe: 'HD',
    releaseOrder: 15,
    settingOrder: 16,
    releaseDate: '19 de noviembre de 2026',
    releaseYearLabel: '19 Nov 2026',
    settingYear: '2026',
    settingSortLabel: '2026',
    cover: './assets/cover-gta6.png',
    city: 'Estado de Leonida y Vice City moderna',
    protagonists: 'Jason Duval y Lucia Caminos',
    platforms: 'PlayStation 5 y Xbox Series X/S',
    continuityFact:
      'Lanzamiento oficial el 19 de noviembre de 2026. Lleva por primera vez a Vice City y al estado de Leonida al Universo HD contemporáneo.',
    showInRelease: true,
    showInSetting: true,
  },
];

export interface CharacterCardData {
  id: string;
  name: string;
  badge: string;
  image: string;
  status: 'separado' | 'exclusivo' | 'puente';
  shortCaption: string;
  ruleExplanation: string;
  appearances: string;
}

export const CHARACTER_BOARD: CharacterCardData[] = [
  {
    id: 'claude',
    name: 'Claude',
    badge: '2D vs. 3D',
    image: './assets/char-claude.png',
    status: 'separado',
    shortCaption: 'Claude Speed (2D) ≠ Claude (3D)',
    ruleExplanation:
      'Comparten nombre, silencio y estética de protagonista anónimo, pero Rockstar los trata como dos personas distintas separadas por la frontera entre el Universo 2D (GTA 2) y el Universo 3D (GTA III y San Andreas).',
    appearances: 'GTA 2 (2D) · GTA III y San Andreas (3D)',
  },
  {
    id: 'cj',
    name: 'Carl Johnson (CJ)',
    badge: 'Solo 3D',
    image: './assets/char-cj.png',
    status: 'exclusivo',
    shortCaption: 'Ícono exclusivo del Universo 3D',
    ruleExplanation:
      'Al ser el protagonista visible de San Andreas (2004), queda sujeto a la regla no escrita: no existe canónicamente en el Universo HD. Los tres ciclistas verdes en Grove Street en GTA V son solo un guiño visual.',
    appearances: 'GTA: San Andreas (3D)',
  },
  {
    id: 'lazlow',
    name: 'Lazlow Jones',
    badge: 'Puente 3D → HD',
    image: './assets/char-lazlow.png',
    status: 'puente',
    shortCaption: 'Voz en 3D y GTA IV → cuerpo en GTA V',
    ruleExplanation:
      'El ejemplo maestro del "truco" de Rockstar: en toda la era 3D (GTA III, VC, SA, LCS, VCS) y en GTA IV solo existió como voz de radio. Al no haber aparecido físicamente en 3D, pudo debutar en persona en GTA V y GTA Online.',
    appearances: 'Radio en 3D y GTA IV · Físico en GTA V y Online',
  },
  {
    id: 'cris',
    name: 'Cris Formage',
    badge: 'Puente 3D → HD',
    image: './assets/char-cris-formage.png',
    status: 'puente',
    shortCaption: 'Voz de Epsilon en SA → debut físico en HD',
    ruleExplanation:
      'Líder del Programa Epsilon. En San Andreas (3D) solo se escuchaba su voz en la radio WCTR; esa ausencia física le permitió aparecer en carne y hueso en GTA V y flotando en GTA Online.',
    appearances: 'Radio en San Andreas (3D) · Físico en GTA V y Online',
  },
  {
    id: 'willy',
    name: 'Willy (Love Fist)',
    badge: 'Puente 3D → HD',
    image: './assets/char-willy.png',
    status: 'puente',
    shortCaption: 'El único Love Fist oculto en Vice City',
    ruleExplanation:
      'En Vice City (3D) conocimos físicamente a Jezz, Dick y Percy, pero Willy fue el único integrante de Love Fist que nunca apareció en persona. Por eso fue el elegido para aparecer físicamente en GTA V.',
    appearances: 'Mencionado en Vice City (3D) · Físico en GTA V (HD)',
  },
];

export interface SharedGroup {
  name: string;
  eraTag: string;
  description: string;
}

export const SHARED_GANGS: SharedGroup[] = [
  {
    name: 'Grove Street Families → The Families',
    eraTag: '3D → HD',
    description:
      'Identificados por el color verde en Los Santos. En 3D dominan Grove Street bajo los hermanos Johnson; en HD se dividen en facciones y han perdido el callejón original.',
  },
  {
    name: 'Ballas',
    eraTag: '3D → HD',
    description:
      'Rivales históricos vestidos de púrpura. En GTA V han tomado el control de Grove Street, subrayando el cambio de continuidad respecto al final triunfal de San Andreas.',
  },
  {
    name: 'Los Santos Vagos',
    eraTag: '3D → HD',
    description:
      'Banda callejera del este y sur de Los Santos vestida de amarillo, presente tanto en el San Andreas de 1992 como en el Los Santos HD de 2013 en adelante.',
  },
  {
    name: 'Tríadas y Mafias de Liberty City',
    eraTag: '2D · 3D · HD',
    description:
      'Las Tríadas y las familias mafiosas italoamericanas reaparecen reinventadas en cada universo, conservando jerarquías pero cambiando liderazgos y clanes.',
  },
];

export const SHARED_CELEBRITIES: SharedGroup[] = [
  {
    name: 'Madd Dogg',
    eraTag: 'Walk of Fame HD',
    description:
      'Rapero clave en San Andreas (3D). En GTA V (HD) existe como celebridad musical con discos de oro en casa de Franklin y estrella en Vinewood, sin su trama con CJ.',
  },
  {
    name: 'OG Loc (Jeffrey Cross)',
    eraTag: 'Álbum y estrella HD',
    description:
      'Su álbum aparece en la habitación de Franklin y cuenta con estrella en el Paseo de la Fama de Vinewood: prueba de una contraparte pop en el Universo HD.',
  },
  {
    name: 'Fernando Martínez',
    eraTag: 'Voz de radio 3D → HD',
    description:
      'Locutor romántico de Emotion 98.3 (Vice City); al ser solo voz de radio en 3D, cruza sin conflicto a GTA IV y GTA V.',
  },
  {
    name: 'Jack Howitzer & Candy Suxxx',
    eraTag: 'Cultura pop mediática',
    description:
      'Figuras del cine y la sátira televisiva en 3D que sobreviven en HD como programas de TV, carteles y estrellas de Vinewood.',
  },
  {
    name: 'Donald Love',
    eraTag: 'Prensa y estrella HD',
    description:
      'Magnate inmobiliario en GTA III, Vice City y LCS; en el Universo HD figura únicamente en titulares de periódicos y en el Paseo de la Fama de Vinewood.',
  },
];

export interface BrandItem {
  id: string;
  name: string;
  category: string;
  universes: string;
  crossIp?: string;
  logo: string;
  darkBg?: boolean;
  slogan: string;
  detail: string;
}

export const BRANDS_DATA: BrandItem[] = [
  {
    id: 'sprunk',
    name: 'Sprunk',
    category: 'Refresco lima-limón',
    universes: '3D y HD',
    crossIp: 'Manhunt / Bully',
    logo: './assets/brand-sprunk.png',
    slogan: '"The Essence of Life"',
    detail:
      'El refresco más omnipresente de Rockstar: máquinas expendedoras, patrocinios de carreras y presencia cruzada en Manhunt y Bully.',
  },
  {
    id: 'ecola',
    name: 'eCola',
    category: 'Refresco de cola',
    universes: '3D y HD',
    logo: './assets/brand-ecola.png',
    slogan: '"Deliciously Infectious"',
    detail:
      'Rival eterno de Sprunk. Su logotipo y nombre satirizan los refrescos globales y protagonizó batallas comunitarias en GTA Online.',
  },
  {
    id: 'ammunation',
    name: 'Ammu-Nation',
    category: 'Cadena de armerías',
    universes: '3D y HD',
    logo: './assets/brand-ammunation.png',
    darkBg: true,
    slogan: '"Protecting Your Rights"',
    detail:
      'Presente desde GTA III hasta GTA V y Online. Su icónico logo blanco y estética patriótica son la columna vertebral del arsenal de la saga.',
  },
  {
    id: 'cluckin-bell',
    name: "Cluckin' Bell",
    category: 'Comida rápida',
    universes: '3D y HD',
    logo: './assets/brand-cluckin-bell.png',
    slogan: '"Taste the Cock!"',
    detail:
      'Famosa por el pedido legendario de Big Smoke en San Andreas y por su enorme planta procesadora en Paleto Bay (GTA V y Online).',
  },
  {
    id: 'burger-shot',
    name: 'Burger Shot',
    category: 'Hamburguesería',
    universes: '3D y HD',
    logo: './assets/brand-burger-shot.png',
    slogan: '"Kill Your Hunger"',
    detail:
      'Cadena presente en San Andreas, Liberty City (GTA IV) y Los Santos (GTA V), con su inolvidable hamburguesa "Heart Stopper".',
  },
  {
    id: 'bean-machine',
    name: 'Bean Machine',
    category: 'Cafeterías',
    universes: '3D y HD',
    crossIp: 'Bully',
    logo: './assets/brand-bean-machine.png',
    slogan: '"Coffee With Attitude"',
    detail:
      'Sátira corporativa del café de especialidad presente en anuncios de GTA y también visible en el entorno de Bully.',
  },
  {
    id: 'pisswasser',
    name: 'Pißwasser',
    category: 'Cerveza comercial',
    universes: 'Era HD',
    logo: './assets/brand-pisswasser.png',
    slogan: '"Cheap German Lager for Export Only"',
    detail:
      'Debuta en el Universo HD (GTA IV, V, Online y tráilers de GTA VI) convirtiéndose en la cerveza emblema de la sátira moderna.',
  },
  {
    id: 'zip',
    name: 'Zip',
    category: 'Moda urbana',
    universes: '3D y HD',
    crossIp: 'Manhunt',
    logo: './assets/brand-zip.png',
    slogan: '"Everyday Streetwear"',
    detail:
      'Boutique de ropa casual donde vestía CJ en San Andreas, con escaparates en GTA IV/V y bolsas y locales en Carcer City (Manhunt).',
  },
  {
    id: 'prolaps',
    name: 'ProLaps',
    category: 'Artículos deportivos',
    universes: '3D y HD',
    logo: './assets/brand-prolaps.png',
    slogan: '"Get Into Shape"',
    detail:
      'Marca deportiva clásica desde San Andreas hasta GTA Online, patrocinadora de eventos, camisetas y equipamiento urbano.',
  },
  {
    id: 'redwood',
    name: 'Redwood Cigarettes',
    category: 'Tabacalera',
    universes: '3D y HD',
    logo: './assets/brand-redwood.png',
    slogan: '"America\'s Favorite Smoke"',
    detail:
      'Gigante del tabaco que cotiza en la bolsa LCN de GTA V, patrocina circuitos de motocross y aparece en vallas publicitarias desde la era 3D.',
  },
];

export interface EvidencePin {
  id: string;
  label: string;
  game: string;
  detail: string;
}

export const MANHUNT_EVIDENCE: EvidencePin[] = [
  {
    id: 'mh-gta3',
    label: 'Radio de GTA III (2001)',
    game: '2 años antes de Manhunt',
    detail:
      'Lips 106 y las noticias de GTA III mencionan explícitamente a "Carcer City" y al jefe de policía corrupto Gary Schaffer —el mismo personaje que protagoniza los escándalos de Manhunt (2003).',
  },
  {
    id: 'mh-sa',
    label: 'San Andreas (2004)',
    game: 'Vuelos, fotos y planos',
    detail:
      'El aeropuerto ofrece vuelos a Carcer City; en comisarías aparecen fotos de James Earl Cash y los planos de la mansión de Lionel Starkweather figuran en el entorno.',
  },
  {
    id: 'mh-gtav',
    label: 'GTA V (2013) y GTA VI (2026)',
    game: 'Canon en el Universo HD',
    detail:
      'Michael De Santa cuenta que su primer gran atraco en 1988 fue en las afueras de Carcer City; la ciudad industrial sigue referenciada rumbo a GTA VI.',
  },
  {
    id: 'mh-2',
    label: 'Manhunt 2 (2007)',
    game: 'Conexión académica',
    detail:
      'Daniel Lamb, protagonista de Manhunt 2, es oficialmente graduado de la Universidad de San Fierro, cerrando el círculo bidireccional entre ambas sagas.',
  },
];

export const BULLY_EVIDENCE: EvidencePin[] = [
  {
    id: 'bully-tv',
    label: 'Academia Bullworth en GTA IV',
    game: 'Televisión dentro del juego',
    detail:
      'El programa televisivo "I\'m Rich" emitido en GTA IV muestra imágenes directas de la Academia Bullworth, situándola como institución real dentro del imaginario de GTA.',
  },
  {
    id: 'bully-brands',
    label: 'Marcas compartidas',
    game: 'Sprunk y Bean Machine',
    detail:
      'El ecosistema comercial del campus y el pueblo de Bullworth comparte bebidas y marcas clave de GTA como Sprunk y Bean Machine.',
  },
  {
    id: 'bully-others',
    label: '¿Por qué L.A. Noire y Max Payne NO?',
    game: 'Límite geográfico',
    detail:
      'A diferencia de Manhunt y Bully, tanto L.A. Noire (Los Ángeles) como Max Payne (Nueva York y São Paulo) transcurren en ciudades reales, por lo que sus cruces son solo easter eggs.',
  },
];

export const EPSILON_FOR_CLUES = [
  {
    title: 'Francis Sinclair y la marca de Kraff (RDR2, 1899)',
    detail:
      'Cabello pelirrojo, marca de nacimiento roja en el ojo derecho (descrita por Epsilon como rasgo de los descendientes de Kraff) y un mural en su cabaña con ADN, bombas atómicas, rascacielos y portales temporales.',
  },
  {
    title: 'La doctrina Epsilon de los 157 años (~1856)',
    detail:
      'En GTA V (2013), el culto Epsilon afirma que el mundo tiene exactamente 157 años, situando su origen alrededor de 1856 —justo antes de la era del Salvaje Oeste retratada en Red Dead Redemption.',
  },
  {
    title: 'El libro "Red Dead" de J. Marston',
    detail:
      'En la estantería de la casa de Franklin en Vinewood Hills (GTA V) reposa un ejemplar de "Red Dead" firmado por J. Marston, posible obra de Jack Marston.',
  },
  {
    title: 'Pistas vivas en GTA Online',
    detail:
      'En Cayo Perico aparecen retratos de ancestros alemanes de El Rubio vinculados a RDR2, la máquina de Madame Nazar decora salones recreativos y John Marston figura como opción de "padre" en el creador de personaje.',
  },
];

export const EPSILON_AGAINST_CLUES = [
  {
    title: 'Nueva York y Manhattan existen literalmente en RDR',
    detail:
      'Tanto Red Dead Redemption (2010) como RDR2 (2018) nombran explícitamente a Nueva York y Manhattan. En el Universo HD de GTA, esa misma ciudad siempre fue Liberty City (New Rotterdam).',
  },
  {
    title: 'California también existe con su nombre real',
    detail:
      'Los personajes de Red Dead hablan de viajar a California como destino real, lo cual contradice la existencia del estado de San Andreas en la geografía oficial de GTA.',
  },
  {
    title: 'Conclusión más sólida: multiverso / viaje temporal',
    detail:
      'Más que compartir un mismo mapa histórico literal, la presencia de Francis Sinclair y el culto Epsilon apunta a dimensiones paralelas conectadas por viajeros en el tiempo y guiños meta-narrativos.',
  },
];

export const CONCLUSIONS = [
  {
    title: 'Separación creativa, no solo técnica',
    text: 'Dividir Grand Theft Auto en los universos 2D, 3D y HD permitió a Rockstar North evolucionar el tono narrativo y reimaginar Liberty City, San Andreas y Vice City sin quedar atrapados por contradicciones del pasado.',
  },
  {
    title: 'Continuidad por ADN cultural',
    text: 'Aunque los protagonistas físicos no crucen entre eras, el tejido compartido de marcas (Sprunk, Ammu-Nation), bandas, emisoras de radio y voces puente como Lazlow garantiza que cada entrega se sienta inconfundiblemente GTA.',
  },
  {
    title: 'Un multiverso vivo hacia GTA VI',
    text: 'Con el estreno de Grand Theft Auto VI el 19 de noviembre de 2026 en Leonida y la evolución en tiempo real de GTA Online, el Universo HD consolida casi dos décadas de historia continua abierta al misterio de Epsilon y Carcer City.',
  },
];

export const SOURCES = [
  {
    title: 'Rockstar Games Newswire — Lanzamiento oficial de GTA VI (19 nov 2026)',
    url: 'https://www.rockstargames.com/mx/newswire/article/ak3ak31a49a221/grand-theft-auto-vi-is-now-set-to-launch-november-19-2026',
  },
  {
    title: 'Wikipedia — Grand Theft Auto VI (Leonida, Vice City moderna y fecha de estreno)',
    url: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto_VI',
  },
  {
    title: 'GTA Wiki — Universes (separación 2D, 3D y HD, entrevista a Dan Houser y mapas)',
    url: 'https://gta.fandom.com/wiki/Universes',
  },
  {
    title: 'GTA Wiki — Timeline (cronología de ambientación de todos los GTA)',
    url: 'https://gta.fandom.com/wiki/Timeline',
  },
  {
    title: 'GTA Wiki Español — Lazlow Jones y personajes puente (Willy, Lazlow y Cris Formage)',
    url: 'https://gta.fandom.com/es/wiki/Lazlow_Jones',
  },
  {
    title: 'Manhunt Wiki — Timeline (Carcer City, Gary Schaffer, Starkweather y San Fierro)',
    url: 'https://manhuntgame.fandom.com/wiki/Timeline',
  },
  {
    title: 'Red Dead Wiki — Francis Sinclair y "Geology for Beginners" (Kraff y Epsilon)',
    url: 'https://reddead.fandom.com/f/t/Francis%20Sinclair',
  },
  {
    title: 'Wikimedia Commons & Wikis oficiales de Rockstar — Logos, portadas, personajes y marcas',
    url: 'https://commons.wikimedia.org/',
  },
];
