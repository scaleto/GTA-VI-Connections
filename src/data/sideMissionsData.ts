import {
  LocalizedText,
  SideMissionCategory,
  SideMissionNode,
} from '../types/universe';

export const SIDE_MISSION_CATEGORY_META: Record<
  SideMissionCategory,
  { label: LocalizedText; color: string; glow: string }
> = {
  strangers: {
    label: { en: 'Strangers & Freaks', es: 'Extraños y Locos' },
    color: '#c77dff',
    glow: '#e4b8ff',
  },
  missable: {
    label: { en: 'Missable Side Job', es: 'Secundaria Perdible' },
    color: '#ff9f1c',
    glow: '#ffd08a',
  },
  contract: {
    label: { en: 'Criminal Contract / Job', es: 'Encargo / Contrato Criminal' },
    color: '#ff4d94',
    glow: '#ffa1c6',
  },
  mystery: {
    label: { en: 'Hidden Mystery / Legend', es: 'Misterio Oculto / Leyenda' },
    color: '#2ec4b6',
    glow: '#8bf0e6',
  },
};

export const SIDE_MISSIONS: SideMissionNode[] = [
  // --- CHAPTER 1: JUST LIKE PARADISE (7 stars) ---
  {
    id: 'sm_shirley',
    title: {
      en: "Get Shirley's Rum & Steal the Scooter",
      es: "Get Shirley's Rum & Steal the Scooter",
    },
    shortLabel: {
      en: "Shirley's Rum & Scooter",
      es: "Shirley's Rum & Scooter",
    },
    chapter: { en: 'Chapter 1', es: 'Capítulo 1' },
    category: 'missable',
    location: {
      en: "Key Lento (Shirley's house, liquor store & Peggy's place)",
      es: 'Key Lento (Casa de Shirley, licorería y casa de Peggy)',
    },
    protagonist: { en: 'Jason Duval', es: 'Jason Duval' },
    missable: true,
    missableNote: {
      en: 'Strictly missable with an hourglass timer; disappears upon completing Tourist Trap.',
      es: 'Estrictamente perdible con reloj de arena; desaparece al completar Tourist Trap.',
    },
    summary: {
      en: "Available after Pipework. Jason's neighbor Shirley asks him to fetch rum—triggering a brawl among parrot cages behind the liquor store—and then steal her neighbor Peggy's scooter.",
      es: 'Disponible tras Pipework. Shirley, vecina de Jason, pide conseguir ron —desatando una pelea entre jaulas de loros detrás de la licorería— y luego robar la motoneta de su vecina Peggy.',
    },
    mainStoryRelation: {
      en: "Unlocks right after Pipework and illustrates Jason's everyday Key Lento neighborhood before Lucia returns. The hidden ~$1,300 stash funds early ammo and outfits ahead of Tourist Trap.",
      es: 'Se activa justo después de Pipework y muestra la vida cotidiana de Jason en Key Lento antes del regreso de Lucia. El alijo oculto de ~$1,300 financia munición y ropa previas a Tourist Trap.',
    },
    rewards: {
      en: '~$1,300 hidden cash stash (does not count toward Strangers & Freaks trophy).',
      es: '~$1,300 en efectivo oculto (no suma al trofeo Strangers & Freaks).',
    },
    position: [-46, 22, -16],
    starRadius: 0.92,
    linkedStoryNodeIds: ['s_ch1_keys', 's_ch1_trap'],
    characterIds: ['jason'],
  },
  {
    id: 'sm_lost_drugs',
    title: { en: 'Find the Lost Drugs', es: 'Find the Lost Drugs' },
    shortLabel: { en: 'Find the Lost Drugs', es: 'Find the Lost Drugs' },
    chapter: { en: 'Chapter 1', es: 'Capítulo 1' },
    category: 'missable',
    location: {
      en: '4 drop points across Mariana County',
      es: '4 puntos en el condado de Mariana',
    },
    protagonist: {
      en: 'Jason Duval & Lucia Caminos',
      es: 'Jason Duval y Lucia Caminos',
    },
    missable: true,
    missableNote: {
      en: 'Disappears when advancing into Clear Skies and Tourist Trap.',
      es: 'Desaparece al avanzar hacia Clear Skies y Tourist Trap.',
    },
    summary: {
      en: "Unlocks after Buck Me. Track down four drug packages misplaced by Donnie Carter across Mariana County and offload them to a local fence.",
      es: 'Se desbloquea tras Buck Me. Consiste en rastrear cuatro paquetes de droga perdidos por Donnie Carter por Mariana County y venderlos a un perista local.',
    },
    mainStoryRelation: {
      en: "Ties directly into Donnie's smuggling blunders within Brian Heder's network. Lets you bank early cash into BuckMe before losing pocket money after Tourist Trap.",
      es: 'Conecta directamente con los desastres de Donnie en la red de Brian Heder. Permite depositar dinero temprano en BuckMe antes de perder el efectivo en mano tras Tourist Trap.',
    },
    rewards: {
      en: 'Early cash payout per recovered package.',
      es: 'Efectivo temprano por paquete vendido.',
    },
    position: [-41, 25, 14],
    starRadius: 0.88,
    linkedStoryNodeIds: ['s_ch1_keys'],
    characterIds: ['jason', 'lucia', 'donnie', 'brian'],
  },
  {
    id: 'sm_ring_bell',
    title: { en: 'Ring the Bell!', es: 'Ring the Bell!' },
    shortLabel: { en: 'Ring the Bell!', es: 'Ring the Bell!' },
    chapter: { en: 'Chapter 1', es: 'Capítulo 1' },
    category: 'missable',
    location: {
      en: 'Rusty Anchor Bar, Key Lento',
      es: 'Bar Rusty Anchor, Key Lento',
    },
    protagonist: {
      en: 'Jason Duval & Cal Hampton',
      es: 'Jason Duval y Cal Hampton',
    },
    missable: true,
    missableNote: {
      en: 'Only briefly available at the start of the mission Swamped.',
      es: 'Solo disponible brevemente al inicio de la misión Swamped.',
    },
    summary: {
      en: "As Jason drives toward Brian's marina at the start of Swamped, Cal texts inviting him for a quick drink at the Rusty Anchor before the tense meeting.",
      es: 'Mientras Jason conduce hacia la marina de Brian al arrancar Swamped, Cal le envía un mensaje invitándolo a tomar un trago en el Rusty Anchor antes de la tensa reunión.',
    },
    mainStoryRelation: {
      en: "Directly precedes the Kingfishers confrontation in Swamped and underscores Jason and Cal's brotherhood before Donnie's death upends the Keys.",
      es: 'Precede directamente al encuentro con los Kingfishers en Swamped y refuerza la hermandad entre Jason y Cal antes de la muerte de Donnie y la caída en desgracia en los Cayos.',
    },
    rewards: {
      en: 'Optional bonding scene with Cal Hampton.',
      es: 'Escena opcional de camaradería con Cal Hampton.',
    },
    position: [-36, -23, 18],
    starRadius: 0.86,
    linkedStoryNodeIds: ['s_ch1_keys'],
    characterIds: ['jason', 'cal'],
  },
  {
    id: 'sm_repair_house',
    title: {
      en: "Repair Jason's House (Fix & Paint Wall)",
      es: "Repair Jason's House (Fix & Paint Wall)",
    },
    shortLabel: { en: "Repair Jason's House", es: 'Reparar Casa de Jason' },
    chapter: { en: 'Chapter 1', es: 'Capítulo 1' },
    category: 'missable',
    location: {
      en: "Jason's House in Key Lento",
      es: 'Casa de Jason en Key Lento',
    },
    protagonist: { en: 'Jason Duval', es: 'Jason Duval' },
    missable: true,
    missableNote: {
      en: 'Permanently lost once the house burns down in Home Sweet Home.',
      es: 'Se pierde definitivamente cuando la casa arde en Home Sweet Home.',
    },
    summary: {
      en: 'Four free repairs (steps, leaky roof, back railing, and bedroom wall) plus painting the wall before Lucia returns from Hamlet Correctional.',
      es: 'Cuatro reparaciones gratuitas (escalones, techo, barandilla trasera y pared del dormitorio) más pintar el muro antes de que Lucia regrese de Hamlet Correctional.',
    },
    mainStoryRelation: {
      en: 'Directly impacts the relationship meter in Coming Home: fixing and painting boosts the bond toward Hot Together, while leaving walls unpainted or unbuilt lowers it.',
      es: 'Impacta directamente el medidor de relación en Coming Home: reparar y pintar sube el vínculo hacia Hot Together, mientras que dejar la pared sin pintar o sin construir lo reduce.',
    },
    rewards: {
      en: 'Direct boost to the Jason ↔ Lucia relationship meter.',
      es: 'Bonificación directa al medidor de relación Jason ↔ Lucia.',
    },
    position: [-48, -24, -14],
    starRadius: 0.94,
    linkedStoryNodeIds: ['s_prologue', 's_ch1_keys', 's_ch1_trap'],
    characterIds: ['jason', 'lucia'],
  },
  {
    id: 'sm_lucia_release',
    title: {
      en: "Lucia's Release Tasks & Clock Out",
      es: "Lucia's Release Tasks & Clock Out",
    },
    shortLabel: {
      en: "Lucia's Welcome & Clock Out",
      es: 'Bienvenida de Lucia & Clock Out',
    },
    chapter: { en: 'Chapter 1', es: 'Capítulo 1' },
    category: 'missable',
    location: {
      en: 'Key Lento & Hamlet Correctional',
      es: 'Key Lento y Hamlet Correctional',
    },
    protagonist: {
      en: 'Jason Duval & Lucia Caminos',
      es: 'Jason Duval y Lucia Caminos',
    },
    missable: true,
    missableNote: {
      en: 'Expires before Coming Home; Clock Out has a one-time call before 4:00 PM.',
      es: 'Vence antes de Coming Home; Clock Out tiene llamada única antes de las 4:00 p. m.',
    },
    summary: {
      en: "Before Coming Home, Jason can buy groceries, flowers, outfits, and the engraved gold Tomás necklace ($475 at The Siren's Chest). After Day Release, Clock Out asks Jason to pick Lucia up from work before 4:00 PM.",
      es: "Antes de Coming Home, Jason puede comprar víveres, flores, ropa nueva y el collar de oro grabado con el nombre Tomás ($475 en The Siren's Chest). Tras Day Release, Clock Out pide recoger a Lucia antes de las 4:00 p. m.",
    },
    mainStoryRelation: {
      en: "Strengthens their early romantic bond and ties emotionally to the Prologue twist (their son Tomás) before Tourist Trap shatters their life in the Keys.",
      es: 'Fortalece el vínculo romántico inicial y conecta emocionalmente con el secreto del Prólogo (su hijo Tomás) antes de que Tourist Trap destruya su vida en los Cayos.',
    },
    rewards: {
      en: 'Missable gold Tomás necklace + relationship meter increase.',
      es: 'Collar de oro perdible de Tomás + subida del medidor de relación.',
    },
    position: [-33, 27, -11],
    starRadius: 0.92,
    linkedStoryNodeIds: ['s_prologue', 's_ch1_keys', 's_ch1_trap'],
    characterIds: ['jason', 'lucia', 'tomas'],
  },
  {
    id: 'sm_kirk_skunk',
    title: {
      en: 'Skunk Apeology 101 (Kirk & Mr. Mangrove)',
      es: 'Skunk Apeology 101 (Kirk & Mr. Mangrove)',
    },
    shortLabel: { en: 'Skunk Ape (Kirk)', es: 'Skunk Ape (Kirk)' },
    chapter: { en: 'Ch. 1 – Ch. 2+', es: 'Cap. 1 – Cap. 2+' },
    category: 'strangers',
    location: {
      en: 'Key Lento, Pelican Valley, Grassrivers & Cottonmouth Lake',
      es: 'Key Lento, Pelican Valley, Grassrivers y Cottonmouth Lake',
    },
    protagonist: {
      en: 'Jason Duval & Lucia Caminos',
      es: 'Jason Duval y Lucia Caminos',
    },
    missable: false,
    summary: {
      en: "Triggered by reading flyers at Rusty Anchor or Skeeter's. Hunter Kirk leads the duo to examine three effigies in Pelican Valley and a night helicopter tranquilizer chase at Cottonmouth Lake, where a hallucination hints the creature is Harry Sherrick and Kirk plans to double-cross them.",
      es: "Iniciada al leer panfletos en Rusty Anchor o Skeeter's. El cazador Kirk guía a la pareja a investigar tres efigies en Pelican Valley y una persecución nocturna en helicóptero con dardos tranquilizantes en Cottonmouth Lake, donde una alucinación insinúa que el críptido sería Harry Sherrick y Kirk planea traicionarlos.",
    },
    mainStoryRelation: {
      en: 'Thematically mirrors the paranoia and distrust haunting the Grassrivers swamps (setting of Tourist Trap and The Swamp). Counts toward Strangers & Freaks.',
      es: 'Temáticamente refleja la paranoia y desconfianza en las ciénagas de Grassrivers (escenario de Tourist Trap y The Swamp). Cuenta para el trofeo Strangers & Freaks.',
    },
    rewards: {
      en: 'Up to $10,000 depending on choice + Mister Mangrove Laird 350 tranquilizer rifle.',
      es: 'Hasta $10,000 según elección + rifle tranquilizante Mister Mangrove Laird 350.',
    },
    position: [-28, 22, 19],
    starRadius: 1.05,
    linkedStoryNodeIds: ['s_ch1_trap', 's_end_swamp'],
    characterIds: ['jason', 'lucia'],
  },
  {
    id: 'sm_kenton_dives',
    title: {
      en: 'Treasure Dives & Maritime Disputes (Kenton Rees)',
      es: 'Treasure Dives & Maritime Disputes (Kenton Rees)',
    },
    shortLabel: { en: 'Treasure Dives (Kenton)', es: 'Treasure Dives (Kenton)' },
    chapter: { en: 'Ch. 1 – Ch. 3', es: 'Cap. 1 – Cap. 3' },
    category: 'strangers',
    location: {
      en: 'Island Dreams Dive Shop (Key Lento), 7 shipwrecks & Leonida Bay',
      es: 'Tienda Island Dreams (Key Lento), 7 naufragios y Leonida Bay',
    },
    protagonist: {
      en: 'Jason Duval & Lucia Caminos',
      es: 'Jason Duval y Lucia Caminos',
    },
    missable: false,
    missableNote: {
      en: 'Temporarily locks during Ch. 2 and resumes in Ch. 3.',
      es: 'Se bloquea temporalmente en el Cap. 2 y regresa en el Cap. 3.',
    },
    summary: {
      en: 'After Island Dreams, Kenton Rees and assistant Cameron task the couple with diving 7 shipwrecks (33 finds). In Ch. 3 (Maritime Disputes), gangsters take Kenton and Cameron hostage aboard a cargo ship and force Jason to recover sunken cocaine.',
      es: 'Tras Island Dreams, Kenton Rees y su asistente Cameron encargan bucear 7 naufragios (33 hallazgos). En el Cap. 3 (Maritime Disputes), gánsteres toman de rehenes a Kenton y Cameron en un carguero y obligan a Jason a recuperar cocaína hundida.',
    },
    mainStoryRelation: {
      en: "Connects with Brian Heder and the Kingfishers' maritime smuggling arc following the main mission Island Dreams.",
      es: 'Conecta con el contrabando marítimo de Brian Heder y los Kingfishers tras la misión principal Island Dreams.',
    },
    rewards: {
      en: 'Cash per shipwreck set + "This Was No Boat Accident" trophy.',
      es: 'Efectivo por conjunto + trofeo "This Was No Boat Accident".',
    },
    position: [-25, -26, 12],
    starRadius: 0.96,
    linkedStoryNodeIds: ['s_ch1_keys', 's_ch3_vc'],
    characterIds: ['jason', 'lucia', 'brian'],
  },

  // --- CHAPTER 2: PARADISE LOST (8 stars) ---
  {
    id: 'sm_motel_tasks',
    title: {
      en: 'Starlet Motel Tasks (Play Nurse & Behind on Payments)',
      es: 'Starlet Motel Tasks (Play Nurse & Behind on Payments)',
    },
    shortLabel: { en: 'Starlet Motel Tasks', es: 'Tareas Starlet Motel' },
    chapter: { en: 'Chapter 2', es: 'Capítulo 2' },
    category: 'missable',
    location: {
      en: 'Starlet Motel, Pearl House & Bargain World (Port Gellhorn)',
      es: 'Starlet Motel, Pearl House y Bargain World (Port Gellhorn)',
    },
    protagonist: {
      en: 'Lucia Caminos & Jason Duval',
      es: 'Lucia Caminos y Jason Duval',
    },
    missable: true,
    missableNote: {
      en: 'Lost upon starting Checking Out (Chapter 2 Point of No Return).',
      es: 'Se pierden al iniciar Checking Out (Punto de No Retorno del Cap. 2).',
    },
    summary: {
      en: 'While Jason recovers from his gunshot wound, Lucia can nurse him (Play Nurse), change hairstyles (New Look), buy outfits (How Do I Look?), source painkillers, and negotiate overdue rent with Linda to recover pawned items.',
      es: 'Mientras Jason convalece herido de bala, Lucia puede cuidarlo (Play Nurse), cambiar de peinado (New Look), comprar ropa (How Do I Look?), buscar analgésicos y negociar la renta atrasada con Linda para recuperar objetos empeñados.',
    },
    mainStoryRelation: {
      en: "Supports Jason's recovery after the ambulance getaway and helps reach the $15,000 goal in Prepare for Vice City while deepening their romantic bond.",
      es: 'Acompaña la recuperación médica de Jason tras la fuga en ambulancia y ayuda a juntar los $15,000 de Prepare for Vice City mientras fortalece la relación.',
    },
    rewards: {
      en: 'Recovered pawned items + relationship affinity boost.',
      es: 'Objetos empeñados recuperados + subida de afinidad afectiva.',
    },
    position: [-19, 23, -18],
    starRadius: 0.9,
    linkedStoryNodeIds: ['s_ch2_motel'],
    characterIds: ['lucia', 'jason'],
  },
  {
    id: 'sm_kyle_farm',
    title: {
      en: 'McKittrick Farm & Buddy? (Kyle McKittrick)',
      es: 'McKittrick Farm & Buddy? (Kyle McKittrick)',
    },
    shortLabel: { en: 'Kyle McKittrick (Buddy?)', es: 'Kyle McKittrick (Buddy?)' },
    chapter: { en: 'Ch. 2 – Ch. 3', es: 'Cap. 2 – Cap. 3' },
    category: 'strangers',
    location: {
      en: 'McKittrick Farm, northern Kelly County',
      es: 'Granja McKittrick, norte de Kelly County',
    },
    protagonist: {
      en: 'Jason Duval & Lucia Caminos',
      es: 'Jason Duval y Lucia Caminos',
    },
    missable: false,
    summary: {
      en: "Posted at Starlet Motel: Kyle hires crop-dusting flights over giant strawberries and chemical thefts from a gang compound. In Ch. 3 (Buddy?), Kyle mutates into a giant red creature during a police raid—you can help police bring him down ($5,000) or spare him.",
      es: 'Anunciada en el Starlet Motel: Kyle contrata fumigación a baja altura sobre sus fresas gigantes y el robo de químicos a una pandilla. En el Cap. 3 (Buddy?), Kyle muta en una criatura roja gigante durante una redada policial: puedes abatirlo con la policía ($5,000) o perdonarlo.',
    },
    mainStoryRelation: {
      en: 'Pays directly into BuckMe to help fund the $15,000 move from Port Gellhorn to Vice City. Counts toward Strangers & Freaks.',
      es: 'Deposita los pagos directo en BuckMe para financiar la meta de $15,000 de Port Gellhorn hacia Vice City. Cuenta para Strangers & Freaks.',
    },
    rewards: {
      en: 'Permanent Stamina boost (strawberry), Focus upgrade (if spared), or $5,000 to BuckMe.',
      es: 'Resistencia permanente (fresa), mejora de Focus (si perdonas) o $5,000 en BuckMe.',
    },
    position: [-14, 28, 12],
    starRadius: 1.08,
    linkedStoryNodeIds: ['s_ch2_motel', 's_ch3_vc'],
    characterIds: ['jason', 'lucia'],
  },
  {
    id: 'sm_billy_mud',
    title: {
      en: 'Thrillbillies → Hometown Heroes (Billy)',
      es: 'Thrillbillies → Hometown Heroes (Billy)',
    },
    shortLabel: { en: 'Thrillbillies (Billy)', es: 'Thrillbillies (Billy)' },
    chapter: { en: 'Ch. 2 – Ch. 3', es: 'Cap. 2 – Cap. 3' },
    category: 'strangers',
    location: {
      en: 'Thrillbilly Mud Club (Kelly County)',
      es: 'Thrillbilly Mud Club (Kelly County)',
    },
    protagonist: {
      en: 'Jason Duval & Lucia Caminos (Mall Rats solo)',
      es: 'Jason Duval y Lucia Caminos (Mall Rats en solitario)',
    },
    missable: false,
    summary: {
      en: 'After speaking with Wyman following Coffee Break, Billy recruits them for mud races, an armored van heist (Twist Wrist, Smash, Grab), plus Mall Rats, The Impaler, and Hometown Heroes in Ch. 3.',
      es: 'Tras hablar con Wyman después de Coffee Break, Billy invita a competir en carreras de barro, asaltar un furgón blindado (Twist Wrist, Smash, Grab) y completar Mall Rats, The Impaler y Hometown Heroes en el Cap. 3.',
    },
    mainStoryRelation: {
      en: 'Provides getaway riders and fast cash toward relocating to Vice City after Paradise Lost.',
      es: 'Provee conductores aliados y dinero rápido para preparar la mudanza a Vice City tras Paradise Lost.',
    },
    rewards: {
      en: 'Race prize money + "The Lone Rider" trophy.',
      es: 'Premios en efectivo + trofeo "The Lone Rider".',
    },
    position: [-16, -24, -18],
    starRadius: 0.95,
    linkedStoryNodeIds: ['s_ch2_motel', 's_ch3_vc'],
    characterIds: ['jason', 'lucia'],
  },
  {
    id: 'sm_moses_cars',
    title: {
      en: "Steal Vehicles for Moses & Collect Moses' Gift",
      es: "Steal Vehicles for Moses & Collect Moses' Gift",
    },
    shortLabel: { en: "Moses' Vehicle Jobs", es: 'Encargos de Moses' },
    chapter: { en: 'Chapter 2+', es: 'Capítulo 2+' },
    category: 'contract',
    location: {
      en: "Moses Watkins's Garage in Port Gellhorn",
      es: 'Taller de Moses Watkins en Port Gellhorn',
    },
    protagonist: {
      en: 'Lucia Caminos & Jason Duval',
      es: 'Lucia Caminos y Jason Duval',
    },
    missable: false,
    summary: {
      en: 'After the main missions Moses and Daily Driver, Mo tasks them with boosting 6 specific vehicles across Kelly County for export and gifts a custom Sultan.',
      es: 'Tras las misiones principales Moses y Daily Driver, Mo encarga robar 6 vehículos concretos por el condado de Kelly para exportación y regala un Sultan personalizado.',
    },
    mainStoryRelation: {
      en: "Builds on Lucia's auto-theft training in Ch. 2 and unlocks the Scooter Bros app to summon low-profile rides during hollow-star police chases.",
      es: 'Amplía el aprendizaje automotriz de Lucia en el Cap. 2 y desbloquea la app Scooter Bros para pedir vehículos discretos durante persecuciones con estrellas huecas.',
    },
    rewards: {
      en: 'Scooter Bros app + free Sultan + cash toward BuckMe.',
      es: 'App Scooter Bros + Sultan gratis + dinero para BuckMe.',
    },
    position: [-10, -27, -10],
    starRadius: 0.92,
    linkedStoryNodeIds: ['s_ch2_motel'],
    characterIds: ['lucia', 'jason', 'moses'],
  },
  {
    id: 'sm_bret_hunting',
    title: {
      en: "Veteran Hunted & Bret's Hunting Decks (Bret Vogel)",
      es: "Veteran Hunted & Bret's Hunting Decks (Bret Vogel)",
    },
    shortLabel: { en: 'Bret Vogel (15 Decks)', es: 'Bret Vogel (15 Mazos)' },
    chapter: { en: 'Chapter 2+', es: 'Capítulo 2+' },
    category: 'strangers',
    location: {
      en: 'Killtelligence HQ in Lummox County (near Mount Kalaga)',
      es: 'Cuartel Killtelligence en Lummox County (cerca de Mount Kalaga)',
    },
    protagonist: { en: 'Jason Duval only', es: 'Solo Jason Duval' },
    missable: false,
    summary: {
      en: "Bret Vogel, Jason's former U.S. Army comrade, recruits him after Coffee Break to hunt wildlife for his meat business and complete 15 hunting target decks.",
      es: 'Bret Vogel, excompañero de Jason en el Ejército de EE. UU., lo recluta tras Coffee Break para cazar fauna silvestre y completar 15 mazos de objetivos de caza.',
    },
    mainStoryRelation: {
      en: "Dives into Jason's military past and explains his tactical precision-weapon skill when coaching Lucia in Port Gellhorn.",
      es: 'Profundiza en el pasado militar de Jason y justifica su pericia táctica con armas de precisión al entrenar a Lucia en Port Gellhorn.',
    },
    rewards: {
      en: 'Killtelligence SM-69, Shrewsbury SMS-01 sniper rifle, ~$450 per hunt & "Fair Game" trophy.',
      es: 'Killtelligence SM-69, rifle Shrewsbury SMS-01, ~$450 por cacería y trofeo "Fair Game".',
    },
    position: [-11, 21, -15],
    starRadius: 0.98,
    linkedStoryNodeIds: ['s_ch2_motel'],
    characterIds: ['jason'],
  },
  {
    id: 'sm_gellhorn_hits',
    title: {
      en: 'Port Gellhorn Scores (Avery Pawn, Kingpin Bowling, Pick Up a Gun)',
      es: 'Golpes Port Gellhorn (Avery Pawn, Kingpin Bowling, Pick Up a Gun)',
    },
    shortLabel: { en: 'Port Gellhorn Scores', es: 'Golpes Port Gellhorn' },
    chapter: { en: 'Chapter 2', es: 'Capítulo 2' },
    category: 'missable',
    location: {
      en: 'Avery Pawn, Kingpin Bowling & Police Impound (Kelly County)',
      es: 'Avery Pawn, Kingpin Bowling y depósito policial (Kelly County)',
    },
    protagonist: {
      en: 'Lucia Caminos & Jason Duval',
      es: 'Lucia Caminos y Jason Duval',
    },
    missable: true,
    missableNote: {
      en: 'Best completed before Checking Out.',
      es: 'Conviene completarlos antes de Checking Out.',
    },
    summary: {
      en: "Optional local jobs to acquire backup firearms (Pick Up a Gun), hit Avery Pawn and Kingpin Bowling for fenceable valuables, and recover Lucia's impounded car.",
      es: 'Serie de atracos opcionales locales para conseguir armamento de respaldo (Pick Up a Gun), desvalijar la casa de empeños Avery Pawn y la bolera Kingpin Bowling, y recuperar el coche incautado de Lucia.',
    },
    mainStoryRelation: {
      en: 'Supplies firepower and direct funds to hit the $15,000 Prepare for Vice City requirement before fleeing Starlet Motel.',
      es: 'Aporta armamento y capital directo para alcanzar los $15,000 exigidos en Prepare for Vice City antes de escapar del Starlet Motel.',
    },
    rewards: {
      en: 'Fence loot, weapons & recovered personal car.',
      es: 'Botín para peristas, armamento y vehículo recuperado.',
    },
    position: [-20, -21, 14],
    starRadius: 0.88,
    linkedStoryNodeIds: ['s_ch2_motel'],
    characterIds: ['lucia', 'jason'],
  },
  {
    id: 'sm_missing_tourists',
    title: {
      en: 'Missing Tourists / Port Gellhorn Occult (Alvin Weston)',
      es: 'Turistas Desaparecidos / Port Gellhorn Occult (Alvin Weston)',
    },
    shortLabel: { en: 'Missing Tourists / Alvan', es: 'Turistas / Alvin Weston' },
    chapter: { en: 'Chapter 2+', es: 'Capítulo 2+' },
    category: 'mystery',
    location: {
      en: "Hangar next to Moses's shop, junkyard, trailer park & warehouse",
      es: 'Hangar junto al taller de Moses, desguace, parque de remolques y almacén',
    },
    protagonist: {
      en: 'Jason Duval & Lucia Caminos',
      es: 'Jason Duval y Lucia Caminos',
    },
    missable: false,
    summary: {
      en: 'Triggered via a poster at Starlet Motel: slip into a locked hangar full of victim photos and track three bodies while calling the tip line. Operator Alvin Weston ("Alvan") confesses to being the 20-year serial killer and attacks in a final ambush.',
      es: 'Desde un cartel en el Starlet Motel, te infiltras en un hangar con fotos de víctimas y rastreas tres cadáveres llamando a la línea de denuncias. El operador Alvin Weston (Alvan) confiesa ser el asesino en serie de los últimos 20 años y muere al emboscarte.',
    },
    mainStoryRelation: {
      en: 'Homage to RDR2’s serial killer; explains the heightened paranoia among Starlet Motel neighbors in Ch. 2 who mistake the duo for the killer and tip off police.',
      es: 'Homenaje al asesino de RDR2; en la trama explica la paranoia de los vecinos del Starlet Motel en el Cap. 2 que atrae patrullas policiales hacia Jason y Lucia.',
    },
    rewards: {
      en: 'Case resolution & cash bounty.',
      es: 'Cierre de caso criminal y recompensa en efectivo.',
    },
    position: [-7, 25, 21],
    starRadius: 1.04,
    linkedStoryNodeIds: ['s_ch2_motel'],
    characterIds: ['jason', 'lucia', 'moses'],
  },
  {
    id: 'sm_capri_cops',
    title: {
      en: 'Capri Cops Secret Mission',
      es: 'Misión Secreta de los Policías de Capri (Capri Cops)',
    },
    shortLabel: { en: 'Capri Cops (Secret)', es: 'Capri Cops (Secreta)' },
    chapter: { en: 'Chapter 2+', es: 'Capítulo 2+' },
    category: 'mystery',
    location: {
      en: 'Capri (after Coffee Break)',
      es: 'Capri (tras Coffee Break)',
    },
    protagonist: {
      en: 'Jason Duval or Lucia Caminos',
      es: 'Jason Duval o Lucia Caminos',
    },
    missable: false,
    summary: {
      en: 'Provoke Capri police until blacklisted and surrender to the next patrol to wake up locked inside a cage; break out, reclaim your gear, and free the other captives.',
      es: 'Si provocas a una patrulla de Capri hasta entrar en lista negra y te rindes ante la siguiente, despiertas cautivo en una jaula; debes escapar, recuperar tu equipo y liberar a los prisioneros.',
    },
    mainStoryRelation: {
      en: "Illustrates systemic police corruption across Leonida's rural counties extending beyond Captain Aldo Méndez.",
      es: 'Muestra el grado de corrupción policial en los condados rurales de Leonida más allá del capitán Aldo Méndez.',
    },
    rewards: {
      en: 'Exclusive CPD Moreland 850 shotgun.',
      es: 'Escopeta exclusiva CPD Moreland 850.',
    },
    position: [-6, -24, 18],
    starRadius: 0.88,
    linkedStoryNodeIds: ['s_ch2_motel', 's_ch1_trap'],
    characterIds: ['jason', 'lucia'],
  },

  // --- CHAPTER 3: TITS, ASS, DRUG MONEY (7 stars) ---
  {
    id: 'sm_ch3_optional',
    title: {
      en: "Ch. 3 Optional Jobs (Dealer's Choice, Mami Knows Best, Car Service)",
      es: "Encargos Opcionales Cap. 3 (Dealer's Choice, Mami Knows Best, Car Service)",
    },
    shortLabel: { en: 'Ch. 3 Optional Jobs', es: 'Opcionales Cap. 3' },
    chapter: { en: 'Chapter 3', es: 'Capítulo 3' },
    category: 'contract',
    location: {
      en: 'Jack of Hearts, South Leonida Real Estate & Salton (Vice City)',
      es: 'Jack of Hearts, South Leonida Real Estate y Salton (Vice City)',
    },
    protagonist: {
      en: "Jason (Dealer's Choice) / Lucia (Mami Knows Best, Car Service)",
      es: "Jason (Dealer's Choice) / Lucia (Mami Knows Best, Car Service)",
    },
    missable: false,
    summary: {
      en: "Three optional jobs woven into Ch. 3: choose whether to sell pure or cut cocaine, defend Mia Caminos's real-estate office from M7, and boost a luxury car for Raul and Randy.",
      es: 'Tres misiones marcadas como opcionales dentro de la estructura principal: vender cocaína pura o cortada, defender el negocio inmobiliario de Mia Caminos contra M7 y robar un coche de lujo para Raul y Randy.',
    },
    mainStoryRelation: {
      en: 'Formally introduces Tyrone Russo, Mia Caminos, and Randy Kozlov, unlocking their side arcs and the Key Cloner ahead of The Cartel Heist.',
      es: 'Presentan formalmente a Tyrone Russo, Mia Caminos y Randy Kozlov, abriendo sus cadenas de misiones y el acceso al clonador de llaves previo a The Cartel Heist.',
    },
    rewards: {
      en: 'Vice City network unlocks & Criminal Profile impact based on choices.',
      es: 'Desbloqueo de redes en Vice City y mejora de Perfil Criminal según decisiones.',
    },
    position: [-2, 23, -15],
    starRadius: 0.96,
    linkedStoryNodeIds: ['s_ch3_vc'],
    characterIds: ['jason', 'lucia', 'mia', 'boobie', 'drequan', 'raul'],
  },
  {
    id: 'sm_yago_races',
    title: {
      en: 'Street Race → Brother to Brother (Yago Jiménez)',
      es: 'Street Race → Brother to Brother (Yago Jiménez)',
    },
    shortLabel: { en: 'Yago Jiménez (Races)', es: 'Yago Jiménez (Carreras)' },
    chapter: { en: 'Chapter 3', es: 'Capítulo 3' },
    category: 'strangers',
    location: {
      en: "El Rincón Notorio & Hit 'n' Run VC circuit (Little Cuba / Salton)",
      es: "El Rincón Notorio y circuito Hit 'n' Run VC (Little Cuba / Salton)",
    },
    protagonist: {
      en: 'Lucia (1st race) & Jason only (main strand)',
      es: 'Lucia (1.ª carrera) y Solo Jason (cadena principal)',
    },
    missable: true,
    missableNote: {
      en: 'Race Against Yago is missable and carries an hourglass timer.',
      es: 'Race Against Yago es perdible y lleva reloj de arena (límite de tiempo).',
    },
    summary: {
      en: 'Yago Jiménez—a line cook and undercover VCPD cop—asks Jason to mentor him in street racing. Climaxing in Brother to Brother, Jason backs Yago at a tense cartel meet that ends in tragedy.',
      es: 'Yago Jiménez —cocinero y policía encubierto de la VCPD— pide a Jason que sea su mentor en carreras callejeras. Culmina en Brother to Brother cuando Jason lo acompaña a una reunión trágica con un traficante del cartel.',
    },
    mainStoryRelation: {
      en: 'Counts toward Strangers & Freaks and mirrors the double-faced policing of Vice City alongside Captain Méndez.',
      es: 'Cuenta para Strangers & Freaks y refleja la doble cara policial en Vice City paralela al conflicto con el capitán Méndez.',
    },
    rewards: {
      en: 'Race bet winnings + free sports car.',
      es: 'Efectivo de apuestas y coche deportivo gratuito.',
    },
    position: [4, 28, -10],
    starRadius: 1.0,
    linkedStoryNodeIds: ['s_ch3_vc', 's_ch5_custody'],
    characterIds: ['jason', 'lucia'],
  },
  {
    id: 'sm_andy_cellerica',
    title: {
      en: 'Cellerica Strand: Climbing the Cellerichain → Puff Puff Pass (Andy)',
      es: 'Cadena Cellerica: Climbing the Cellerichain → Puff Puff Pass (Andy)',
    },
    shortLabel: { en: 'Cellerica (Andy)', es: 'Cellerica (Andy)' },
    chapter: { en: 'Chapter 3+', es: 'Capítulo 3+' },
    category: 'contract',
    location: {
      en: 'Belville, Vice City (after Top Billing & Mami Knows Best)',
      es: 'Belville, Vice City (tras Top Billing y Mami Knows Best)',
    },
    protagonist: { en: 'Lucia Caminos only', es: 'Solo Lucia Caminos' },
    missable: false,
    summary: {
      en: 'A 5-mission arc where Andy pulls Lucia into a cosmetics/supplement MLM scam: city deliveries, promo video, buy-in fee, campus initiation, and a warehouse showdown.',
      es: 'Serie de 5 misiones donde Andy mete a Lucia en una estafa piramidal de suplementos y cosméticos: repartos, video promocional, pago de cuota de entrada, iniciación en el campus y asalto final a un almacén.',
    },
    mainStoryRelation: {
      en: 'Exposes Lucia’s financial desperation to support Tomás and send money to Aunt Lorena in Liberty City.',
      es: 'Muestra la desesperación de Lucia por generar ingresos legítimos o paralelos para recuperar a Tomás y enviar dinero a Tía Lorena en Liberty City.',
    },
    rewards: {
      en: 'Cellerica van, missable outfits & "Road to Rehabilitation" trophy.',
      es: 'Furgoneta Cellerica, ropa perdible y trofeo "Road to Rehabilitation".',
    },
    position: [0, -25, -16],
    starRadius: 0.92,
    linkedStoryNodeIds: ['s_ch3_vc'],
    characterIds: ['lucia', 'tomas', 'lorena'],
  },
  {
    id: 'sm_yasmani_jobs',
    title: {
      en: "Yasmani's Jewelry, ATM, Payday Loans & Security Van Jobs",
      es: "Yasmani's Jewelry, ATM, Payday Loans & Security Van Jobs",
    },
    shortLabel: { en: "Yasmani's Heist Jobs", es: 'Golpes de Yasmani' },
    chapter: { en: 'Chapter 3+', es: 'Capítulo 3+' },
    category: 'contract',
    location: {
      en: 'Little Cuba / Vice City (after Boobie Time)',
      es: 'Little Cuba / Vice City (tras Boobie Time)',
    },
    protagonist: {
      en: 'Jason Duval & Lucia Caminos',
      es: 'Jason Duval y Lucia Caminos',
    },
    missable: false,
    summary: {
      en: 'Yasmani Cabrera opens repeatable robberies targeting jewelry stores (Richardson Jewelry, Donovan Banks & Co.), ATMs, payday loan shops, and armored trucks across Vice City.',
      es: 'Yasmani Cabrera habilita atracos sistemáticos a joyerías (Richardson Jewelry, Donovan Banks & Co.), cajeros, casas de préstamos rápidos y furgones blindados por todo Vice City.',
    },
    mainStoryRelation: {
      en: "Provides the Snap Gun and steady black-market cash to cover Abe Gonzalez's $150,000 retainer and reach the $2,000,000 BuckMe Family Savings target.",
      es: 'Aporta el Snap Gun y el flujo continuo de dinero negro necesario para pagar a Abe Gonzalez ($150,000) y alcanzar los $2,000,000 de BuckMe Family Savings.',
    },
    rewards: {
      en: 'Snap Gun lockpicker + Vice City fence + major Family Savings income.',
      es: 'Herramienta Snap Gun + perista en Vice City + grandes sumas para Family Savings.',
    },
    position: [7, -23, 17],
    starRadius: 0.98,
    linkedStoryNodeIds: ['s_ch3_vc', 's_ch5_orca', 's_end_fresh'],
    characterIds: ['jason', 'lucia', 'boobie', 'abe'],
  },
  {
    id: 'sm_randy_wishlist',
    title: {
      en: "Randy's Wish List (16–18 Sports Cars) & Wyman Cars",
      es: "Randy's Wish List (16–18 Deportivos) & Wyman Cars",
    },
    shortLabel: { en: "Randy's Wish List", es: "Randy's Wish List" },
    chapter: { en: 'Chapter 3+', es: 'Capítulo 3+' },
    category: 'contract',
    location: {
      en: "Randy Kozlov's Garage (west Vice City / Balsero)",
      es: 'Garaje de Randy Kozlov (oeste de Vice City / Balsero)',
    },
    protagonist: {
      en: 'Jason Duval & Lucia Caminos',
      es: 'Jason Duval y Lucia Caminos',
    },
    missable: false,
    summary: {
      en: 'Deliver a wish list of 16 to 18 undamaged luxury supercars ($30,000+ each) alongside Wyman’s complementary car requests.',
      es: 'Entregar una lista de 16 a 18 superdeportivos de lujo sin daños (pagando $30,000+ por unidad) junto a encargos complementarios de Wyman.',
    },
    mainStoryRelation: {
      en: 'Randy rewards you with the Key Cloner, essential for boosting modern vehicles and streamlining access during The Cartel Heist and Ch. 4 jobs.',
      es: 'Randy entrega el Key Cloner (clonador de llaves electrónicas), herramienta clave que facilita el acceso en The Cartel Heist y los golpes del Cap. 4.',
    },
    rewards: {
      en: 'Key Cloner + $30,000+ per car + "Supply & Demand" trophy.',
      es: 'Key Cloner + $30,000+ por vehículo + trofeo "Supply & Demand".',
    },
    position: [10, 22, 18],
    starRadius: 0.94,
    linkedStoryNodeIds: ['s_ch3_vc'],
    characterIds: ['jason', 'lucia', 'raul'],
  },
  {
    id: 'sm_tyrone_kitty',
    title: {
      en: 'Take Out Kitty Litter & Spin On This (Tyrone Russo)',
      es: 'Take Out Kitty Litter & Spin On This (Tyrone Russo)',
    },
    shortLabel: { en: 'Kitty Litter (Tyrone)', es: 'Kitty Litter (Tyrone)' },
    chapter: { en: 'Chapter 3+', es: 'Capítulo 3+' },
    category: 'contract',
    location: {
      en: 'Clandestine labs across Vice City (after Here, Kitty Kitty)',
      es: 'Laboratorios clandestinos en Vice City (tras Here, Kitty Kitty)',
    },
    protagonist: {
      en: 'Jason Duval only (with Lucia support)',
      es: 'Solo Jason Duval (con apoyo de Lucia)',
    },
    missable: false,
    summary: {
      en: 'After finding Charles hooked on the synthetic drug Kitty Litter, Tyrone tasks Jason with destroying rival drug labs across Vice City and defeating Rocky Chavez.',
      es: 'Tras encontrar a Charles adicto al narcótico sintético Kitty Litter, Tyrone pide a Jason destruir los laboratorios en Vice City y derrotar a Rocky Chavez.',
    },
    mainStoryRelation: {
      en: "Weakens rival drug distribution encroaching on Boobie Ike and Dre'Quan's turf in Chapter 3.",
      es: "Debilita la red de distribución rival alrededor del imperio de Boobie Ike y Dre'Quan en el Capítulo 3.",
    },
    rewards: {
      en: "Tyrone's golden W-10 SMG + \"Spin On This!\" trophy.",
      es: 'Subfusil dorado W-10 SMG de Tyrone + trofeo "Spin On This!".',
    },
    position: [3, -27, 10],
    starRadius: 0.9,
    linkedStoryNodeIds: ['s_ch3_vc'],
    characterIds: ['jason', 'boobie', 'drequan'],
  },
  {
    id: 'sm_dodo_papa',
    title: {
      en: 'Dodo Rising & Papa Audacity (The Unknown Stuntman)',
      es: 'Dodo Rising & Papa Audacity (The Unknown Stuntman)',
    },
    shortLabel: { en: 'Dodo Rising & Audacity', es: 'Dodo Rising & Audacity' },
    chapter: { en: 'Chapter 3+', es: 'Capítulo 3+' },
    category: 'strangers',
    location: {
      en: 'South of VCIA (Dodo Rising) & south Ocean Beach (Papa Audacity)',
      es: 'Sur de VCIA (Dodo Rising) y sur de Ocean Beach (Papa Audacity)',
    },
    protagonist: {
      en: 'Jason Duval & Lucia Caminos',
      es: 'Jason Duval y Lucia Caminos',
    },
    missable: false,
    summary: {
      en: 'Two satirical Vice City strands: an animal-rights group protesting outside a chimp sanctuary (Sisters of the Sea, Dodo, Rise!) and a stuntman promoting his Audacity crypto coin with motorcycle fire-ring jumps.',
      es: 'Dos cadenas satíricas de Vice City: un grupo animalista que protesta frente a un santuario de chimpancés (Sisters of the Sea, Dodo, Rise!) y un doble de riesgo que promociona su criptomoneda Audacity con saltos en moto.',
    },
    mainStoryRelation: {
      en: "Unlocks map-wide stunt challenges and captures Vice City's media absurdity during the couple's rise toward Ocean Beach.",
      es: 'Desbloquean los desafíos acrobáticos del mapa y retratan la excentricidad mediática de Vice City durante el ascenso de la pareja hacia Ocean Beach.',
    },
    rewards: {
      en: 'Stunt challenges unlocked + cash payouts.',
      es: 'Desbloqueo de desafíos acrobáticos y recompensas en efectivo.',
    },
    position: [12, 26, -18],
    starRadius: 0.9,
    linkedStoryNodeIds: ['s_ch3_vc', 's_ch4_vcia'],
    characterIds: ['jason', 'lucia'],
  },

  // --- CHAPTER 4: VICE CITY, BABY (6 stars) ---
  {
    id: 'sm_its_a_date',
    title: { en: "It's a Date!", es: "It's a Date!" },
    shortLabel: { en: "It's a Date!", es: "It's a Date!" },
    chapter: { en: 'Chapter 4', es: 'Capítulo 4' },
    category: 'missable',
    location: {
      en: 'Vice City (available after Heavy Lifting)',
      es: 'Vice City (disponible tras Heavy Lifting)',
    },
    protagonist: {
      en: 'Jason Duval & Lucia Caminos',
      es: 'Jason Duval y Lucia Caminos',
    },
    missable: true,
    missableNote: {
      en: 'Must be completed before Making Gainz (when they split up publicly) and before Tie Up Loose Ends.',
      es: 'Debe completarse antes de Making Gainz (cuando se separan) y antes de Tie Up Loose Ends.',
    },
    summary: {
      en: 'Optional romantic date between Jason and Lucia during their luxury stay in Suite 701 at the Y Hotel in Ocean Beach.',
      es: 'Cita romántica opcional entre Jason y Lucia durante su estancia de lujo en la Suite 701 del Y Hotel en Ocean Beach.',
    },
    mainStoryRelation: {
      en: 'Directly raises the relationship meter toward Level 4 (Hot Together), required to unlock the Best Ending "Fresh Start".',
      es: 'Aumenta directamente el medidor de relación hacia Nivel 4 (Hot Together), requisito indispensable para desbloquear el Mejor Final "Fresh Start".',
    },
    rewards: {
      en: 'Major boost to the Hot Together relationship tier.',
      es: 'Impulso clave al medidor de relación (Hot Together).',
    },
    position: [16, 23, 14],
    starRadius: 0.95,
    linkedStoryNodeIds: ['s_ch4_vcia', 's_end_fresh'],
    characterIds: ['jason', 'lucia'],
  },
  {
    id: 'sm_felipe_baddriver',
    title: {
      en: "Bad Driver! (Find Felipe) & Collect Felipe's Gift",
      es: "Bad Driver! (Find Felipe) & Collect Felipe's Gift",
    },
    shortLabel: { en: 'Bad Driver! (Felipe)', es: 'Bad Driver! (Felipe)' },
    chapter: { en: 'Chapter 4', es: 'Capítulo 4' },
    category: 'missable',
    location: {
      en: 'Bar in Millport, Lummox County (after Party Hard / Photo/Shoot)',
      es: 'Bar en Millport, Lummox County (tras Party Hard / Photo/Shoot)',
    },
    protagonist: {
      en: 'Jason Duval or Lucia Caminos',
      es: 'Jason Duval o Lucia Caminos',
    },
    missable: true,
    missableNote: {
      en: 'Disappears permanently the moment you start Power Play.',
      es: 'Desaparece para siempre en el instante en que inicias Power Play.',
    },
    summary: {
      en: "Andrea asks you to track down Felipe, the getaway driver who abandoned the crew during The Cartel Heist. After chasing him into the woods, choose to kill him ($20,000 from Andrea) or spare him (unlocking his free car in Collect Felipe's Gift).",
      es: 'Andrea pide localizar a Felipe, el conductor que abandonó al equipo durante The Cartel Heist. Tras perseguirlo en el bosque, decides si matarlo ($20,000 de Andrea) o perdonarlo (desbloqueando su coche gratis en Collect Felipe\'s Gift).',
    },
    mainStoryRelation: {
      en: "Ties up a direct loose end from Raul Bautista's crew after The Cartel Heist and affects Criminal Profile before the Point of No Return.",
      es: 'Cierra un cabo suelto directo de la banda de Raul Bautista tras The Cartel Heist y afecta el Perfil Criminal antes del Punto de No Retorno.',
    },
    rewards: {
      en: '$20,000 (kill) or free car (spare) + Criminal Profile shift.',
      es: '$20,000 (matar) o coche gratuito (perdonar) + impacto en Perfil Criminal.',
    },
    position: [20, -24, 15],
    starRadius: 1.0,
    linkedStoryNodeIds: ['s_ch3_vc', 's_ch4_vcia'],
    characterIds: ['jason', 'lucia', 'andrea', 'raul'],
  },
  {
    id: 'sm_shayna_call',
    title: {
      en: 'This Is a Free Call From… (Pick Up Shayna)',
      es: 'This Is a Free Call From… (Pick Up Shayna)',
    },
    shortLabel: { en: 'Pick Up Shayna', es: 'Pick Up Shayna' },
    chapter: { en: 'Chapter 4', es: 'Capítulo 4' },
    category: 'missable',
    location: {
      en: "Hamlet Correctional & Southside (between Child's Play and Power Play)",
      es: "Hamlet Correctional y Southside (entre Child's Play y Power Play)",
    },
    protagonist: { en: 'Lucia Caminos only', es: 'Solo Lucia Caminos' },
    missable: true,
    missableNote: {
      en: 'Strictly missable with an hourglass timer; Lucia exclusive.',
      es: 'Estrictamente perdible y con reloj de arena; exclusiva de Lucia.',
    },
    summary: {
      en: "Shayna calls from prison asking Lucia to pick her up and loot her boyfriend Raph's house ($1,500). Lucia can talk Shayna out of shooting Raph, then either negotiate with a gang ($1,200 in drugs) or take out all three (~$5,000).",
      es: 'Shayna llama desde prisión pidiendo a Lucia recogerla para saquear la casa de su novio Raph ($1,500). Lucia puede impedir que dispare a Raph y luego negociar ($1,200 en droga) o eliminar a la banda (~$5,000).',
    },
    mainStoryRelation: {
      en: "Reflects Lucia's prison past and tests her Criminal Profile (Professional vs Violent) ahead of the finale.",
      es: 'Refleja el pasado carcelario de Lucia y pone a prueba su Perfil Criminal (Professional vs Violent) antes del clímax.',
    },
    rewards: {
      en: '$1,500 – $6,500 (does not count toward 100%).',
      es: '$1,500 – $6,500 (no suma al 100%).',
    },
    position: [19, 27, -14],
    starRadius: 0.92,
    linkedStoryNodeIds: ['s_prologue', 's_ch4_vcia'],
    characterIds: ['lucia'],
  },
  {
    id: 'sm_eddie_party',
    title: {
      en: "Attend Eddie Acosta's Party",
      es: "Attend Eddie Acosta's Party",
    },
    shortLabel: { en: "Eddie Acosta's Party", es: 'Fiesta Eddie Acosta' },
    chapter: { en: 'Chapter 4+', es: 'Capítulo 4+' },
    category: 'strangers',
    location: {
      en: 'Heathcliff Heights rooftop (after Pool Day)',
      es: 'Azotea de Heathcliff Heights (tras Pool Day)',
    },
    protagonist: {
      en: 'Jason or Lucia (solo)',
      es: 'Jason o Lucia (en solitario)',
    },
    missable: false,
    summary: {
      en: 'Eddie Acosta invites you to a VIP crypto rooftop party where he tries to pitch a worthless $50,000 NFT; you can pay up or walk away from the scam.',
      es: 'Eddie Acosta invita a una fiesta VIP de criptomonedas en una azotea donde intenta vender un NFT sin valor por $50,000; el jugador puede pagar o rechazar la estafa.',
    },
    mainStoryRelation: {
      en: "Satirizes the corruption and shallowness of Vice City's elite around Ocean Beach and Megamundo.",
      es: 'Retrata la corrupción y frivolidad de la élite financiera de Vice City alrededor de Ocean Beach y Megamundo.',
    },
    rewards: {
      en: 'Satirical encounter (best to decline the $50,000 pitch).',
      es: 'Encuentro satírico (conviene rechazar el pago de $50,000).',
    },
    position: [25, -22, -16],
    starRadius: 0.86,
    linkedStoryNodeIds: ['s_ch4_vcia'],
    characterIds: ['jason', 'lucia'],
  },
  {
    id: 'sm_money_vaults',
    title: {
      en: "That's Where the Money Is… (8 Commercial Bank Vaults)",
      es: "That's Where the Money Is… (8 Bóvedas Bancarias)",
    },
    shortLabel: { en: '8 Bank Vaults', es: '8 Bóvedas Bancarias' },
    chapter: { en: 'Ch. 4 – Ch. 5', es: 'Cap. 4 – Cap. 5' },
    category: 'contract',
    location: {
      en: 'Orchid Cafe (Ocean Beach) & 8 commercial banks across Leonida',
      es: 'Café Orquídea (Ocean Beach) y 8 bancos comerciales de Leonida',
    },
    protagonist: {
      en: 'Jason Duval & Lucia Caminos',
      es: 'Jason Duval y Lucia Caminos',
    },
    missable: false,
    missableNote: {
      en: 'Initial tip arrives after VCIA Takedown; bank vaults remain open in Ch. 5.',
      es: 'El aviso inicial llega tras VCIA Takedown; las bóvedas siguen abiertas en Cap. 5.',
    },
    summary: {
      en: 'Following the airport heist, Yasmani hands over ~$80,000 in marked bills at Orchid Cafe and unlocks free-roam heists across 8 commercial bank vaults ($65,000 to $205,000 per vault).',
      es: 'Tras el golpe al aeropuerto, Yasmani entrega ~$80,000 marcados en Café Orquídea y desbloquea asaltos libres a las 8 cámaras acorazadas de bancos comerciales ($65,000 a $205,000 por golpe).',
    },
    mainStoryRelation: {
      en: "The primary way to afford Abe Gonzalez's $150,000 fee (Pay Abe's Fee) and fill the $2,000,000 BuckMe Family Savings fund needed for the Best Ending.",
      es: "Es la vía principal para pagar los $150,000 de Abe Gonzalez (Pay Abe's Fee) y llenar los $2,000,000 de BuckMe Family Savings exigidos para el Mejor Final.",
    },
    rewards: {
      en: '$65,000 – $205,000 per vault + "A Classic Blitz Play" trophy.',
      es: '$65,000 – $205,000 por banco + trofeo "A Classic Blitz Play".',
    },
    position: [28, 22, 16],
    starRadius: 1.06,
    linkedStoryNodeIds: ['s_ch4_vcia', 's_ch5_orca', 's_end_fresh'],
    characterIds: ['jason', 'lucia', 'abe'],
  },
  {
    id: 'sm_pilot_pete',
    title: {
      en: 'The Last Mile / Backseat Pilot (Pilot Pete)',
      es: 'The Last Mile / Backseat Pilot (Pilot Pete)',
    },
    shortLabel: { en: 'Pilot Pete (5 jobs)', es: 'Pilot Pete (5 misiones)' },
    chapter: { en: 'Ch. 4 – Ch. 5', es: 'Cap. 4 – Cap. 5' },
    category: 'strangers',
    location: {
      en: 'Airfields in Sundown, Wild Hog, Southpoint & Avery Allen & Co.',
      es: 'Aeródromos de Sundown, Wild Hog, Southpoint y Avery Allen & Co.',
    },
    protagonist: { en: 'Jason Duval only', es: 'Solo Jason Duval' },
    missable: false,
    summary: {
      en: "A 5-mission chain where Jason recovers Pilot Pete's plane (an old associate of Brian from Company Property) and flies smuggling air drops while Pete shares 1980s stories.",
      es: 'Cadena de 5 misiones donde Jason recupera la avioneta de Pilot Pete (antiguo socio de Brian en Company Property) y realiza lanzamientos aéreos de contrabando mientras Pete rememora los años 80.',
    },
    mainStoryRelation: {
      en: "Links Brian Heder's smuggling era to Jason's late-game aerial runs before Protective Custody. Counts toward Strangers & Freaks.",
      es: 'Conecta el pasado contrabandista de Brian Heder con las operaciones aéreas finales de Jason antes de Protective Custody. Cuenta para Strangers & Freaks.',
    },
    rewards: {
      en: 'Air-drop payouts + Strangers & Freaks progress.',
      es: 'Pago por entregas aéreas + progreso de Strangers & Freaks.',
    },
    position: [32, -26, 12],
    starRadius: 0.98,
    linkedStoryNodeIds: ['s_ch4_vcia', 's_ch5_orca'],
    characterIds: ['jason', 'brian'],
  },

  // --- CROSS-CHAPTER MYSTERIES & LEGENDS (4 stars) ---
  {
    id: 'sm_ufo_abduction',
    title: {
      en: 'UFO Abduction & Alien Base ("The Truth Is Out There")',
      es: 'Abducción OVNI y Base Alienígena ("The Truth Is Out There")',
    },
    shortLabel: { en: 'UFO Abduction', es: 'Abducción OVNI' },
    chapter: {
      en: 'Ch. 2+ (Night, Solo)',
      es: 'Cap. 2+ (Noche, en solitario)',
    },
    category: 'mystery',
    location: {
      en: 'Northwest of Starlet Motel (Kelly County) & hidden base south of Hamlet',
      es: 'Noroeste del Starlet Motel (Kelly County) y base oculta al sur de Hamlet',
    },
    protagonist: {
      en: 'Jason or Lucia (solo, 2:00–4:00 AM)',
      es: 'Jason o Lucia (en solitario, 02:00–04:00 a. m.)',
    },
    missable: false,
    summary: {
      en: 'Following a flickering car and clothing trail in the woods leads to a UFO abduction. A mothership dream yields a numeric code opening a Hamlet bunker where you free a small grey alien.',
      es: 'Seguir un coche con luces parpadeantes y un rastro de ropa en el bosque lleva a una abducción OVNI. Tras un sueño en la nave nodriza, un código numérico abre un búnker en Hamlet donde liberas a un pequeño alienígena gris.',
    },
    mainStoryRelation: {
      en: "Ties into the conspiracy atmosphere obsessing Cal Hampton in Key Lento and permanently boosts all 3 character stat bars for Ch. 5 shootouts.",
      es: 'Vinculado al ambiente conspiranoico que obsesiona a Cal Hampton en Key Lento y mejora permanentemente las 3 barras de atributos para los tiroteos del Cap. 5.',
    },
    rewards: {
      en: 'Permanent Health, Stamina & Focus upgrades + secret trophy.',
      es: 'Mejora permanente en Salud, Resistencia y Focus + trofeo secreto.',
    },
    position: [37, 26, -15],
    starRadius: 1.04,
    linkedStoryNodeIds: ['s_ch2_motel', 's_epilogue_cal'],
    characterIds: ['jason', 'lucia', 'cal'],
  },
  {
    id: 'sm_russo_flushers',
    title: {
      en: 'President Joe Russo Bunker & The No Flushers (Dr. Merle)',
      es: 'Búnker Presidente Joe Russo & The No Flushers (Dr. Merle)',
    },
    shortLabel: { en: 'Russo Bunker & No Flushers', es: 'Búnker Russo & No Flushers' },
    chapter: { en: 'Ch. 1+ (Night)', es: 'Cap. 1+ (Noche)' },
    category: 'mystery',
    location: {
      en: "Sharktooth Island, Little Cuba & Frank's Waffles (Vice City)",
      es: "Sharktooth Island, Little Cuba y Frank's Waffles (Vice City)",
    },
    protagonist: {
      en: 'Jason Duval or Lucia Caminos',
      es: 'Jason Duval o Lucia Caminos',
    },
    missable: false,
    summary: {
      en: 'Scanning "Stop! Don\'t Flush" QR flyers with WAiNK leads to Dr. Merle in The Final Flush; meanwhile hidden codes unlock a Cold War bunker on Sharktooth Island revealing a photo of President Russo with an alien and a brainwashing plot.',
      es: 'Escanear carteles QR "Stop! Don\'t Flush" con WAiNK lleva al Dr. Merle en The Final Flush; paralelamente, códigos ocultos abren el búnker de la Guerra Fría en Sharktooth Island revelando una foto del presidente Russo con un alienígena y un complot de lavado de cerebro.',
    },
    mainStoryRelation: {
      en: "The bunker's evidence board connects both conspiracies and amplifies the state-level corruption theme behind Senator Fuentes's hard drive.",
      es: 'El tablero de investigación dentro del búnker conecta ambos misterios y refuerza la sátira de conspiraciones estatales que culmina en el disco duro de la senadora Fuentes.',
    },
    rewards: {
      en: 'Permanent Stamina & Focus boosts, Brainwasher pistol, Cold War 556 & Hauners Ridgway.',
      es: 'Stamina y Focus permanentes, pistola Brainwasher, Cold War 556 y Hauners Ridgway.',
    },
    position: [42, -24, -18],
    starRadius: 1.0,
    linkedStoryNodeIds: ['s_ch4_pnr', 's_epilogue_cal'],
    characterIds: ['jason', 'lucia', 'cal', 'fuentes'],
  },
  {
    id: 'sm_circles_ghost',
    title: {
      en: 'Circles of Hell, Ghost Ship & Mushroom Maze',
      es: 'Círculos del Infierno, Barco Fantasma & Laberinto de Hongos',
    },
    shortLabel: {
      en: 'Circles of Hell & Ghost Ship',
      es: 'Circles of Hell & Ghost Ship',
    },
    chapter: {
      en: 'Ch. 1 – Ch. 2+ (Midnight)',
      es: 'Cap. 1 – Cap. 2+ (Medianoche)',
    },
    category: 'mystery',
    location: {
      en: 'North of Port Gellhorn, Little Hardin Island Lighthouse & Lake Tallaloko',
      es: 'Norte de Port Gellhorn, Faro de Little Hardin Island y Lago Tallaloko',
    },
    protagonist: {
      en: 'Jason or Lucia (solo, 12:00–4:00 AM)',
      es: 'Jason o Lucia (en solitario, 00:00–04:00 a. m.)',
    },
    missable: false,
    summary: {
      en: 'Three major supernatural legends: descend into Hell from a campfire to defeat Satan (Circles of Hell), dive a Spanish galleon off St. Lucia Lighthouse after witnessing two ghosts fall, and escape the surreal Tallaloko mushroom maze.',
      es: 'Tres grandes leyendas sobrenaturales: viajar al Infierno desde una hoguera para derrotar a Satán (Circles of Hell), bucear el galeón español del Faro de St. Lucia tras ver caer a dos fantasmas, y cruzar el laberinto surrealista de hongos en Tallaloko.',
    },
    mainStoryRelation: {
      en: 'Grants permanent Max Health and Max Stamina upgrades alongside unique weapons that boost survival in VCIA Takedown and Protective Custody.',
      es: 'Otorgan mejoras permanentes de Salud y Resistencia Máxima además de armas únicas que facilitan la supervivencia en VCIA Takedown y Protective Custody.',
    },
    rewards: {
      en: 'Max Health & Stamina upgrades, Hellspawn Comshot 12 shotgun & Cursed Knife.',
      es: 'Salud y Stamina máximas, escopeta Hellspawn Comshot 12 y Cuchillo Maldito.',
    },
    position: [-1, 30, 14],
    starRadius: 0.96,
    linkedStoryNodeIds: ['s_ch2_motel', 's_ch5_custody'],
    characterIds: ['jason', 'lucia'],
  },
  {
    id: 'sm_vc2002_mysteries',
    title: {
      en: 'Vice City 2002 Portal, Gliding Man, Gavin & JDGMNT Event',
      es: 'Portal Vice City 2002, Gliding Man, Gavin & Evento JDGMNT',
    },
    shortLabel: {
      en: 'VC 2002 Portal & Secrets',
      es: 'Portal VC 2002 & Secretos',
    },
    chapter: { en: 'Cross-Chapter (Open World)', es: 'Transversal (Mundo Abierto)' },
    category: 'mystery',
    location: {
      en: 'Turtle Head Power Station, Mount Kalaga, Hollow Earth Cabin & Port Gellhorn',
      es: 'Turtle Head Power Station, Mount Kalaga, cabaña Hollow Earth y Port Gellhorn',
    },
    protagonist: {
      en: 'Jason Duval or Lucia Caminos',
      es: 'Jason Duval o Lucia Caminos',
    },
    missable: false,
    summary: {
      en: 'Powering 12 substations opens a night portal to 2002 Vice City’s Malibu Club; Mount Kalaga hides Gliding Man journals; an occult magazine reveals RDR2’s Gavin vanished into Hollow Earth; and the JDGMNT vigilante event awards a muscle car plated "NAVY ORCA".',
      es: 'Activar 12 subestaciones abre un portal nocturno al Malibu Club de Vice City (2002); Mount Kalaga guarda los diarios del Gliding Man; una revista ocultista revela que Gavin de RDR2 cayó a la Tierra Hueca; y el evento JDGMNT regala un muscle car con placas "NAVY ORCA".',
    },
    mainStoryRelation: {
      en: "Direct callbacks to Rockstar lore (Vice City, RDR2) and an explicit nod to the ex-Navy ORCA mercenaries employed by Giorgio Gallo in Chapter 5.",
      es: 'Homenajes directos al pasado de Rockstar (Vice City, RDR2) y guiño directo a los mercenarios ex-Navy ORCA que Giorgio Gallo emplea en el Capítulo 5.',
    },
    rewards: {
      en: 'Tommy Vercetti Hawaiian shirt, Zombie Bobber bike & "JDGMNT / NAVY ORCA" muscle car.',
      es: 'Camisa de Tommy Vercetti, moto Zombie Bobber y muscle car "JDGMNT / NAVY ORCA".',
    },
    position: [47, 23, 12],
    starRadius: 1.0,
    linkedStoryNodeIds: ['s_ch5_orca', 's_epilogue_cal'],
    characterIds: ['jason', 'lucia', 'vinny', 'gallo'],
  },
];
