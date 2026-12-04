import {
  CharacterNode,
  FactionId,
  LocalizedText,
  RelationshipEdge,
  RelationType,
  StoryEdge,
  StoryNode,
} from '../types/universe';

export const FACTION_META: Record<
  FactionId,
  { label: LocalizedText; color: string; glow: string }
> = {
  protagonists: {
    label: { en: 'Protagonists & Family', es: 'Protagonistas y Familia' },
    color: '#ff2e97',
    glow: '#ff71b8',
  },
  keys: {
    label: { en: 'Leonida Keys (Key Lento)', es: 'Cayos de Leonida (Key Lento)' },
    color: '#00f0ff',
    glow: '#7ff8ff',
  },
  gellhorn: {
    label: { en: 'Port Gellhorn', es: 'Port Gellhorn' },
    color: '#ffb347',
    glow: '#ffd28a',
  },
  vicecity: {
    label: { en: 'Vice City & Only Raw', es: 'Vice City y Only Raw' },
    color: '#b967ff',
    glow: '#d8a6ff',
  },
  heist: {
    label: { en: "Raul Bautista's Crew", es: 'Banda de Raul Bautista' },
    color: '#ff6b4a',
    glow: '#ffa18c',
  },
  megamundo: {
    label: { en: 'Megamundo Network & Rivals', es: 'Red Megamundo y Rivales' },
    color: '#f5e663',
    glow: '#faf29e',
  },
  gallo: {
    label: { en: 'Giorgio Gallo Syndicate', es: 'Organización Giorgio Gallo' },
    color: '#ff3355',
    glow: '#ff7088',
  },
  law: {
    label: { en: 'Law, Prosecution & Politics', es: 'Ley, Fiscalía y Política' },
    color: '#38ef7d',
    glow: '#88f7b5',
  },
};

export const RELATION_META: Record<
  RelationType,
  { label: LocalizedText; color: string }
> = {
  romance: { label: { en: 'Romance / Couple', es: 'Romance / Pareja' }, color: '#ff2e97' },
  family: { label: { en: 'Family / Blood', es: 'Familia / Sangre' }, color: '#ffb347' },
  alliance: { label: { en: 'Criminal Alliance', es: 'Alianza Criminal' }, color: '#00f0ff' },
  mentorship: { label: { en: 'Mentorship / Tutelage', es: 'Mentoría / Tutela' }, color: '#38ef7d' },
  betrayal: { label: { en: 'Betrayal / Conflict', es: 'Traición / Conflicto' }, color: '#ff3355' },
  authority: { label: { en: 'Authority / Blackmail', es: 'Autoridad / Chantaje' }, color: '#b967ff' },
};

export const CHARACTERS: CharacterNode[] = [
  // 1. Core / Family (X: -52 to -40)
  {
    id: 'jason',
    name: { en: 'Jason Duval', es: 'Jason Duval' },
    role: {
      en: 'Protagonist · Ex-Army Soldier & Smuggler',
      es: 'Protagonista · Exsoldado y Contrabandista',
    },
    faction: 'protagonists',
    chapters: { en: 'Prologue – Ch. 5', es: 'Prólogo – Cap. 5' },
    tagline: {
      en: 'Pragmatic and loyal, dragged into the abyss for love of Lucia and Tomás.',
      es: 'Pragmático y leal, arrastrado al abismo por amor a Lucia y Tomás.',
    },
    bio: {
      en: 'Grew up surrounded by petty grifters, enlisted in the U.S. Army to escape his past, and returned to working as a cocaine smuggler in the Leonida Keys for Brian Heder. Possesses the Focus ability to slow down time in combat.',
      es: 'Creció rodeado de estafadores, se alistó en el Ejército de EE. UU. para escapar de su pasado y acabó trabajando como contrabandista en los Cayos de Leonida para Brian Heder. Posee la habilidad Focus para ralentizar el tiempo en combate.',
    },
    position: [-48, 6.5, 11],
    starRadius: 1.55,
    pivotStoryNodeId: 's_prologue',
    relatedStoryNodeIds: [
      's_prologue',
      's_ch1_keys',
      's_ch1_trap',
      's_ch3_vc',
      's_ch4_vcia',
      's_ch5_custody',
    ],
  },
  {
    id: 'lucia',
    name: { en: 'Lucia Caminos', es: 'Lucia Caminos' },
    alias: 'Lu / Loony',
    role: {
      en: 'Protagonist · Ex-Con & Mother of Tomás',
      es: 'Protagonista · Exconvicta y Madre de Tomás',
    },
    faction: 'protagonists',
    chapters: { en: 'Prologue – Ch. 5', es: 'Prólogo – Cap. 5' },
    tagline: {
      en: 'The strategic driver toward Vice City; willing to risk everything to reclaim her son.',
      es: 'El motor estratégico hacia Vice City; dispuesta a todo por recuperar a su hijo.',
    },
    bio: {
      en: 'Originally from Liberty City, her father taught her self-defense from childhood. After losing her RydeMe job and committing a desperate robbery that left baby Tomás in a diner, she was imprisoned at Hamlet Correctional and released with an ankle monitor.',
      es: 'Originaria de Liberty City, su padre le enseñó a defenderse desde niña. Tras perder su empleo en RydeMe y cometer un robo desesperado dejando a su bebé Tomás en un diner, fue encarcelada en Hamlet Correctional y liberada con tobillera electrónica.',
    },
    position: [-43, 8.2, -10],
    starRadius: 1.55,
    pivotStoryNodeId: 's_prologue',
    relatedStoryNodeIds: [
      's_prologue',
      's_ch1_keys',
      's_ch2_motel',
      's_ch3_vc',
      's_ch4_vcia',
      's_ch5_custody',
    ],
  },
  {
    id: 'tomas',
    name: { en: 'Tomás "Tommy"', es: 'Tomás "Tommy"' },
    alias: 'Tommy',
    role: { en: 'Son of Lucia and Jason', es: 'Hijo de Lucia y Jason' },
    faction: 'protagonists',
    chapters: { en: 'Prologue, Ch. 4 & Epilogues', es: 'Prólogo, Cap. 4 y Epílogos' },
    tagline: {
      en: 'The emotional catalyst and sole reason behind BuckMe Family Savings.',
      es: 'El catalizador emocional y razón de existir de BuckMe Family Savings.',
    },
    bio: {
      en: 'Born during a temporary breakup between Jason and Lucia; she hid her pregnancy until entering prison. Placed under state custody after the Prologue heist, every score and $2,000,000 savings goal exists to secure his future.',
      es: 'Nació durante una separación temporal entre Jason y Lucia; ella ocultó su embarazo hasta ingresar a prisión. Quedó bajo custodia estatal tras el robo del Prólogo. Cada atraco y ahorro de $2,000,000 busca garantizar su custodia y futuro.',
    },
    position: [-46, 15.5, 0],
    starRadius: 1.12,
    pivotStoryNodeId: 's_prologue',
    relatedStoryNodeIds: ['s_prologue', 's_end_fresh', 's_end_split'],
  },
  {
    id: 'mia',
    name: { en: 'Mia Caminos', es: 'Mia Caminos' },
    role: {
      en: "Lucia's Mother · Real Estate Broker",
      es: 'Madre de Lucia · Agente Inmobiliaria',
    },
    faction: 'protagonists',
    chapters: { en: 'Chapter 3', es: 'Capítulo 3' },
    tagline: {
      en: 'Emigrated from Liberty City chasing status; too narcissistic to raise Tommy.',
      es: 'Emigró de Liberty City buscando estatus; demasiado narcisista para criar a Tommy.',
    },
    bio: {
      en: 'Founder of South Leonida Real Estate in Vice City, where she faces extortion from the M7 gang. Although Lucia protects her in Chapter 3, her self-absorption prevents her from taking care of Tomás in tragic endings.',
      es: 'Fundadora de South Leonida Real Estate en Vice City, donde sufre extorsiones de la pandilla M7. Aunque Lucia la protege en el Capítulo 3, su egocentrismo le impide hacerse cargo de Tomás en los finales trágicos.',
    },
    position: [-52, -7.5, -13],
    starRadius: 0.92,
    pivotStoryNodeId: 's_ch3_vc',
    relatedStoryNodeIds: ['s_ch3_vc', 's_end_deadfish'],
  },
  {
    id: 'lorena',
    name: { en: 'Aunt Lorena', es: 'Tía Lorena' },
    role: { en: "Lucia's Aunt in Liberty City", es: 'Tía de Lucia en Liberty City' },
    faction: 'protagonists',
    chapters: {
      en: 'Ch. 3 (Mentioned) & Epilogues',
      es: 'Cap. 3 (mencionada) y Epílogos',
    },
    tagline: {
      en: "Tomás's family sanctuary when Vice City collects the ultimate price.",
      es: 'El refugio familiar de Tomás cuando Vice City cobra el precio máximo.',
    },
    bio: {
      en: 'Relative living in Liberty City mentioned from Chapter 3 (Send Money to Lorena). She raises Tomás if Jason and Lucia die on the bridge or at the tower, or if Lucia gives in to guilt in The Sacrifice.',
      es: 'Familiar residente en Liberty City mencionada desde el Capítulo 3 (Send Money to Lorena). Asume la crianza de Tomás si Jason y Lucia mueren en el puente o la torre, o si Lucia sucumbe a la culpa en The Sacrifice.',
    },
    position: [-50, -13.5, 9],
    starRadius: 0.9,
    pivotStoryNodeId: 's_end_glory',
    relatedStoryNodeIds: ['s_end_deadfish', 's_end_glory', 's_end_sacrifice', 's_end_laststand'],
  },

  // 2. Leonida Keys (X: -36 to -22)
  {
    id: 'brian',
    name: { en: 'Brian Heder', es: 'Brian Heder' },
    role: {
      en: 'Marina Owner & Veteran Drug Boss',
      es: 'Dueño de Marina y Veterano Narco',
    },
    faction: 'keys',
    chapters: { en: 'Ch. 1, Ch. 3 & Ch. 5', es: 'Cap. 1, Cap. 3 y Cap. 5' },
    tagline: {
      en: 'The Key Lento patriarch who opens the door to Raul Bautista.',
      es: 'El patriarca de Key Lento que abre la puerta hacia Raul Bautista.',
    },
    bio: {
      en: "Owner of Brian's Boat Works & Marina. Lets Jason live rent-free in exchange for debt collection and cocaine runs. Retires after Donnie's death, introduces Raul in Vice City, and provides helicopter support during the Chapter 5 assault.",
      es: "Propietario de Brian's Boat Works & Marina. Aloja a Jason gratis a cambio de cobros y envíos de cocaína. Se retira tras la muerte de Donnie, presenta a Raul en Vice City y apoya el asalto final en helicóptero en el Cap. 5.",
    },
    position: [-33, -8.5, 13],
    starRadius: 1.12,
    pivotStoryNodeId: 's_ch1_keys',
    relatedStoryNodeIds: ['s_ch1_keys', 's_ch3_vc', 's_ch5_orca'],
  },
  {
    id: 'lori',
    name: { en: 'Lori Heder', es: 'Lori Heder' },
    alias: 'Lorrie',
    role: { en: 'Wife of Brian Heder', es: 'Esposa de Brian Heder' },
    faction: 'keys',
    chapters: { en: 'Ch. 1 & Ch. 3', es: 'Cap. 1 y Cap. 3' },
    tagline: {
      en: 'Discreet accomplice and steady presence beside Brian in the Keys and Vice City.',
      es: 'Cómplice discreta y presencia estable junto a Brian en los Cayos y Vice City.',
    },
    bio: {
      en: 'Accompanies Brian to the tense meeting with the Kingfishers in Swamped and joins Jason and Lucia for dinner during Meet the Heders in Vice City.',
      es: 'Acompaña a Brian en la tensa negociación con los Kingfishers en Swamped y cena con Jason y Lucia durante Meet the Heders en Vice City.',
    },
    position: [-36, -15, 18],
    starRadius: 0.86,
    pivotStoryNodeId: 's_ch1_keys',
    relatedStoryNodeIds: ['s_ch1_keys', 's_ch3_vc'],
  },
  {
    id: 'cal',
    name: { en: 'Cal Hampton', es: 'Cal Hampton' },
    role: {
      en: "Jason's Best Friend & Conspiracy Theorist",
      es: 'Mejor Amigo de Jason y Teórico de la Conspiración',
    },
    faction: 'keys',
    chapters: { en: 'Ch. 1, Ch. 5 & Post-Credits', es: 'Cap. 1, Cap. 5 y Poscréditos' },
    tagline: {
      en: "The sole witness who decrypts the truth hidden on Gallo's hard drive.",
      es: 'El único testigo que descifra la verdad oculta en el disco de Gallo.',
    },
    bio: {
      en: "Jason's loyal confidant at the Key Lento marina. Survives the campaign, assists in the final assault, and stars in the post-credits scene decrypting Giorgio Gallo's hard drive on his dock.",
      es: 'Confidente inseparable de Jason en la marina de Key Lento. Sobrevive a la campaña, asiste en el asalto final y protagoniza la escena poscréditos desencriptando el disco duro de Giorgio Gallo en su muelle.',
    },
    position: [-30, 12.5, 16],
    starRadius: 1.15,
    pivotStoryNodeId: 's_epilogue_cal',
    relatedStoryNodeIds: ['s_ch1_keys', 's_ch5_orca', 's_epilogue_cal'],
  },
  {
    id: 'donnie',
    name: { en: 'Donald "Donnie" Carter', es: 'Donald "Donnie" Carter' },
    alias: 'Donnie',
    role: { en: 'Cargo Pilot & Smuggler', es: 'Piloto de Carga y Contrabandista' },
    faction: 'keys',
    chapters: { en: 'Chapter 1', es: 'Capítulo 1' },
    tagline: {
      en: 'His drug addiction and skimming ignite a fatal war with the Kingfishers.',
      es: 'Su adicción y sisas desatan la guerra contra los Kingfishers.',
    },
    bio: {
      en: "Erratic pilot under Brian Heder's wing. His skimming and unpaid debts spark the Kingfishers gang war, ending in his execution and Brian's temporary retirement.",
      es: 'Piloto errático al servicio de Brian Heder. Sus robos de droga e impagos provocan la guerra con los Kingfishers, culminando en su ejecución y el retiro temporal de Brian.',
    },
    position: [-25, -13.5, 7],
    starRadius: 0.92,
    pivotStoryNodeId: 's_ch1_keys',
    relatedStoryNodeIds: ['s_ch1_keys'],
  },
  {
    id: 'kat',
    name: { en: 'Kat', es: 'Kat' },
    role: { en: "Lucia's Former Cellmate", es: 'Excompañera de Celda de Lucia' },
    faction: 'keys',
    chapters: { en: 'Ch. 1 & Ch. 5', es: 'Cap. 1 y Cap. 5' },
    tagline: {
      en: 'The social bridge to Mattia that inadvertently pulls the couple into the trap.',
      es: 'El puente social hacia Mattia que arrastra a la pareja a la trampa.',
    },
    bio: {
      en: 'Lucia protected her inside Leonida Penitentiary. After release, Kat introduces her fiancé Mattia Tauro; in Chapter 5 she goes into labor while both are held in Giorgio Gallo’s penthouse.',
      es: 'Lucia la protegió dentro de la penitenciaría. Al salir, Kat presenta a su prometido Mattia Tauro; en el Capítulo 5 da a luz mientras ambos son retenidos en el penthouse de Giorgio Gallo.',
    },
    position: [-27, 13.5, -14],
    starRadius: 0.94,
    pivotStoryNodeId: 's_ch1_trap',
    relatedStoryNodeIds: ['s_ch1_trap', 's_ch5_orca'],
  },
  {
    id: 'mattia',
    name: { en: 'Mattia Tauro', es: 'Mattia Tauro' },
    role: {
      en: "Gallo's Broker & Kat's Fiancé",
      es: 'Intermediario de Gallo y Prometido de Kat',
    },
    faction: 'keys',
    chapters: { en: 'Ch. 1, Ch. 4 & Ch. 5', es: 'Cap. 1, Cap. 4 y Cap. 5' },
    tagline: {
      en: "Stole Gallo's hard drive to flee and used Jason and Lucia as decoys.",
      es: 'Robó el disco de Gallo para huir y usó a Jason y Lucia como señuelo.',
    },
    bio: {
      en: 'Offers $10,000 at the Grassrivers Visitor Center (Tourist Trap) to offload a bag stolen from Giorgio Gallo. His desperation to protect Kat and their newborn triggers the entire manhunt.',
      es: 'Ofrece $10,000 en el Grassrivers Visitor Center (Tourist Trap) para deshacerse de una bolsa robada a Giorgio Gallo. Su desesperación por proteger a Kat y a su bebé desencadena toda la persecución.',
    },
    position: [-22, 6.8, -19],
    starRadius: 1.02,
    pivotStoryNodeId: 's_ch1_trap',
    relatedStoryNodeIds: ['s_ch1_trap', 's_ch4_pnr', 's_ch5_orca'],
  },

  // 3. Port Gellhorn (X: -18 to -8)
  {
    id: 'vicki',
    name: { en: 'Vicki', es: 'Vicki' },
    alias: 'Vickie',
    role: {
      en: 'Dancer at Delights Cabaret',
      es: 'Bailarina de Delights Cabaret',
    },
    faction: 'gellhorn',
    chapters: { en: 'Chapter 2', es: 'Capítulo 2' },
    tagline: {
      en: 'Starlet Motel neighbor who helps fund the escape to Vice City.',
      es: 'Vecina del Starlet Motel que financia la huida a Vice City.',
    },
    bio: {
      en: "Supports Lucia while Jason recovers in Port Gellhorn and pitches robbing her own club in Afternoon Delight to raise the $15,000 needed to relocate to Vice City.",
      es: 'Ayuda a Lucia mientras Jason convalece en Port Gellhorn y propone asaltar su propio club en Afternoon Delight para reunir los $15,000 necesarios para mudarse a Vice City.',
    },
    position: [-16, -9.5, -14],
    starRadius: 0.9,
    pivotStoryNodeId: 's_ch2_motel',
    relatedStoryNodeIds: ['s_ch2_motel'],
  },
  {
    id: 'moses',
    name: { en: 'Moses "Mo" Watkins', es: 'Moses "Mo" Watkins' },
    alias: 'Mo',
    role: { en: 'Mechanic & Vehicle Fence', es: 'Mecánico y Perista de Vehículos' },
    faction: 'gellhorn',
    chapters: { en: 'Chapter 2', es: 'Capítulo 2' },
    tagline: {
      en: 'Trains Lucia in professional auto theft.',
      es: 'Instruye a Lucia en el robo profesional de autos.',
    },
    bio: {
      en: 'Teaches Lucia to break into cars using a slim jim and buys stolen vehicles in Port Gellhorn during the duo’s most vulnerable chapter.',
      es: 'Enseña a Lucia a abrir coches con slim jim y compra vehículos robados en Port Gellhorn durante la etapa más vulnerable de la pareja.',
    },
    position: [-11, -14.5, -8],
    starRadius: 0.9,
    pivotStoryNodeId: 's_ch2_motel',
    relatedStoryNodeIds: ['s_ch2_motel'],
  },
  {
    id: 'dunk',
    name: { en: 'Dunk Porter', es: 'Dunk Porter' },
    role: { en: 'Local Dealer & Fence', es: 'Traficante Local y Perista' },
    faction: 'gellhorn',
    chapters: { en: 'Chapter 2', es: 'Capítulo 2' },
    tagline: {
      en: 'The street contact who secures painkillers to save Jason.',
      es: 'El contacto callejero que consigue analgésicos para salvar a Jason.',
    },
    bio: {
      en: 'Operates in Port Gellhorn and teams up with Lucia (via Dr. Bill) in Slam Dunk to obtain urgent painkillers after the hospital ambulance escape.',
      es: 'Opera en Port Gellhorn y colabora con Lucia (junto al Dr. Bill) en Slam Dunk para obtener medicamentos urgentes tras la fuga del hospital.',
    },
    position: [-14, 11.5, -13],
    starRadius: 0.88,
    pivotStoryNodeId: 's_ch2_motel',
    relatedStoryNodeIds: ['s_ch2_motel'],
  },

  // 4. Vice City & Only Raw (X: -2 to +12)
  {
    id: 'drequan',
    name: { en: "Dre'Quan Priest", es: "Dre'Quan Priest" },
    role: {
      en: 'Childhood Friend & Co-Head of Only Raw Records',
      es: 'Amigo de Infancia y Dir. de Only Raw Records',
    },
    faction: 'vicecity',
    chapters: { en: 'Ch. 3 & Ch. 4', es: 'Cap. 3 y Cap. 4' },
    tagline: {
      en: "Jason's gateway into Vice City's music and nightlife muscle.",
      es: 'La puerta de entrada de Jason al músculo musical y nocturno de Vice City.',
    },
    bio: {
      en: 'Old friend of Jason seeking to cement Only Raw Records by launching Real Dimez. Introduces the couple to Boobie Ike and clashes with industry blackmailers like Dante Fresh.',
      es: 'Viejo amigo de Jason que busca consolidar Only Raw Records impulsando a Real Dimez. Introduce a la pareja con Boobie Ike y enfrenta chantajes de la industria como Dante Fresh.',
    },
    position: [-2, 11.8, 15],
    starRadius: 1.06,
    pivotStoryNodeId: 's_ch3_vc',
    relatedStoryNodeIds: ['s_ch3_vc', 's_ch4_vcia'],
  },
  {
    id: 'boobie',
    name: { en: 'Boobie Ike', es: 'Boobie Ike' },
    role: {
      en: 'Club Mogul, Real Estate & Only Raw Co-Owner',
      es: 'Magnate de Clubes, Inmobiliaria y Only Raw',
    },
    faction: 'vicecity',
    chapters: { en: 'Chapter 3', es: 'Capítulo 3' },
    tagline: {
      en: 'Owner of Jack of Hearts and Vice City financial backer.',
      es: 'Dueño del Jack of Hearts y socio financiero de Vice City.',
    },
    bio: {
      en: 'Houses Jason and Lucia in Bayside in exchange for collections and drug runs alongside contacts such as Tyrone, Yasmani, and Randy, elevating their footprint in the metropolis.',
      es: 'Aloja a Jason y Lucia en Bayside a cambio de trabajos de cobro y distribución de droga con contactos como Tyrone, Yasmani y Randy, elevando su presencia en la metrópoli.',
    },
    position: [6, 15, 19],
    starRadius: 1.02,
    pivotStoryNodeId: 's_ch3_vc',
    relatedStoryNodeIds: ['s_ch3_vc'],
  },
  {
    id: 'realdimez',
    name: { en: 'Real Dimez', es: 'Real Dimez' },
    alias: 'Bae-Luxe & Roxy Rashad',
    role: { en: 'Music Duo & Influencers', es: 'Dúo Musical e Influencers' },
    faction: 'vicecity',
    chapters: { en: 'Ch. 3 & Ch. 4', es: 'Cap. 3 y Cap. 4' },
    tagline: {
      en: 'Rising stars of Only Raw Records at the viral epicenter of Vice City.',
      es: 'Estrellas emergentes de Only Raw Records en el epicentro viral de Vice City.',
    },
    bio: {
      en: 'Duo consisting of Bae-Luxe and Roxy Rashad. Jason and Lucia guard their music shoots, photo sessions, and VYB club shows against rap rivals.',
      es: 'Dúo formado por Bae-Luxe y Roxy Rashad. Jason y Lucia protegen sus grabaciones, sesiones fotográficas y conciertos en el club VYB frente a rivales del rap.',
    },
    position: [2, 17, 9],
    starRadius: 0.94,
    pivotStoryNodeId: 's_ch3_vc',
    relatedStoryNodeIds: ['s_ch3_vc', 's_ch4_vcia'],
  },

  // 5. Raul's Crew & Megamundo (X: +12 to +30)
  {
    id: 'raul',
    name: { en: 'Raul Bautista', es: 'Raul Bautista' },
    role: {
      en: 'Bank Robber & Master Heist Planner',
      es: 'Ladrón de Bancos y Estratega de Golpes',
    },
    faction: 'heist',
    chapters: { en: 'Ch. 3 & Ch. 4', es: 'Cap. 3 y Cap. 4' },
    tagline: {
      en: 'Master heist mentor until his tragic betrayal.',
      es: 'Mentor maestro de los grandes asaltos hasta su trágica traición.',
    },
    bio: {
      en: 'Veteran bank robber introduced by Brian Heder. Leads The Cartel Heist at Sinfrontera National Bank and plans the VCIA Takedown. Betrayed to Méndez by Valentina, he is tortured and mercy-killed by Jason.',
      es: 'Veterano atracador presentado por Brian Heder. Lidera The Cartel Heist en Sinfrontera National Bank y planea el VCIA Takedown. Traicionado por Valentina ante Méndez, es torturado y rematado por piedad por Jason.',
    },
    position: [14, -9.5, 13],
    starRadius: 1.25,
    pivotStoryNodeId: 's_ch4_pnr',
    relatedStoryNodeIds: ['s_ch3_vc', 's_ch4_vcia', 's_ch4_pnr'],
  },
  {
    id: 'andrea',
    name: { en: 'Andrea', es: 'Andrea' },
    role: {
      en: "Field Specialist in Raul's Crew",
      es: 'Especialista de Campo de Raul',
    },
    faction: 'heist',
    chapters: { en: 'Ch. 3 & Ch. 4', es: 'Cap. 3 y Cap. 4' },
    tagline: {
      en: 'Key operative in the bank and airport heists and delivery of the hard drive.',
      es: 'Pieza clave en los golpes al banco, aeropuerto y entrega del disco.',
    },
    bio: {
      en: "Veteran member of Raul's crew who joins the Sinfrontera National Bank heist, stages the decoy against Kordell's crew, and delivers the encrypted drive to Jason and Lucia after Raul's fall.",
      es: 'Veterana de la banda de Raul que participa en el robo al Sinfrontera National Bank, monta el señuelo contra la banda de Kordell y entrega el disco duro a Jason y Lucia tras la caída de Raul.',
    },
    position: [20, -15.5, 17],
    starRadius: 0.92,
    pivotStoryNodeId: 's_ch4_vcia',
    relatedStoryNodeIds: ['s_ch3_vc', 's_ch4_vcia'],
  },
  {
    id: 'karim',
    name: { en: 'Karim', es: 'Karim' },
    role: {
      en: 'Tech & Explosives Specialist',
      es: 'Experto en Tecnología y Explosivos',
    },
    faction: 'heist',
    chapters: { en: 'Ch. 3 & Ch. 4', es: 'Cap. 3 y Cap. 4' },
    tagline: {
      en: "Uncovers Senator Fuentes's secret before falling at VCIA.",
      es: 'Descubre el secreto de la senadora Fuentes antes de caer en VCIA.',
    },
    bio: {
      en: "Explosives and drone-surveillance expert in Raul's crew. Uncovers compromising recordings of Senator Camila Fuentes and is killed in the VCIA Takedown shootout.",
      es: 'Técnico de explosivos y vigilancia con drones en la banda de Raul. Encuentra las grabaciones comprometedoras de la senadora Camila Fuentes y muere durante el tiroteo del VCIA Takedown.',
    },
    position: [12, -16.5, 6],
    starRadius: 0.9,
    pivotStoryNodeId: 's_ch4_vcia',
    relatedStoryNodeIds: ['s_ch3_vc', 's_ch4_vcia'],
  },
  {
    id: 'nicole',
    name: { en: 'Nicole Park', es: 'Nicole Park' },
    role: {
      en: 'Bank Security Specialist',
      es: 'Especialista en Seguridad Bancaria',
    },
    faction: 'heist',
    chapters: { en: 'Chapter 3', es: 'Capítulo 3' },
    tagline: {
      en: "Her survival in Sinfrontera's vault depends on player speed.",
      es: 'Su vida en la bóveda de Sinfrontera depende de la velocidad del jugador.',
    },
    bio: {
      en: 'Provides insider security access for The Cartel Heist at Sinfrontera National Bank. Whether she lives or dies depends on clearing all 10 cash stacks before the alarm sounds.',
      es: 'Aporta acceso interno para The Cartel Heist en el Sinfrontera National Bank. Puede sobrevivir o caer según la rapidez al vaciar las 10 pilas de dinero antes de la alarma.',
    },
    position: [8, -12, 20],
    starRadius: 0.88,
    pivotStoryNodeId: 's_ch3_vc',
    relatedStoryNodeIds: ['s_ch3_vc'],
  },
  {
    id: 'valentina',
    name: { en: 'Valentina', es: 'Valentina' },
    role: {
      en: 'Attorney & Partner of Raul Bautista',
      es: 'Abogada y Socia de Raul Bautista',
    },
    faction: 'megamundo',
    chapters: { en: 'Chapter 4', es: 'Capítulo 4' },
    tagline: {
      en: 'Launders their cash in Ocean Beach before selling Raul out.',
      es: 'Lava el dinero de la pareja en Ocean Beach antes de vender a Raul.',
    },
    bio: {
      en: "Sets Jason and Lucia up in Suite 701 at the Y Hotel and connects them with Andrés de León. When Raul tries to auction Gallo's hard drive, she betrays Raul to Captain Méndez.",
      es: 'Instala a Jason y Lucia en la Suite 701 del Y Hotel y los conecta con Andrés de León. Cuando Raul intenta subastar el disco duro de Gallo, lo traiciona entregándolo al capitán Méndez.',
    },
    position: [24, -6.5, -13],
    starRadius: 1.04,
    pivotStoryNodeId: 's_ch4_pnr',
    relatedStoryNodeIds: ['s_ch4_vcia', 's_ch4_pnr'],
  },
  {
    id: 'kordell',
    name: { en: 'Kordell Grant', es: 'Kordell Grant' },
    role: {
      en: 'Bodybuilder & Rival Crew Leader',
      es: 'Fisicoculturista y Líder Rival',
    },
    faction: 'megamundo',
    chapters: { en: 'Chapter 4', es: 'Capítulo 4' },
    tagline: {
      en: "Raul's former protégé killed in the war over the VCIA haul.",
      es: 'Exprotegido de Raul que muere en la guerra por el botín de VCIA.',
    },
    bio: {
      en: "Trains at Ajax Gym alongside Nate Bozer, Cisco Delgado, and Raina Koleva. Lucia infiltrates his crew to hijack the airport score; he is killed by Lucia when the ruse blows up.",
      es: 'Entrena en Ajax Gym junto a Nate Bozer, Cisco Delgado y Raina Koleva. Lucia se infiltra en su equipo para robar el cargamento del aeropuerto; muere a manos de Lucia al descubrir el engaño.',
    },
    position: [17, 10.5, -15],
    starRadius: 1.02,
    pivotStoryNodeId: 's_ch4_vcia',
    relatedStoryNodeIds: ['s_ch4_vcia'],
  },
  {
    id: 'andres',
    name: { en: 'Andrés de León', es: 'Andrés de León' },
    role: {
      en: 'Megamundo Telenovela Star',
      es: 'Estrella de Telenovelas de Megamundo',
    },
    faction: 'megamundo',
    chapters: { en: 'Chapter 4', es: 'Capítulo 4' },
    tagline: {
      en: 'Vice City media elite protected by Jason and Lucia.',
      es: 'La élite mediática de Vice City protegida por Jason y Lucia.',
    },
    bio: {
      en: "Valentina's client whose U.S. headquarters comes under armed attack and whose son Rafa is kidnapped. Jason and Lucia rescue Rafa and expose traitor security chief Gustavo Herrera.",
      es: 'Cliente de Valentina cuya sede estadounidense sufre ataques armados y el secuestro de su hijo Rafa. Jason y Lucia rescatan a Rafa y desenmascaran al traidor Gustavo Herrera.',
    },
    position: [28, -14.5, -18],
    starRadius: 0.92,
    pivotStoryNodeId: 's_ch4_vcia',
    relatedStoryNodeIds: ['s_ch4_vcia'],
  },

  // 6. Gallo's Tower & Law (X: +32 to +50)
  {
    id: 'gallo',
    name: { en: 'Giorgio Gallo', es: 'Giorgio Gallo' },
    role: {
      en: 'Shipping Magnate & Hard Drive Kingpin',
      es: 'Magnate Naviero y Capo del Disco Duro',
    },
    faction: 'gallo',
    chapters: { en: 'End of Ch. 4 & Ch. 5', es: 'Final Cap. 4 y Cap. 5' },
    tagline: {
      en: 'Owner of the political blackmail and architect of the Tequesta Retreat trap.',
      es: 'Dueño del chantaje político y arquitecto de la trampa en Tequesta Retreat.',
    },
    bio: {
      en: 'Italian tycoon holding blackmail footage of Senator Fuentes. Extorts Jason and Lucia after Starting From Zero to retrieve his Coast Guard cocaine shipment, then betrays them to police; killed in the penthouse assault.',
      es: 'Empresario italiano que oculta pruebas contra la senadora Fuentes. Extorsiona a Jason y Lucia tras Starting From Zero para recuperar su cocaína de la Guardia Costera y luego los entrega a la policía; muere en el asalto a su penthouse.',
    },
    position: [35, 9.5, -13],
    starRadius: 1.32,
    pivotStoryNodeId: 's_ch4_pnr',
    relatedStoryNodeIds: ['s_ch4_pnr', 's_ch5_orca', 's_dec_deal'],
  },
  {
    id: 'niko',
    name: { en: 'Niko Bellic', es: 'Niko Bellic' },
    role: {
      en: 'Senior Crime Boss (GTA IV Cameo)',
      es: 'Jefe Criminal Superior (Cameo GTA IV)',
    },
    faction: 'gallo',
    chapters: { en: 'Chapter 5 (Taking Liberties)', es: 'Capítulo 5 (Taking Liberties)' },
    tagline: {
      en: 'The organized crime shadow demanding $2 billion from Gallo.',
      es: 'La sombra del crimen organizado que exige $2,000 millones a Gallo.',
    },
    bio: {
      en: "Giorgio Gallo's superior who appears in Taking Liberties demanding recovery of a lost $2 billion shipment and threatening Gallo's life if he fails.",
      es: 'Superior de Giorgio Gallo que aparece en Taking Liberties reclamando un cargamento perdido valorado en $2,000 millones y amenazándolo de muerte si no lo recupera.',
    },
    position: [43, 16.5, -19],
    starRadius: 1.05,
    pivotStoryNodeId: 's_ch5_orca',
    relatedStoryNodeIds: ['s_ch5_orca'],
  },
  {
    id: 'vinny',
    name: { en: 'Vinny Capsik', es: 'Vinny Capsik' },
    role: {
      en: 'Ex-Navy ORCA Mercenary Leader',
      es: 'Líder de Mercenarios Ex-Navy ORCA',
    },
    faction: 'gallo',
    chapters: { en: 'Chapter 5', es: 'Capítulo 5' },
    tagline: {
      en: "Gallo's tactical arm in operations against the Coast Guard.",
      es: 'Brazo táctico de Gallo en las operaciones contra la Guardia Costera.',
    },
    bio: {
      en: "Commands the ORCA team (with Kevin and Liz) and leads Jason and Lucia in Doggie Bag and Operation Savage Glory to recover Gallo's seized cocaine.",
      es: 'Comanda al escuadrón ORCA (junto a Kevin y Liz) y dirige a Jason y Lucia en Doggie Bag y Operation Savage Glory para recuperar la droga incautada.',
    },
    position: [42, 12.5, -7],
    starRadius: 0.94,
    pivotStoryNodeId: 's_ch5_orca',
    relatedStoryNodeIds: ['s_ch5_orca'],
  },
  {
    id: 'mendez',
    name: { en: 'Capt. Aldo Méndez', es: 'Capitán Aldo Méndez' },
    role: {
      en: 'Corrupt VCPD / STF Captain · Antagonist',
      es: 'Capitán Corrupto del VCPD / STF · Antagonista',
    },
    faction: 'law',
    chapters: { en: 'Ch. 1, Ch. 4 & Ch. 5', es: 'Cap. 1, Cap. 4 y Cap. 5' },
    tagline: {
      en: 'His execution or false deal splits the entire GTA VI universe.',
      es: 'Su vida o su falso trato divide el universo entero de GTA VI.',
    },
    bio: {
      en: 'Murders fellow officers at Grassrivers to steal the bag in Ch. 1, tortures Raul, and storms the precinct in Protective Custody. Shooting him opens the Bridge Route; taking his deal triggers a deadly ambush.',
      es: 'Masacra a sus propios agentes en Grassrivers para robar la bolsa en el Cap. 1, tortura a Raul y asalta la comisaría en Protective Custody. Dispararle lleva al puente; aceptar su trato sella una emboscada mortal.',
    },
    position: [36, -9.5, 13],
    starRadius: 1.35,
    pivotStoryNodeId: 's_ch5_custody',
    relatedStoryNodeIds: [
      's_ch1_trap',
      's_ch4_pnr',
      's_ch5_custody',
      's_dec_shoot',
      's_dec_deal',
      's_end_swamp',
    ],
  },
  {
    id: 'abe',
    name: { en: 'Abraham "Abe" Gonzalez', es: 'Abraham "Abe" Gonzalez' },
    role: {
      en: 'Defense Attorney · Lucretia Law Group',
      es: 'Abogado Defensor · Lucretia Law Group',
    },
    faction: 'law',
    chapters: { en: 'Ch. 4, Ch. 5 & Epilogues', es: 'Cap. 4, Cap. 5 y Epílogos' },
    tagline: {
      en: "Custodian of BuckMe Family Savings and key to Jason's freedom.",
      es: 'Custodio de BuckMe Family Savings y llave de la libertad de Jason.',
    },
    bio: {
      en: "Charges $150,000 to broker DOJ pardons and shields the $2,000,000 Family Savings fund. In the best ending he buys Jason's prison release two years later; in tragic endings he delivers the estate cash to Tomás's family.",
      es: 'Cobra $150,000 por tramitar indultos del DOJ y resguarda los $2,000,000 de Family Savings. En el mejor final compra la liberación de Jason dos años después; en los finales trágicos entrega el fondo a la familia de Tomás.',
    },
    position: [34, -15.5, -3],
    starRadius: 1.12,
    pivotStoryNodeId: 's_ch5_orca',
    relatedStoryNodeIds: [
      's_ch4_vcia',
      's_ch5_orca',
      's_end_fresh',
      's_end_deadfish',
      's_end_glory',
      's_end_rocco',
    ],
  },
  {
    id: 'fuentes',
    name: { en: 'Sen. Camila Fuentes', es: 'Sen. Camila Fuentes' },
    role: { en: 'Leonida State Senator', es: 'Senadora Estatal de Leonida' },
    faction: 'law',
    chapters: { en: 'Ch. 4, Ch. 5 & Post-Credits', es: 'Cap. 4, Cap. 5 y Poscréditos' },
    tagline: {
      en: 'Her political scandal turns the hard drive into a nuclear weapon.',
      es: 'Su escándalo político convierte el disco duro en un arma nuclear.',
    },
    bio: {
      en: 'Former pop star and state senator blackmailed by Giorgio Gallo via drug and affair recordings stored on the encrypted drive Cal Hampton opens post-credits.',
      es: 'Exestrella pop y senadora estatal chantajeada por Giorgio Gallo con grabaciones de drogas y romances ocultos en el disco encriptado que Cal Hampton abre en la escena poscréditos.',
    },
    position: [46, 7.5, -22],
    starRadius: 0.96,
    pivotStoryNodeId: 's_epilogue_cal',
    relatedStoryNodeIds: ['s_ch4_vcia', 's_end_rocco', 's_epilogue_cal'],
  },
  {
    id: 'danica',
    name: { en: 'Danica Howard', es: 'Danica Howard' },
    role: { en: 'Leonida State Prosecutor', es: 'Fiscal Estatal de Leonida' },
    faction: 'law',
    chapters: { en: 'Chapter 5', es: 'Capítulo 5' },
    tagline: {
      en: 'Her pardon covers Lucia alone, splitting their fate in two.',
      es: 'Su indulto protege únicamente a Lucia, rompiendo el destino en dos.',
    },
    bio: {
      en: "Offers legal immunity exclusively to Lucia in exchange for Gallo's hard drive. Her asymmetric deal drives the bridge and tower climaxes by leaving Jason with no legal exit.",
      es: 'Ofrece inmunidad legal exclusiva a Lucia a cambio de incriminar a Gallo con el disco duro. Su oferta asimétrica provoca la tragedia del puente y la torre al dejar a Jason sin salida legal.',
    },
    position: [44, -16, 7],
    starRadius: 0.98,
    pivotStoryNodeId: 's_ch5_custody',
    relatedStoryNodeIds: ['s_ch5_custody', 's_end_split', 's_end_sacrifice', 's_end_rocco'],
  },
  {
    id: 'rocco',
    name: { en: 'Rocco', es: 'Rocco' },
    role: {
      en: 'Coast Guard Drug-Sniffing Dog',
      es: 'Perro Detector de la Guardia Costera',
    },
    faction: 'keys',
    chapters: { en: 'Ch. 5 & Secret Ending', es: 'Cap. 5 y Final Secreto' },
    tagline: {
      en: "Jason's unexpected escape companion in the secret breakup ending.",
      es: 'El inesperado compañero de fuga de Jason en el final secreto.',
    },
    bio: {
      en: 'Dognapped by Lucia and Vinny in Doggie Bag to sniff out cocaine. In the secret breakup ending (Jason Escapes with Rocco), he accompanies Jason into life on the run far from Vice City.',
      es: 'Secuestrado por Lucia y Vinny en Doggie Bag para localizar la cocaína. En el final secreto de ruptura (Jason Escapes with Rocco), acompaña a Jason en su vida como fugitivo lejos de Vice City.',
    },
    position: [49, -6.5, 17],
    starRadius: 0.92,
    pivotStoryNodeId: 's_end_rocco',
    relatedStoryNodeIds: ['s_ch5_orca', 's_end_rocco'],
  },
];

export const RELATIONSHIPS: RelationshipEdge[] = [
  {
    id: 'rel_jason_lucia',
    fromId: 'jason',
    toId: 'lucia',
    type: 'romance',
    title: {
      en: 'Love, Crime & Dynamic Trust',
      es: 'Amor, Delito y Confianza Dinámica',
    },
    summary: {
      en: 'The core pillar of GTA VI: from a Vice City car theft to their shared fate at the bridge or tower.',
      es: 'El eje central de GTA VI: del robo en Vice City al destino compartido en el puente o la torre.',
    },
    story: {
      en: 'They met in 2024 trying to steal the same car in Vice City. After breaking up over money troubles, Lucia hid her pregnancy until entering prison. Upon her ankle-monitor release, they reunite in Key Lento to survive and reclaim Tomás. Their bond tracks across 4 tiers (Running on Empty → Hot Together): dropping to Level 1 in Ch. 5 triggers a breakup before the escape; reaching Hot Together unlocks mutual salvation.',
      es: 'Se conocieron en 2024 intentando robar el mismo coche en Vice City. Tras separarse por apuros económicos, Lucia ocultó su embarazo hasta ingresar a prisión. Al salir con tobillera electrónica, se reúnen en Key Lento para sobrevivir y recuperar a Tomás. Su vínculo se mide en 4 niveles (Running on Empty → Hot Together): si cae a Nivel 1 en el Cap. 5, rompen antes de la fuga; si alcanza Hot Together, desbloquean la salvación mutua.',
    },
    keyEvents: [
      {
        en: 'Prologue: Meeting while boosting a car and pre-prison breakup',
        es: 'Prólogo: Encuentro robando un coche y separación previa a la cárcel',
      },
      {
        en: 'Ch. 1: Wheelchair hospital rescue after the ambush (Discharge Time)',
        es: 'Cap. 1: Rescate en silla de ruedas tras la emboscada (Discharge Time)',
      },
      {
        en: 'Ch. 2–4: Surviving at Starlet Motel, Vice City heists, and Y Hotel',
        es: 'Cap. 2–4: Supervivencia en Starlet Motel, golpes en Vice City y Y Hotel',
      },
      {
        en: 'Ch. 5: Hot Together vs Breakup meter and final choice at the Bridge or Tower',
        es: 'Cap. 5: Medidor Hot Together vs Ruptura y decisión final en el Puente o la Torre',
      },
    ],
    chapters: { en: 'Prologue – Ch. 5', es: 'Prólogo – Cap. 5' },
    pivotStoryNodeId: 's_prologue',
    curveOffset: [0, 3.8, 0],
  },
  {
    id: 'rel_lucia_tomas',
    fromId: 'lucia',
    toId: 'tomas',
    type: 'family',
    title: {
      en: 'Mother & Son · The Diner Promise',
      es: 'Madre e Hijo · La Promesa del Diner',
    },
    summary: {
      en: 'Lucia briefly left him at a diner during the Prologue robbery and fights the entire campaign to get him back.',
      es: 'Lucia lo dejó brevemente en un diner durante el robo del Prólogo y lucha toda la campaña por recuperarlo.',
    },
    story: {
      en: 'Lucia gave birth to Tomás while separated from Jason. Desperate after losing her RydeMe job, she left him at a diner intending to return in minutes, only to be arrested while state services took custody. Reclaiming Tomás drives all of Lucia’s Vice City ambitions and defines every epilogue.',
      es: 'Lucia dio a luz a Tomás durante su ruptura con Jason. Desesperada tras perder su trabajo en RydeMe, lo dejó en un diner creyendo volver en minutos, pero fue arrestada y servicios sociales asumieron su custodia. Recuperar a Tomás define todas las ambiciones de Lucia en Vice City y su destino en cada epílogo.',
    },
    keyEvents: [
      {
        en: 'Prologue: Forced separation after the botched stickup',
        es: 'Prólogo: Separación forzada tras el asalto fallido',
      },
      {
        en: 'Ch. 4: Talks in Another Life about their family future',
        es: 'Cap. 4: Conversaciones en Another Life sobre el futuro familiar',
      },
      {
        en: 'Epilogues: Reunion in Fresh Start or raising him alone in Liberty City',
        es: 'Epílogos: Reunión en Fresh Start o crianza solitaria en Liberty City',
      },
    ],
    chapters: { en: 'Prologue – Epilogues', es: 'Prólogo – Epílogos' },
    pivotStoryNodeId: 's_prologue',
    curveOffset: [-2, 1.5, -2],
  },
  {
    id: 'rel_jason_tomas',
    fromId: 'jason',
    toId: 'tomas',
    type: 'family',
    title: {
      en: 'Fatherhood Revealed in Prison',
      es: 'Paternidad Revelada en Prisión',
    },
    summary: {
      en: "Jason learns he's a father after Lucia's arrest and turns family savings into his redemption.",
      es: 'Jason descubre que es padre tras el arresto de Lucia y convierte el ahorro en su redención.',
    },
    story: {
      en: "Lucia hid her pregnancy fearing Jason would balk at fatherhood. Learning the truth while she was locked in Hamlet Correctional, Jason makes fatherhood his moral compass: every deposit in BuckMe Family Savings and his sacrifice at the bridge or tower are meant to give Tommy a safe home.",
      es: 'Lucia ocultó el embarazo temiendo que Jason huyera de la responsabilidad. Al enterarse mientras ella estaba en Hamlet Correctional, Jason asume la paternidad como brújula moral: cada depósito en BuckMe Family Savings y su sacrificio en el puente o la torre buscan darle un hogar seguro a Tommy.',
    },
    keyEvents: [
      {
        en: 'Prologue: Learning he is a father while Lucia is incarcerated',
        es: 'Prólogo: Descubrimiento de su paternidad con Lucia encarcelada',
      },
      {
        en: 'Ch. 4–5: Protected $2,000,000 savings managed with Abe Gonzalez',
        es: 'Cap. 4–5: Ahorro protegido de $2,000,000 con Abe Gonzalez',
      },
      {
        en: 'Fresh Start Ending: Father and son reunited outside prison',
        es: 'Final Fresh Start: Reencuentro padre e hijo fuera de prisión',
      },
    ],
    chapters: { en: 'Prologue – Epilogues', es: 'Prólogo – Epílogos' },
    pivotStoryNodeId: 's_prologue',
    curveOffset: [2, 1.8, 2],
  },
  {
    id: 'rel_lucia_mia',
    fromId: 'lucia',
    toId: 'mia',
    type: 'family',
    title: {
      en: 'Inherited Ambition & Emotional Distance',
      es: 'Ambición Heredada y Distancia Emocional',
    },
    summary: {
      en: "Lucia defends her mother's business in Vice City, yet Mia is too self-centered to care for Tomás.",
      es: 'Lucia defiende el negocio de su madre en Vice City, pero Mia es incapaz de cuidar a Tomás.',
    },
    story: {
      en: "Mia moved from Liberty City chasing the dream of wealth that shaped Lucia. In Chapter 3 (Mami Knows Best), Lucia helps Mia fend off the M7 gang at South Leonida Real Estate, though Mia's narcissism keeps her from stepping up for her grandson.",
      es: 'Mia emigró de Liberty City persiguiendo el sueño de riqueza que marcó a Lucia. En el Cap. 3 (Mami Knows Best), Lucia la auxilia contra la pandilla M7 en South Leonida Real Estate. Sin embargo, el narcisismo de Mia impide que sea un apoyo real para su nieto.',
    },
    keyEvents: [
      {
        en: 'Ch. 3: Reunion at South Leonida Real Estate (Mami Knows Best)',
        es: 'Cap. 3: Reencuentro en South Leonida Real Estate (Mami Knows Best)',
      },
      {
        en: 'Clash against the M7 gang led by Terro',
        es: 'Conflicto contra la pandilla M7 liderada por Terro',
      },
    ],
    chapters: { en: 'Chapter 3', es: 'Capítulo 3' },
    pivotStoryNodeId: 's_ch3_vc',
    curveOffset: [-3, -1, -2],
  },
  {
    id: 'rel_tomas_lorena',
    fromId: 'tomas',
    toId: 'lorena',
    type: 'family',
    title: {
      en: 'Guardianship in Liberty City',
      es: 'Tutela en Liberty City',
    },
    summary: {
      en: 'Aunt Lorena takes Tomás in whenever Jason and Lucia fall in tragic endings.',
      es: 'La tía Lorena acoge a Tomás cuando Jason y Lucia caen en los finales trágicos.',
    },
    story: {
      en: "While Mia is too selfish, Aunt Lorena in Liberty City serves as the family's last safety net. If both parents die at the bridge or tower, or if Lucia walks away out of guilt, Lorena raises Tomás and receives the funds delivered by Abe Gonzalez.",
      es: 'Mientras Mia resulta demasiado egoísta, Lorena —tía de Lucia en Liberty City— representa la última red de seguridad familiar. Si ambos padres mueren en el puente o la torre, o si Lucia abandona la custodia por culpa, Lorena cría a Tomás y recibe los fondos que entrega Abe Gonzalez.',
    },
    keyEvents: [
      { en: 'Ch. 3: Send Money to Lorena', es: 'Cap. 3: Send Money to Lorena' },
      {
        en: 'Tragic Epilogues: Raising Tomás & receiving the $2M briefcase from Abe',
        es: 'Epílogos Trágicos: Crianza de Tomás y entrega del maletín de $2M por Abe',
      },
    ],
    chapters: { en: 'Ch. 3 & Epilogues', es: 'Cap. 3 y Epílogos' },
    pivotStoryNodeId: 's_end_glory',
    curveOffset: [-4, 0, 3],
  },
  {
    id: 'rel_jason_cal',
    fromId: 'jason',
    toId: 'cal',
    type: 'alliance',
    title: {
      en: 'Brotherhood of the Keys',
      es: 'Hermandad de los Cayos',
    },
    summary: {
      en: "Best friend, marina confidant, and unwitting keeper of the post-credits secret.",
      es: 'Mejor amigo, confidente en la marina y guardián involuntario del secreto poscréditos.',
    },
    story: {
      en: "Cal Hampton is Jason's staunchest ally in Key Lento. They handle collections and jobs around Hamlet (Unwanted Attention, Feng Shui, Recalibration). In Ch. 5, Cal backs the final assault and receives a copy of Gallo's drive, starring in the post-credits scene.",
      es: 'Cal Hampton es el aliado más leal de Jason en Key Lento. Juntos realizan cobros y trabajos en Hamlet (Unwanted Attention, Feng Shui, Recalibration). En el Cap. 5, Cal apoya el asalto final y recibe una copia del disco de Gallo, protagonizando la escena poscréditos.',
    },
    keyEvents: [
      {
        en: "Ch. 1: Fixing up the house before Lucia's release (Feng Shui)",
        es: 'Cap. 1: Preparación del hogar antes de la salida de Lucia (Feng Shui)',
      },
      {
        en: 'Ch. 1: Emotional support in Recalibration',
        es: 'Cap. 1: Apoyo emocional en Recalibration',
      },
      {
        en: "Post-Credits: Decrypting Gallo's hard drive on the dock",
        es: 'Poscréditos: Desencriptación del disco de Gallo en el muelle',
      },
    ],
    chapters: { en: 'Ch. 1, Ch. 5 & Post-Credits', es: 'Cap. 1, Cap. 5 y Poscréditos' },
    pivotStoryNodeId: 's_epilogue_cal',
    curveOffset: [0, 3.2, 1.5],
  },
  {
    id: 'rel_jason_brian',
    fromId: 'jason',
    toId: 'brian',
    type: 'mentorship',
    title: {
      en: 'Employer, Shelter & Criminal Bridge',
      es: 'Patrón, Techo y Puente Criminal',
    },
    summary: {
      en: 'Brian gives Jason housing and smuggling work in Key Lento and introduces him to Raul Bautista.',
      es: 'Brian da techo y trabajo a Jason en Key Lento y lo conecta con Raul Bautista.',
    },
    story: {
      en: "A veteran smuggler owning the Key Lento marina, Brian lets Jason stay rent-free in exchange for debt collection and cocaine runs. After retiring upon Donnie's death, he introduces the couple to Raul Bautista in Vice City and flies helicopter support in Ch. 5.",
      es: 'Veterano narcotraficante dueño de la marina en Key Lento, Brian aloja a Jason sin cobrarle renta a cambio de trabajos sucios y contrabando. Tras retirarse por la muerte de Donnie, presenta a la pareja con Raul Bautista en Vice City y regresa en helicóptero para respaldarlos en el Cap. 5.',
    },
    keyEvents: [
      {
        en: 'Ch. 1: Rent collection, maritime smuggling & Key Lento house',
        es: 'Cap. 1: Cobros, pesca de contrabando y casa en Key Lento',
      },
      {
        en: 'Ch. 3: Meet the Heders dinner & introduction to Raul Bautista',
        es: 'Cap. 3: Cena Meet the Heders y presentación de Raul Bautista',
      },
      {
        en: 'Ch. 5: Air support during the assault on Giorgio Gallo',
        es: 'Cap. 5: Apoyo aéreo durante el asalto a Giorgio Gallo',
      },
    ],
    chapters: { en: 'Ch. 1, Ch. 3 & Ch. 5', es: 'Cap. 1, Cap. 3 y Cap. 5' },
    pivotStoryNodeId: 's_ch1_keys',
    curveOffset: [-2, -2, 2],
  },
  {
    id: 'rel_brian_lori',
    fromId: 'brian',
    toId: 'lori',
    type: 'family',
    title: {
      en: 'Old-Guard Marriage',
      es: 'Matrimonio de la Vieja Guardia',
    },
    summary: {
      en: 'Lori stands beside Brian through the Kingfishers standoff and into his Vice City retirement.',
      es: 'Lori acompaña a Brian tanto en las tensiones con los Kingfishers como en su retiro.',
    },
    story: {
      en: "Brian Heder's wife and close confidante. She attends the high-stakes negotiation with the Kingfishers in Swamped and joins Jason and Lucia for dinner in Meet the Heders.",
      es: 'Esposa y consejera cercana de Brian Heder. Está presente en la negociación de alto riesgo con los Kingfishers en Swamped y participa en la cena Meet the Heders junto a Jason y Lucia en Vice City.',
    },
    keyEvents: [
      {
        en: 'Ch. 1: Meeting with the Kingfishers (Swamped)',
        es: 'Cap. 1: Reunión con los Kingfishers (Swamped)',
      },
      {
        en: 'Ch. 3: Family dinner in Vice City (Meet the Heders)',
        es: 'Cap. 3: Cena familiar en Vice City (Meet the Heders)',
      },
    ],
    chapters: { en: 'Ch. 1 & Ch. 3', es: 'Cap. 1 y Cap. 3' },
    pivotStoryNodeId: 's_ch1_keys',
    curveOffset: [0, -2.5, 2],
  },
  {
    id: 'rel_brian_donnie',
    fromId: 'brian',
    toId: 'donnie',
    type: 'betrayal',
    title: {
      en: 'Fatal Skimming at the Marina',
      es: 'Sisas Mortales en la Marina',
    },
    summary: {
      en: "Donnie's internal thefts wreck Brian's operation and force him into retirement.",
      es: 'Los robos internos de Donnie arruinan el negocio de Brian y provocan su retiro.',
    },
    story: {
      en: "Donnie betrays Brian's trust by skimming cocaine and cash to feed his addiction. His recklessness provokes Kingfishers retaliation, ending with Donnie murdered and Brian shutting down his Keys ring.",
      es: 'Donnie abusa de la confianza de Brian sisando cocaína y dinero para sostener su adicción. Sus descuidos desatan una represalia de la banda Kingfishers que termina con Donnie asesinado y Brian obligado a cerrar su operación en los Cayos.',
    },
    keyEvents: [
      {
        en: 'Ch. 1: Skimming in Gone Fishing & botched deliveries',
        es: 'Cap. 1: Sisas en Gone Fishing y entregas fallidas',
      },
      {
        en: "Ch. 1: Donnie's death and clearing his trailer (Don Gone)",
        es: 'Cap. 1: Muerte de Donnie y limpieza de su tráiler (Don Gone)',
      },
    ],
    chapters: { en: 'Chapter 1', es: 'Capítulo 1' },
    pivotStoryNodeId: 's_ch1_keys',
    curveOffset: [1.5, -2.2, -1],
  },
  {
    id: 'rel_jason_donnie',
    fromId: 'jason',
    toId: 'donnie',
    type: 'betrayal',
    title: {
      en: 'Unstable Partner in the Keys',
      es: 'Compañero Inestable en los Cayos',
    },
    summary: {
      en: "Jason repeatedly has to clean up Donnie's messes against the Kingfishers.",
      es: 'Jason debe limpiar una y otra vez los desastres de Donnie frente a los Kingfishers.',
    },
    story: {
      en: "Though they fly smuggling runs together, Donnie's carelessness drags Jason into ambushes (Clean Up After Donnie, Clear Skies), indirectly pushing Jason and Lucia toward Mattia's desperate job.",
      es: 'Aunque vuelan juntos en operaciones de contrabando, Donnie arrastra repetidamente a Jason a emboscadas por su imprudencia y adicción (Clean Up After Donnie, Clear Skies), empujando indirectamente a Jason y Lucia a aceptar el trato desesperado de Mattia.',
    },
    keyEvents: [
      { en: 'Ch. 1: Gone Fishing & Clear Skies', es: 'Cap. 1: Gone Fishing y Clear Skies' },
      {
        en: 'Ch. 1: Recovering the lost drop (Clean Up After Donnie)',
        es: 'Cap. 1: Búsqueda del paquete perdido (Clean Up After Donnie)',
      },
    ],
    chapters: { en: 'Chapter 1', es: 'Capítulo 1' },
    pivotStoryNodeId: 's_ch1_keys',
    curveOffset: [-1.5, -2, -2],
  },
  {
    id: 'rel_lucia_kat',
    fromId: 'lucia',
    toId: 'kat',
    type: 'alliance',
    title: {
      en: 'Cellblock Loyalty to Mortal Danger',
      es: 'Lealtad de Celda a Peligro Mortal',
    },
    summary: {
      en: 'Lucia protected Kat in prison, and Kat introduces her to Mattia.',
      es: 'Lucia protegió a Kat en prisión y Kat la introduce en el círculo de Mattia.',
    },
    story: {
      en: "They forged a protective bond inside Leonida Penitentiary. Once out, Kat invites Lucia and Jason to Rusty Anchor (Day Release), unwittingly sparking the chain of events behind Méndez and Gallo's manhunt.",
      es: 'Forjaron un vínculo protector dentro de la Penitenciaría de Leonida. Al quedar en libertad, Kat invita a Lucia y Jason a su círculo social en Rusty Anchor (Day Release), abriendo sin querer la cadena de eventos que desata la cacería de Méndez y Gallo.',
    },
    keyEvents: [
      {
        en: 'Ch. 1: Outing in Day Release after prison',
        es: 'Cap. 1: Salida en Day Release tras la prisión',
      },
      {
        en: "Ch. 5: Dramatic reunion during Kat's labor (VC Baby)",
        es: 'Cap. 5: Reencuentro dramático en el parto de Kat (VC Baby)',
      },
    ],
    chapters: { en: 'Ch. 1 & Ch. 5', es: 'Cap. 1 y Cap. 5' },
    pivotStoryNodeId: 's_ch1_trap',
    curveOffset: [0, 3, -1],
  },
  {
    id: 'rel_kat_mattia',
    fromId: 'kat',
    toId: 'mattia',
    type: 'romance',
    title: {
      en: 'Desperate Escape for Their Family',
      es: 'Fuga Desesperada por su Familia',
    },
    summary: {
      en: 'Mattia betrays boss Giorgio Gallo to flee with Kat and their baby.',
      es: 'Mattia traiciona a su jefe Giorgio Gallo para poder escapar con Kat y su bebé.',
    },
    story: {
      en: "Engaged and living in luxury funded by Giorgio Gallo. Expecting a baby, Mattia steals Gallo's statue and hard drive to buy their freedom, pulling Lucia and Jason into the crossfire. In VC Baby, Kat gives birth while held captive.",
      es: 'Prometidos rodeados de lujo financiado por Giorgio Gallo. Al esperar un hijo, Mattia decide robar la estatua y el disco duro de Gallo para comprar su libertad, arrastrando a Lucia y Jason al centro de la tormenta. En VC Baby, Kat da a luz mientras están cautivos.',
    },
    keyEvents: [
      {
        en: 'Ch. 1: Party and facade of wealth in Day Release',
        es: 'Cap. 1: Fiesta y fachada de riqueza en Day Release',
      },
      {
        en: "Ch. 5: Kat's childbirth & moral choice in VC Baby",
        es: 'Cap. 5: Parto de Kat y decisión moral en VC Baby',
      },
    ],
    chapters: { en: 'Ch. 1 & Ch. 5', es: 'Cap. 1 y Cap. 5' },
    pivotStoryNodeId: 's_ch5_orca',
    curveOffset: [2, 2, -2],
  },
  {
    id: 'rel_jason_mattia',
    fromId: 'jason',
    toId: 'mattia',
    type: 'betrayal',
    title: {
      en: 'The Visitor Center Setup',
      es: 'La Trampa del Visitor Center',
    },
    summary: {
      en: 'Mattia offers $10,000 for a pickup that triggers the police ambush.',
      es: 'Mattia les ofrece $10,000 por recoger una bolsa que desata la emboscada policial.',
    },
    story: {
      en: "In Tourist Trap, Mattia hires Jason and Lucia to collect a bag in Grassrivers without warning them it contains Giorgio Gallo's drive or that Méndez is waiting. Jason is shot and loses his home, though by Ch. 4–5 they learn Mattia acted out of family desperation.",
      es: 'En Tourist Trap, Mattia contrata a Jason y Lucia para recoger una bolsa en Grassrivers sin advertirles que contiene el disco duro de Giorgio Gallo y que Méndez está al acecho. Aunque Jason resulta herido y pierden su casa, en el Cap. 4–5 comprenden que Mattia actuó por desesperación familiar.',
    },
    keyEvents: [
      {
        en: 'Ch. 1: $10,000 pickup job in Tourist Trap',
        es: 'Cap. 1: Encargo de $10,000 en Tourist Trap',
      },
      {
        en: 'Ch. 4: Unloaded-gun loyalty test in Starting From Zero',
        es: 'Cap. 4: Prueba de lealtad con pistola descargada en Starting From Zero',
      },
      {
        en: 'Ch. 5: Help or refuse Mattia during VC Baby',
        es: 'Cap. 5: Ayudar o rechazar a Mattia durante VC Baby',
      },
    ],
    chapters: { en: 'Ch. 1, Ch. 4 & Ch. 5', es: 'Cap. 1, Cap. 4 y Cap. 5' },
    pivotStoryNodeId: 's_ch1_trap',
    curveOffset: [-1, 3.8, -3],
  },
  {
    id: 'rel_lucia_vicki',
    fromId: 'lucia',
    toId: 'vicki',
    type: 'alliance',
    title: {
      en: 'Survival at Starlet Motel',
      es: 'Supervivencia en el Starlet Motel',
    },
    summary: {
      en: 'Vicki aids Lucia in Port Gellhorn and plans the Delights Cabaret stickup.',
      es: 'Vicki apoya a Lucia en Port Gellhorn y planifica el golpe al Delights Cabaret.',
    },
    story: {
      en: 'While Jason recovers from his gunshot wound, Vicki becomes Lucia’s key ally in Port Gellhorn, helping hunt down painkillers and pitching the Delights club robbery (Afternoon Delight) to raise the $15,000 needed to move to Vice City.',
      es: 'Mientras Jason se recupera de su herida de bala, Vicki se convierte en la aliada clave de Lucia en Port Gellhorn. Juntas buscan analgésicos y asaltan el club Delights (Afternoon Delight) para juntar los $15,000 necesarios para huir a Vice City.',
    },
    keyEvents: [
      {
        en: "Ch. 2: Girls' Trip searching for painkillers",
        es: "Cap. 2: Girls' Trip en busca de analgésicos",
      },
      {
        en: 'Ch. 2: Delights Cabaret heist in Afternoon Delight',
        es: 'Cap. 2: Atraco al club Delights en Afternoon Delight',
      },
    ],
    chapters: { en: 'Chapter 2', es: 'Capítulo 2' },
    pivotStoryNodeId: 's_ch2_motel',
    curveOffset: [-2.5, -2.5, 0],
  },
  {
    id: 'rel_lucia_moses',
    fromId: 'lucia',
    toId: 'moses',
    type: 'mentorship',
    title: {
      en: 'Auto Theft School',
      es: 'Escuela de Robo Automotriz',
    },
    summary: {
      en: 'Moses trains Lucia in boosting cars and fences her haul in Port Gellhorn.',
      es: 'Moses entrena a Lucia en el robo de vehículos y compra su botín en Port Gellhorn.',
    },
    story: {
      en: 'Local mechanic and fence who supplies Lucia with slim jim tools and contacts to boost high-value cars for quick cash while Jason recovers at the motel.',
      es: 'Mecánico y receptador local que proporciona a Lucia las herramientas (slim jim) y contactos para robar coches de alto valor y reunir efectivo rápido mientras Jason convalece en el motel.',
    },
    keyEvents: [
      {
        en: 'Ch. 2: Moses mission (slim jim tools)',
        es: 'Cap. 2: Misión Moses (herramientas de robo)',
      },
      {
        en: 'Ch. 2: Vehicle boosting in Daily Driver',
        es: 'Cap. 2: Robo de vehículos en Daily Driver',
      },
    ],
    chapters: { en: 'Chapter 2', es: 'Capítulo 2' },
    pivotStoryNodeId: 's_ch2_motel',
    curveOffset: [-2, -4, 1],
  },
  {
    id: 'rel_lucia_dunk',
    fromId: 'lucia',
    toId: 'dunk',
    type: 'alliance',
    title: {
      en: 'Clandestine Medical Rescue',
      es: 'Rescate Médico Clandestino',
    },
    summary: {
      en: 'Dunk helps Lucia score vital painkillers to save Jason.',
      es: 'Dunk ayuda a Lucia a conseguir analgésicos vitales para salvar a Jason.',
    },
    story: {
      en: 'With police hunting the pair after the ambulance escape, hospitals are off-limits. Dunk connects Lucia to Dr. Bill’s underground supply in Slam Dunk, stabilizing Jason.',
      es: 'Con la policía buscando a la pareja tras la fuga de la ambulancia, no pueden acudir a hospitales. Dunk conecta a Lucia con el suministro clandestino del Dr. Bill en Slam Dunk, estabilizando a Jason.',
    },
    keyEvents: [
      {
        en: 'Ch. 2: Slam Dunk operation to secure painkillers',
        es: 'Cap. 2: Operación Slam Dunk para obtener analgésicos',
      },
    ],
    chapters: { en: 'Chapter 2', es: 'Capítulo 2' },
    pivotStoryNodeId: 's_ch2_motel',
    curveOffset: [0, 3, -2],
  },
  {
    id: 'rel_jason_drequan',
    fromId: 'jason',
    toId: 'drequan',
    type: 'alliance',
    title: {
      en: 'Childhood Friends in Vice City',
      es: 'Amigos de Infancia en Vice City',
    },
    summary: {
      en: "Dre'Quan welcomes the duo to Vice City and introduces them to Boobie Ike.",
      es: "Dre'Quan recibe a la pareja al llegar a Vice City y los introduce con Boobie Ike.",
    },
    story: {
      en: "Old friends reunited in Chapter 3 after Jason and Lucia flee Port Gellhorn. Dre'Quan opens the doors to Only Raw Records and Vice City nightlife, trusting them with artist protection and clashes against Dante Fresh.",
      es: "Viejos amigos que se reencuentran en el Capítulo 3 cuando Jason y Lucia huyen de Port Gellhorn. Dre'Quan les abre las puertas de Only Raw Records y de la escena nocturna de Vice City, confiándoles la seguridad de sus artistas y enfrentamientos contra Dante Fresh.",
    },
    keyEvents: [
      {
        en: 'Ch. 3: Vice City arrival & Only Raw alliance',
        es: 'Cap. 3: Recepción en Vice City y alianza con Only Raw',
      },
      {
        en: "Ch. 4: Infiltrating Dante Fresh's mansion (Fresh Evidence)",
        es: 'Cap. 4: Infiltración en la mansión de Dante Fresh (Fresh Evidence)',
      },
    ],
    chapters: { en: 'Ch. 3 & Ch. 4', es: 'Cap. 3 y Cap. 4' },
    pivotStoryNodeId: 's_ch3_vc',
    curveOffset: [0, 4.5, 2],
  },
  {
    id: 'rel_drequan_boobie',
    fromId: 'drequan',
    toId: 'boobie',
    type: 'alliance',
    title: {
      en: 'Only Raw Records Empire',
      es: 'Imperio de Only Raw Records',
    },
    summary: {
      en: "Partners in the record label and Vice City's nightlife control.",
      es: 'Socios en el sello discográfico y en el control nocturno de Vice City.',
    },
    story: {
      en: "Boobie Ike brings real-estate muscle, clubs like Jack of Hearts, and street networks; Dre'Quan leads Only Raw Records' music talent. Together they task Jason and Lucia with collections, drug pickups, and cultural expansion.",
      es: "Boobie Ike aporta capital inmobiliario, clubes como Jack of Hearts y redes callejeras; Dre'Quan dirige el talento musical de Only Raw Records. Juntos utilizan a Jason y Lucia para cobros, narcotráfico y expansión cultural.",
    },
    keyEvents: [
      {
        en: 'Ch. 3: Bayside condo lodging (Boobie Time, Bricked Up)',
        es: 'Cap. 3: Alojamiento en Bayside (Boobie Time, Bricked Up)',
      },
      {
        en: 'Ch. 3: Joint expansion of the record label',
        es: 'Cap. 3: Impulso conjunto al sello discográfico',
      },
    ],
    chapters: { en: 'Chapter 3', es: 'Capítulo 3' },
    pivotStoryNodeId: 's_ch3_vc',
    curveOffset: [1, 2.2, 1.5],
  },
  {
    id: 'rel_drequan_realdimez',
    fromId: 'drequan',
    toId: 'realdimez',
    type: 'mentorship',
    title: {
      en: 'Launch to Viral Stardom',
      es: 'Lanzamiento al Estrellato Viral',
    },
    summary: {
      en: "Dre'Quan bets Only Raw's future on Bae-Luxe and Roxy's success.",
      es: "Dre'Quan apuesta el futuro de Only Raw al éxito de Bae-Luxe y Roxy.",
    },
    story: {
      en: "Signed by Dre'Quan, Real Dimez are the musical face of the label. Jason and Lucia guard their shoots and VYB concerts while settling violent music-industry feuds to protect the label's investment.",
      es: "Firmadas por Dre'Quan, Real Dimez son el rostro musical del sello. Jason y Lucia escoltan sus videos, conciertos en VYB y resuelven disputas violentas de la industria para proteger la inversión del sello.",
    },
    keyEvents: [
      { en: 'Ch. 3: Top Billing & Cooties', es: 'Cap. 3: Top Billing y Cooties' },
      {
        en: "Ch. 4: VYB concert & Dante Fresh's blackmail",
        es: 'Cap. 4: Concierto en VYB y chantaje de Dante Fresh',
      },
    ],
    chapters: { en: 'Ch. 3 & Ch. 4', es: 'Cap. 3 y Cap. 4' },
    pivotStoryNodeId: 's_ch3_vc',
    curveOffset: [-1, 2, -1],
  },
  {
    id: 'rel_brian_raul',
    fromId: 'brian',
    toId: 'raul',
    type: 'alliance',
    title: {
      en: 'Old High-Level Contacts',
      es: 'Viejos Contactos de Alto Nivel',
    },
    summary: {
      en: 'Brian introduces Jason and Lucia to Raul during Meet the Heders.',
      es: 'Brian presenta a Jason y Lucia con Raul en Meet the Heders.',
    },
    story: {
      en: 'Longtime criminal associates across Leonida. When Jason and Lucia need to crack the mystery of the statue and hard drive in Ch. 3, Brian arranges a Vice City dinner to pass the torch to Raul Bautista.',
      es: 'Antiguos socios criminales en Leonida. Cuando Jason y Lucia necesitan descifrar la estatua y el disco duro en el Cap. 3, Brian organiza una cena en Vice City para pasarle la antorcha a Raul Bautista.',
    },
    keyEvents: [
      {
        en: 'Ch. 3: Meet the Heders dinner in Vice City',
        es: 'Cap. 3: Cena Meet the Heders en Vice City',
      },
    ],
    chapters: { en: 'Chapter 3', es: 'Capítulo 3' },
    pivotStoryNodeId: 's_ch3_vc',
    curveOffset: [0, -3.5, 4],
  },
  {
    id: 'rel_jason_raul',
    fromId: 'jason',
    toId: 'raul',
    type: 'mentorship',
    title: {
      en: 'From Apprenticeship to Mercy Shot',
      es: 'Del Aprendizaje al Tiro de Piedad',
    },
    summary: {
      en: 'Raul turns the couple into elite heist pros before being tortured by Méndez.',
      es: 'Raul convierte a la pareja en atracadores de élite antes de ser torturado por Méndez.',
    },
    story: {
      en: "After testing their nerve in Ch. 3, Raul folds Jason and Lucia into the Sinfrontera National Bank job and the VCIA Takedown. Following Valentina's betrayal, Jason finds Raul fatally tortured by Méndez and mercy-kills him in Sunset.",
      es: 'Tras poner a prueba su temple en el Cap. 3, Raul integra a Jason y Lucia en el histórico robo al Sinfrontera National Bank y en el asalto al aeropuerto VCIA. Tras la traición de Valentina, Jason encuentra a Raul moribundo bajo tortura de Méndez y le da muerte por piedad en Sunset.',
    },
    keyEvents: [
      {
        en: 'Ch. 3: Initial tests & The Cartel Heist',
        es: 'Cap. 3: Pruebas iniciales y The Cartel Heist',
      },
      {
        en: 'Ch. 4: VCIA Takedown & failed drive auction',
        es: 'Cap. 4: VCIA Takedown y subasta fallida del disco',
      },
      {
        en: "Ch. 4: Mercy killing of Raul by Jason's hand (Sunset)",
        es: 'Cap. 4: Muerte de Raul por piedad en manos de Jason (Sunset)',
      },
    ],
    chapters: { en: 'Ch. 3 & Ch. 4', es: 'Cap. 3 y Cap. 4' },
    pivotStoryNodeId: 's_ch4_pnr',
    curveOffset: [-2, -5.5, 3],
  },
  {
    id: 'rel_raul_andrea',
    fromId: 'raul',
    toId: 'andrea',
    type: 'alliance',
    title: {
      en: 'Veteran Heist Core',
      es: 'Núcleo Veterano de Atracadores',
    },
    summary: {
      en: 'Andrea executes the big scores alongside Raul and secures the drive after his fall.',
      es: 'Andrea ejecuta los golpes junto a Raul y resguarda el disco tras su caída.',
    },
    story: {
      en: "Raul's trusted lieutenant. She helps pull off the Sinfrontera bank heist, orchestrates setups against Kordell's gang, and gets the encrypted drive to Jason and Lucia at the end of Ch. 4.",
      es: 'Lugarteniente de plena confianza en la banda de Raul. Participa en el banco Sinfrontera, orquesta montajes contra la banda de Kordell y logra entregar el disco duro encriptado a Jason y Lucia al final del Capítulo 4.',
    },
    keyEvents: [
      { en: 'Ch. 3: The Cartel Heist', es: 'Cap. 3: The Cartel Heist' },
      {
        en: 'Ch. 4: Sabotage against Raina & hard drive handoff after VCIA Takedown',
        es: 'Cap. 4: Sabotaje contra Raina y entrega del disco duro tras VCIA Takedown',
      },
    ],
    chapters: { en: 'Ch. 3 & Ch. 4', es: 'Cap. 3 y Cap. 4' },
    pivotStoryNodeId: 's_ch4_vcia',
    curveOffset: [1.5, -1.5, 1.5],
  },
  {
    id: 'rel_raul_karim',
    fromId: 'raul',
    toId: 'karim',
    type: 'alliance',
    title: {
      en: 'Criminal Tech Until the End',
      es: 'Ingeniería Criminal hasta el Final',
    },
    summary: {
      en: 'Karim cracks drive clues via drone before dying at the airport.',
      es: 'Karim descifra pistas del disco con drones antes de morir en el aeropuerto.',
    },
    story: {
      en: "Raul's explosives and tech specialist. Together with Jason he uncovers the link between the hard drive and Senator Camila Fuentes, falling in battle covering their escape in VCIA Takedown.",
      es: 'Especialista en explosivos y tecnología de Raul. Descubre junto a Jason el vínculo del disco duro con la senadora Camila Fuentes y cae abatido cubriendo el escape en el VCIA Takedown.',
    },
    keyEvents: [
      {
        en: 'Ch. 3: Explosives in The Cartel Heist',
        es: 'Cap. 3: Explosivos en The Cartel Heist',
      },
      {
        en: 'Ch. 4: Drone surveillance & death in VCIA Takedown',
        es: 'Cap. 4: Vigilancia con drones y muerte en VCIA Takedown',
      },
    ],
    chapters: { en: 'Ch. 3 & Ch. 4', es: 'Cap. 3 y Cap. 4' },
    pivotStoryNodeId: 's_ch4_vcia',
    curveOffset: [-1.5, -2, -1.5],
  },
  {
    id: 'rel_raul_nicole',
    fromId: 'raul',
    toId: 'nicole',
    type: 'alliance',
    title: {
      en: 'Inside Access to Sinfrontera',
      es: 'Acceso Interno a Sinfrontera',
    },
    summary: {
      en: 'Nicole unlocks Sinfrontera National Bank for The Cartel Heist.',
      es: 'Nicole abre las puertas del Sinfrontera National Bank para The Cartel Heist.',
    },
    story: {
      en: 'Bank security insider recruited by Raul in Chapter 3. Her survival during the vault robbery depends on whether the player collects the haul before the alarm sounds.',
      es: 'Experta en seguridad bancaria reclutada por Raul en el Capítulo 3. Su destino durante el asalto a la bóveda depende de si el jugador logra recoger el botín antes de que salte la alarma.',
    },
    keyEvents: [
      {
        en: 'Ch. 3: Security Expert, Safe Word & The Cartel Heist',
        es: 'Cap. 3: Security Expert, Safe Word y The Cartel Heist',
      },
    ],
    chapters: { en: 'Chapter 3', es: 'Capítulo 3' },
    pivotStoryNodeId: 's_ch3_vc',
    curveOffset: [0, -2, 2],
  },
  {
    id: 'rel_raul_valentina',
    fromId: 'raul',
    toId: 'valentina',
    type: 'betrayal',
    title: {
      en: 'The Lawyer Who Sold Out the Crew',
      es: 'La Abogada que Vendió a la Banda',
    },
    summary: {
      en: 'Valentina launders their fortune in Ch. 4 but turns Raul over to Captain Méndez.',
      es: 'Valentina lava su fortuna en el Cap. 4 pero delata a Raul ante el capitán Méndez.',
    },
    story: {
      en: "Raul's legal partner who places Jason and Lucia in Y Hotel Suite 701. Yet when Raul tries to auction Giorgio Gallo's explosive intel, Valentina cuts a deal with Captain Méndez and delivers Raul to fatal torture.",
      es: 'Socia legal de Raul que instala a Jason y Lucia en la Suite 701 del Y Hotel. Sin embargo, cuando Raul intenta subastar la información explosiva de Giorgio Gallo, Valentina negocia con el capitán Méndez y entrega a Raul a una tortura fatal.',
    },
    keyEvents: [
      {
        en: 'Ch. 4: Money laundering & Y Hotel suite lodging',
        es: 'Cap. 4: Lavado de dinero y alojamiento en Y Hotel',
      },
      {
        en: 'Ch. 4: Fatal betrayal handing Raul to Méndez (Sunset)',
        es: 'Cap. 4: Traición mortal entregando a Raul a Méndez (Sunset)',
      },
    ],
    chapters: { en: 'Chapter 4', es: 'Capítulo 4' },
    pivotStoryNodeId: 's_ch4_pnr',
    curveOffset: [2, 2, -2],
  },
  {
    id: 'rel_raul_kordell',
    fromId: 'raul',
    toId: 'kordell',
    type: 'betrayal',
    title: {
      en: 'Mentor & Protégé at War',
      es: 'Mentor y Protegido en Guerra',
    },
    summary: {
      en: 'Kordell tried to double-cross Raul in the past; Raul sends Lucia to rob him blind.',
      es: 'Kordell intentó estafar a Raul en el pasado; Raul responde infiltrando a Lucia para robarle.',
    },
    story: {
      en: "Kordell Grant learned the ropes from Raul before trying to swindle him. In retaliation, Raul dispatches Lucia to earn the trust of Kordell's bodybuilding crew and swap the cash at Vice City International Airport.",
      es: 'Kordell Grant aprendió de Raul antes de traicionarlo. En venganza, Raul envía a Lucia a ganarse la confianza de la banda de fisicoculturistas de Kordell para dar el cambiazo al dinero en el Aeropuerto Internacional de Vice City.',
    },
    keyEvents: [
      {
        en: 'Ch. 4: Planning the Ajax Gym infiltration',
        es: 'Cap. 4: Planificación de la infiltración en Ajax Gym',
      },
      {
        en: 'Ch. 4: Bloody showdown in VCIA Takedown',
        es: 'Cap. 4: Enfrentamiento sangriento en VCIA Takedown',
      },
    ],
    chapters: { en: 'Chapter 4', es: 'Capítulo 4' },
    pivotStoryNodeId: 's_ch4_vcia',
    curveOffset: [3, 1, 0],
  },
  {
    id: 'rel_lucia_kordell',
    fromId: 'lucia',
    toId: 'kordell',
    type: 'betrayal',
    title: {
      en: 'Deadly Infiltration at Ajax Gym',
      es: 'Infiltración Mortal en Ajax Gym',
    },
    summary: {
      en: 'Lucia feigns loyalty to Kordell and his crew before executing him at the airport.',
      es: 'Lucia finge lealtad a Kordell y su equipo antes de ejecutarlo en el aeropuerto.',
    },
    story: {
      en: "While Jason works undercover at the airport, Lucia trains with Nate Bozer and teams up with Cisco Delgado to blend into Kordell's gang (Making Gainz, Team Building). When the double-cross erupts in VCIA Takedown, Kordell captures Raul and Lucia kills Kordell.",
      es: 'Mientras Jason trabaja encubierto en el aeropuerto, Lucia entrena con Nate Bozer y colabora con Cisco Delgado para integrarse en la banda de Kordell (Making Gainz, Team Building). Al revelarse la trampa en VCIA Takedown, Kordell captura a Raul y Lucia mata a Kordell.',
    },
    keyEvents: [
      {
        en: 'Ch. 4: Training & infiltration (Making Gainz, Team Building)',
        es: 'Cap. 4: Entrenamiento e infiltración (Making Gainz, Team Building)',
      },
      {
        en: 'Ch. 4: Final duel in VCIA Takedown',
        es: 'Cap. 4: Duelo final en VCIA Takedown',
      },
    ],
    chapters: { en: 'Chapter 4', es: 'Capítulo 4' },
    pivotStoryNodeId: 's_ch4_vcia',
    curveOffset: [-3, 3, -3],
  },
  {
    id: 'rel_valentina_andres',
    fromId: 'valentina',
    toId: 'andres',
    type: 'alliance',
    title: {
      en: 'Security Detail at Megamundo',
      es: 'Blindaje en Megamundo',
    },
    summary: {
      en: 'Valentina connects Jason and Lucia with telenovela star Andrés de León.',
      es: 'Valentina conecta a Jason y Lucia con el astro de telenovelas Andrés de León.',
    },
    story: {
      en: "Through Valentina, the duo is hired to guard Andrés de León and COO Petra Navarro against armed attacks and his son Rafa's kidnapping, exposing security chief Gustavo Herrera as the mole in Child's Play.",
      es: "A través de Valentina, la pareja pasa a proteger a Andrés de León y a la ejecutiva Petra Navarro frente a ataques armados y el secuestro de su hijo Rafa, desenmascarando al jefe de seguridad Gustavo Herrera en Child's Play.",
    },
    keyEvents: [
      {
        en: 'Ch. 4: Party Hard at Megamundo headquarters',
        es: 'Cap. 4: Party Hard en la sede de Megamundo',
      },
      {
        en: "Ch. 4: Rescuing Rafa & killing mole Gustavo (Child's Play)",
        es: "Cap. 4: Rescate de Rafa y muerte del traidor Gustavo (Child's Play)",
      },
    ],
    chapters: { en: 'Chapter 4', es: 'Capítulo 4' },
    pivotStoryNodeId: 's_ch4_vcia',
    curveOffset: [2, -2, -1],
  },
  {
    id: 'rel_mattia_gallo',
    fromId: 'mattia',
    toId: 'gallo',
    type: 'betrayal',
    title: {
      en: 'The Encrypted Drive Theft',
      es: 'El Robo del Disco Encriptado',
    },
    summary: {
      en: "Mattia stole Gallo's statue and blackmail drive, igniting the entire campaign.",
      es: 'Mattia robó la estatua y el disco de chantaje de Gallo, desatando toda la campaña.',
    },
    story: {
      en: "A broker working for Giorgio Gallo who chose to flee before his child with Kat was born. Stealing the hard drive triggered Méndez's intervention, the Ch. 1 ambush, and Gallo's extortion in Tequesta Retreat.",
      es: 'Intermediario al servicio de Giorgio Gallo que decidió huir antes de que naciera su hijo con Kat. El robo del disco duro desencadenó la intervención de Méndez, el ataque en el Cap. 1 y el chantaje de Gallo en Tequesta Retreat.',
    },
    keyEvents: [
      {
        en: 'Ch. 1: Theft prior to the Visitor Center pickup',
        es: 'Cap. 1: Robo previo al Visitor Center',
      },
      {
        en: "Ch. 4–5: Mattia and Kat held captive in Gallo's penthouse",
        es: 'Cap. 4–5: Cautiverio de Mattia y Kat en el penthouse de Gallo',
      },
    ],
    chapters: { en: 'Ch. 1, Ch. 4 & Ch. 5', es: 'Cap. 1, Cap. 4 y Cap. 5' },
    pivotStoryNodeId: 's_ch4_pnr',
    curveOffset: [0, 3.5, 2],
  },
  {
    id: 'rel_gallo_niko',
    fromId: 'gallo',
    toId: 'niko',
    type: 'authority',
    title: {
      en: 'The $2 Billion Threat',
      es: 'La Amenaza de los $2,000 Millones',
    },
    summary: {
      en: 'Niko Bellic orders Giorgio Gallo to recover the lost shipment or pay with his life.',
      es: 'Niko Bellic exige a Giorgio Gallo recuperar el cargamento perdido o pagar con su vida.',
    },
    story: {
      en: "In Taking Liberties (Ch. 5), the iconic GTA IV protagonist appears as Giorgio Gallo's crime boss, making clear that if the Coast Guard cocaine haul isn't recovered, Gallo is a dead man—explaining his desperate ORCA operations.",
      es: 'En Taking Liberties (Cap. 5), el icónico protagonista de GTA IV aparece como el jefe criminal al que responde Giorgio Gallo, dejándole claro que si la cocaína de la Guardia Costera no vuelve, lo matará. Esta presión explica la desesperación de Gallo con las operaciones ORCA.',
    },
    keyEvents: [
      {
        en: "Ch. 5: Niko Bellic's visit & ultimatum in Taking Liberties",
        es: 'Cap. 5: Visita y ultimátum de Niko Bellic en Taking Liberties',
      },
    ],
    chapters: { en: 'Chapter 5', es: 'Capítulo 5' },
    pivotStoryNodeId: 's_ch5_orca',
    curveOffset: [1.5, 2.5, -1.5],
  },
  {
    id: 'rel_gallo_vinny',
    fromId: 'gallo',
    toId: 'vinny',
    type: 'authority',
    title: {
      en: 'ORCA Mercenary Squad',
      es: 'Escuadrón Mercenario ORCA',
    },
    summary: {
      en: "Vinny Capsik runs Gallo's naval and aerial recovery ops in Ch. 5.",
      es: 'Vinny Capsik ejecuta las operaciones navales y aéreas de Gallo en el Cap. 5.',
    },
    story: {
      en: "Ex-Navy SEAL leading the ORCA squad on Giorgio Gallo's payroll. Vinny directs Jason and Lucia through the chopper theft, dognapping Rocco, and raiding the Coast Guard in Operation Savage Glory.",
      es: 'Ex-Navy SEAL al mando del equipo ORCA bajo contrato de Giorgio Gallo. Vinny coordina a Jason y Lucia en el robo del helicóptero, el secuestro de Rocco y el asalto a la Guardia Costera en Operation Savage Glory.',
    },
    keyEvents: [
      {
        en: 'Ch. 5: Bird in the Hand & Doggie Bag',
        es: 'Cap. 5: Bird in the Hand y Doggie Bag',
      },
      {
        en: 'Ch. 5: Drug recovery in Operation Savage Glory',
        es: 'Cap. 5: Recuperación de droga en Operation Savage Glory',
      },
    ],
    chapters: { en: 'Chapter 5', es: 'Capítulo 5' },
    pivotStoryNodeId: 's_ch5_orca',
    curveOffset: [-1.5, 2, 1.5],
  },
  {
    id: 'rel_gallo_fuentes',
    fromId: 'gallo',
    toId: 'fuentes',
    type: 'authority',
    title: {
      en: 'Political Blackmail on the Hard Drive',
      es: 'Chantaje Político en el Disco Duro',
    },
    summary: {
      en: 'Gallo controls Senator Camila Fuentes using compromising videos.',
      es: 'Gallo controla a la senadora Camila Fuentes mediante videos comprometedores.',
    },
    story: {
      en: 'The hard drive changing hands since Chapter 1 holds compromising recordings (drug use and personal scandals) of Leonida State Senator Camila Fuentes, leveraged by Gallo to shield his shipping empire.',
      es: 'El disco duro que pasa de mano en mano desde el Capítulo 1 contiene grabaciones comprometedoras (drogas y escándalos personales) de la senadora estatal de Leonida Camila Fuentes, usadas por Gallo para blindar su imperio naviero.',
    },
    keyEvents: [
      {
        en: 'Ch. 4: Partial footage uncovered by Karim',
        es: 'Cap. 4: Descubrimiento parcial de archivos por Karim',
      },
      {
        en: 'Ch. 5: Blackmail leverage & motive for the final police raid',
        es: 'Cap. 5: Base del chantaje y motivo del asalto policial final',
      },
    ],
    chapters: { en: 'Ch. 4 – Ch. 5', es: 'Cap. 4 – Cap. 5' },
    pivotStoryNodeId: 's_ch4_pnr',
    curveOffset: [0, 3, -2],
  },
  {
    id: 'rel_gallo_mendez',
    fromId: 'gallo',
    toId: 'mendez',
    type: 'betrayal',
    title: {
      en: 'Double Betrayal for Power',
      es: 'Traición Doble por el Poder',
    },
    summary: {
      en: 'Both race for the hard drive until Gallo sells out the duo and Méndez storms the tower.',
      es: 'Ambos compiten por el disco duro hasta que Gallo entrega a la pareja y Méndez asalta la torre.',
    },
    story: {
      en: "After getting his cocaine back, Giorgio Gallo betrays Jason and Lucia to police to wash his hands clean. Meanwhile, Captain Méndez seeks the drive inside Gallo's tower (on the deal route) to secure a promotion and silence witnesses.",
      es: 'Tras recuperar su cocaína, Giorgio Gallo traiciona a Jason y Lucia entregándolos a la policía para quedarse limpio. Al mismo tiempo, el capitán Méndez intenta apoderarse del disco duro en la torre de Gallo (en la ruta del trato) para asegurar su ascenso y silenciar testigos.',
    },
    keyEvents: [
      {
        en: 'Ch. 5: Gallo tips off police after Operation Savage Glory',
        es: 'Cap. 5: Gallo entrega a Jason y Lucia tras Operation Savage Glory',
      },
      {
        en: "Ch. 5: Gallo's death & Méndez's assault on the tower or precinct",
        es: 'Cap. 5: Muerte de Gallo y asalto de Méndez a la torre o la comisaría',
      },
    ],
    chapters: { en: 'Chapter 5', es: 'Capítulo 5' },
    pivotStoryNodeId: 's_dec_deal',
    curveOffset: [4, 0, 2],
  },
  {
    id: 'rel_jason_mendez',
    fromId: 'jason',
    toId: 'mendez',
    type: 'betrayal',
    title: {
      en: 'Corrupt Manhunt & Supreme Choice',
      es: 'Cacería Corrupta y Decisión Suprema',
    },
    summary: {
      en: 'Méndez frames them in Ch. 1; in Protective Custody you choose whether to shoot or trust him.',
      es: 'Méndez los incrimina en el Cap. 1 y en Protective Custody decides si dispararle o confiar.',
    },
    story: {
      en: "Since the Tourist Trap ambush, Méndez hunts Jason and Lucia to erase witnesses and claim Gallo's drive. In Protective Custody, when Méndez is cornered by his van, pulling the trigger opens the Bridge Route; waiting to take his deal leads to the swamp or tower ambush.",
      es: 'Desde la emboscada de Tourist Trap, Méndez persigue a Jason y Lucia para borrar testigos y quedarse el disco de Gallo. En Protective Custody, cuando Méndez queda acorralado junto a su furgón, apretar el gatillo abre la Ruta del Puente; esperar y aceptar su trato lleva a la emboscada del pantano o la torre.',
    },
    keyEvents: [
      {
        en: 'Ch. 1: Ambush & shooting of Jason in Grassrivers',
        es: 'Cap. 1: Emboscada y disparo a Jason en Grassrivers',
      },
      {
        en: "Ch. 4: Torture of Raul Bautista after Valentina's tip-off",
        es: 'Cap. 4: Tortura de Raul Bautista tras la delación de Valentina',
      },
      {
        en: 'Ch. 5: KEY NODE in Protective Custody (Shoot vs Take Deal)',
        es: 'Cap. 5: NODO CLAVE en Protective Custody (Disparar vs Trato)',
      },
    ],
    chapters: { en: 'Ch. 1, Ch. 4 & Ch. 5', es: 'Cap. 1, Cap. 4 y Cap. 5' },
    pivotStoryNodeId: 's_ch5_custody',
    curveOffset: [2, -6, 4],
  },
  {
    id: 'rel_lucia_abe',
    fromId: 'lucia',
    toId: 'abe',
    type: 'alliance',
    title: {
      en: 'The Pardon Lawyer & the $2,000,000',
      es: 'El Abogado del Indulto y los $2,000,000',
    },
    summary: {
      en: "Abe shields BuckMe Family Savings and buys Jason's release in the best ending.",
      es: 'Abe protege BuckMe Family Savings y gestiona la libertad de Jason en el mejor final.',
    },
    story: {
      en: "Hired for $150,000 in Chapter 4, Abraham 'Abe' Gonzalez negotiates with prosecutors and protects deposits in BuckMe Family Savings from asset seizure. He even suggests Lucia turn Jason in (which she refuses), and if $2M was saved, buys Jason's freedom two years later.",
      es: 'Contratado por $150,000 en el Capítulo 4, Abraham "Abe" Gonzalez negocia con la fiscalía y blinda los fondos depositados en BuckMe Family Savings frente al embargo judicial. Llega a sugerir que Lucia entregue a Jason (lo que ella rechaza), y si ahorraron $2M, dos años después compra la excarcelación de Jason.',
    },
    keyEvents: [
      {
        en: "Ch. 4: Retained in Lawyer Up / Pay Abe's Fee",
        es: "Cap. 4: Contratación en Lawyer Up / Pay Abe's Fee",
      },
      {
        en: 'Ch. 5: Honest Abe & final Point of No Return warning in his office',
        es: 'Cap. 5: Honest Abe y aviso de Punto de No Retorno en su despacho',
      },
      {
        en: "Epilogues: Buying Jason's release ($2.5M) or delivering cash to Lorena",
        es: 'Epílogos: Liberación de Jason ($2.5M) o entrega de dinero a Lorena',
      },
    ],
    chapters: { en: 'Ch. 4, Ch. 5 & Epilogues', es: 'Cap. 4, Cap. 5 y Epílogos' },
    pivotStoryNodeId: 's_end_fresh',
    curveOffset: [-3, -5, -3],
  },
  {
    id: 'rel_abe_danica',
    fromId: 'abe',
    toId: 'danica',
    type: 'authority',
    title: {
      en: 'Asymmetric Immunity Deal',
      es: 'Negociación de Inmunidad Asimétrica',
    },
    summary: {
      en: 'Danica Howard grants a pardon only to Lucia, forcing an unavoidable sacrifice.',
      es: 'Danica Howard ofrece indulto solo para Lucia, obligando a un sacrificio inevitable.',
    },
    story: {
      en: "Abe negotiates with State Prosecutor Danica Howard to trade Gallo's hard drive for immunity. However, Howard only approves a pardon for Lucia due to accumulated criminal records, setting up the deadly dilemma at the bridge and tower.",
      es: 'Abe negocia con la fiscal estatal Danica Howard el intercambio del disco duro de Gallo por inmunidad. Sin embargo, Howard solo aprueba el perdón para Lucia debido a la ficha criminal y violencia acumulada, creando el dilema mortal del puente y la torre.',
    },
    keyEvents: [
      {
        en: 'Ch. 5: Immunity deal exclusive to Lucia',
        es: 'Cap. 5: Acuerdo de inmunidad exclusiva para Lucia',
      },
      {
        en: 'Epilogues: Pardon honored in Split Fate, Sacrifice & Rocco',
        es: 'Epílogos: Cumplimiento del perdón en Split Fate, Sacrifice y Rocco',
      },
    ],
    chapters: { en: 'Chapter 5', es: 'Capítulo 5' },
    pivotStoryNodeId: 's_ch5_custody',
    curveOffset: [0, -2.5, 2],
  },
  {
    id: 'rel_jason_rocco',
    fromId: 'jason',
    toId: 'rocco',
    type: 'alliance',
    title: {
      en: 'Fugitives in the Dark',
      es: 'Fugitivos en la Oscuridad',
    },
    summary: {
      en: 'The Coast Guard sniffer dog rides with Jason in the secret breakup ending.',
      es: 'El perro de la Guardia Costera acompaña a Jason en el final secreto de ruptura.',
    },
    story: {
      en: 'Rocco was dognapped by Lucia and Vinny in Doggie Bag to track cocaine. If the couple enters Chapter 5 broken up (Level 1) with a Professional profile and at least $500k saved, Jason flees Vice City as a fugitive accompanied only by Rocco after leaving cash on Lucia’s porch.',
      es: 'Rocco fue secuestrado por Lucia y Vinny en Doggie Bag para rastrear droga. Si la pareja llega al Capítulo 5 con relación rota (Nivel 1), perfil Professional y al menos $500k ahorrados, Jason huye de Vice City acompañado únicamente por Rocco tras dejar una bolsa de dinero en el porche de Lucia.',
    },
    keyEvents: [
      {
        en: 'Ch. 5: Dognapping Rocco in Doggie Bag',
        es: 'Cap. 5: Secuestro de Rocco en Doggie Bag',
      },
      {
        en: 'Secret Ending: Nighttime escape in Jason Escapes with Rocco',
        es: 'Final Secreto: Escape nocturno en Jason Escapes with Rocco',
      },
    ],
    chapters: { en: 'Ch. 5 & Secret Ending', es: 'Cap. 5 y Final Secreto' },
    pivotStoryNodeId: 's_end_rocco',
    curveOffset: [2, -4, 4],
  },
  {
    id: 'rel_cal_fuentes',
    fromId: 'cal',
    toId: 'fuentes',
    type: 'betrayal',
    title: {
      en: 'The Post-Credits Revelation',
      es: 'La Revelación Poscréditos',
    },
    summary: {
      en: "Cal decrypts Gallo's drive on his dock and uncovers Fuentes's corrupt web.",
      es: 'Cal desencripta el disco de Gallo en su muelle y descubre la red corrupta de Fuentes.',
    },
    story: {
      en: "Although Cal never meets the senator face to face, in the post-credits scene (featured in every ending except The Swamp) he finishes decrypting his copy of Gallo's drive on his laptop and stares in shock at files implicating Camila Fuentes and state police.",
      es: 'Aunque Cal nunca trata cara a cara con la senadora, en la escena poscréditos (presente en casi todos los finales salvo The Swamp) termina de desencriptar la copia del disco duro en su portátil y observa atónito los archivos que implican a Camila Fuentes y a la policía estatal.',
    },
    keyEvents: [
      {
        en: 'Post-Credits Scene: Final decryption on the Keys dock',
        es: 'Escena Poscréditos: Desencriptación final en el muelle de los Cayos',
      },
    ],
    chapters: { en: 'Post-Credits Scene', es: 'Escena Poscréditos' },
    pivotStoryNodeId: 's_epilogue_cal',
    curveOffset: [0, 7, -4],
  },
];

export const STORY_NODES: StoryNode[] = [
  {
    id: 's_prologue',
    title: {
      en: 'START · Prologue: The Stickup & Tomás',
      es: 'INICIO · Prólogo: El Robo y Tomás',
    },
    subtitle: {
      en: 'Vice City (Flashback) & Leonida Penitentiary',
      es: 'Vice City (Flashback) & Penitenciaría de Leonida',
    },
    chapter: { en: 'Prologue', es: 'Prólogo' },
    kind: 'start',
    description: {
      en: 'Jason and Lucia meet while boosting the same car in Vice City. After breaking up over money and getting fired from RydeMe, Lucia leaves baby Tomás at a diner for a quick robbery, gets arrested, and Jason learns in prison that he is a father.',
      es: 'Jason y Lucia se conocen robando el mismo coche en Vice City. Tras separarse por falta de dinero y ser despedida de RydeMe, Lucia deja a su bebé Tomás en un diner para cometer un asalto rápido, pero es arrestada. Jason descubre en prisión que es padre.',
    },
    fateTag: { en: 'STORY ORIGIN', es: 'ORIGEN DE LA HISTORIA' },
    position: [-58, 0, 0],
    characterIds: ['jason', 'lucia', 'tomas'],
    color: '#ffb347',
  },
  {
    id: 's_ch1_keys',
    title: {
      en: 'Ch. 1 · Just Like Paradise',
      es: 'Cap. 1 · Just Like Paradise',
    },
    subtitle: {
      en: "Key Lento · Brian Heder's Network",
      es: 'Key Lento · Red de Brian Heder',
    },
    chapter: { en: 'Chapter 1', es: 'Capítulo 1' },
    kind: 'chapter',
    description: {
      en: "Lucia is paroled with an ankle monitor and moves in with Jason in Key Lento. Donnie Carter's skimming triggers a war with the Kingfishers that ends in his death and forces Brian into retirement.",
      es: 'Lucia sale en libertad condicional con tobillera electrónica y se muda con Jason en Key Lento. Las sisas de Donnie Carter desatan una guerra con los Kingfishers que acaba con su vida y fuerza el retiro de Brian.',
    },
    position: [-43, 0.5, 0],
    characterIds: ['jason', 'lucia', 'brian', 'lori', 'cal', 'donnie'],
    color: '#00f0ff',
  },
  {
    id: 's_ch1_trap',
    title: {
      en: 'Ch. 1 · Tourist Trap (Ambush)',
      es: 'Cap. 1 · Tourist Trap (Emboscada)',
    },
    subtitle: {
      en: 'Grassrivers Visitor Center · Captain Méndez',
      es: 'Grassrivers Visitor Center · Capitán Méndez',
    },
    chapter: { en: 'Chapter 1', es: 'Capítulo 1' },
    kind: 'milestone',
    description: {
      en: "Desperate for cash, they accept $10,000 from Mattia Tauro (Kat's fiancé) to pick up a bag. Corrupt Captain Aldo Méndez murders fellow officers to hijack the haul and frame the couple. Jason is shot and Lucia breaks him out in an ambulance (Discharge Time).",
      es: 'Desesperados por dinero, aceptan $10,000 de Mattia Tauro (prometido de Kat) para recoger una bolsa. El capitán Aldo Méndez masacra a otros agentes para robar el botín e incriminarlos. Jason cae herido y Lucia lo rescata en ambulancia (Discharge Time).',
    },
    position: [-28, -0.5, 0],
    characterIds: ['jason', 'lucia', 'kat', 'mattia', 'mendez'],
    color: '#ff3355',
  },
  {
    id: 's_ch2_motel',
    title: { en: 'Ch. 2 · Paradise Lost', es: 'Cap. 2 · Paradise Lost' },
    subtitle: {
      en: 'Port Gellhorn · Starlet Motel',
      es: 'Port Gellhorn · Starlet Motel',
    },
    chapter: { en: 'Chapter 2', es: 'Capítulo 2' },
    kind: 'chapter',
    description: {
      en: 'On the run in Port Gellhorn while Jason heals. They discover a bronze statue and an encrypted hard drive inside the bag. Lucia scores painkillers with Dunk, learns car boosting from Moses, and robs Delights Cabaret with Vicki to raise $15,000.',
      es: 'Fugitivos en Port Gellhorn mientras Jason convalece. Descubren que la bolsa guarda una estatua de bronce y un disco duro encriptado. Lucia consigue analgésicos con Dunk, aprende a robar autos con Moses y asalta Delights Cabaret con Vicki para juntar $15,000.',
    },
    position: [-14, 0, 0],
    characterIds: ['lucia', 'jason', 'vicki', 'moses', 'dunk'],
    color: '#ffb347',
  },
  {
    id: 's_ch3_vc',
    title: {
      en: 'Ch. 3 · Vice City & The Cartel Heist',
      es: 'Cap. 3 · Vice City y The Cartel Heist',
    },
    subtitle: {
      en: 'Bayside, Only Raw & Sinfrontera National Bank',
      es: 'Bayside, Only Raw & Sinfrontera National Bank',
    },
    chapter: { en: 'Chapter 3', es: 'Capítulo 3' },
    kind: 'chapter',
    description: {
      en: "They partner with Dre'Quan Priest, Boobie Ike, and Real Dimez; Lucia shields her mother Mia from the M7 gang. Brian introduces them to Raul Bautista, whose crew (Andrea, Karim, and Nicole Park) pulls off the massive Sinfrontera National Bank heist.",
      es: "Se alían con Dre'Quan Priest, Boobie Ike y Real Dimez; Lucia protege a su madre Mia de la pandilla M7. Brian les presenta a Raul Bautista, con cuya banda (Andrea, Karim y Nicole Park) ejecutan el gran atraco al Sinfrontera National Bank.",
    },
    position: [1, 0.6, 0],
    characterIds: ['jason', 'lucia', 'drequan', 'boobie', 'realdimez', 'mia', 'raul', 'andrea', 'karim', 'nicole', 'brian'],
    color: '#b967ff',
  },
  {
    id: 's_ch4_vcia',
    title: {
      en: 'Ch. 4 · Vice City, Baby & VCIA Takedown',
      es: 'Cap. 4 · Vice City, Baby & VCIA Takedown',
    },
    subtitle: {
      en: 'Y Hotel Suite 701 & International Airport',
      es: 'Y Hotel Suite 701 & Aeropuerto Internacional',
    },
    chapter: { en: 'Chapter 4', es: 'Capítulo 4' },
    kind: 'chapter',
    description: {
      en: "They retain Abe Gonzalez and protect Andrés de León at Megamundo. Then the story splits: Lucia infiltrates Kordell Grant's crew while Jason works undercover at the airport with Karim and Andrea. During VCIA Takedown, Kordell dies, Karim falls, and the drive is revealed to belong to Giorgio Gallo.",
      es: 'Contratan a Abe Gonzalez y protegen a Andrés de León en Megamundo. Luego la campaña se bifurca: Lucia se infiltra con Kordell Grant mientras Jason vigila el aeropuerto con Karim y Andrea. En VCIA Takedown muere Kordell y cae Karim, revelándose que el disco pertenece a Giorgio Gallo.',
    },
    position: [15, -0.4, 0],
    characterIds: ['jason', 'lucia', 'abe', 'valentina', 'andres', 'kordell', 'raul', 'karim', 'andrea'],
    color: '#ff2e97',
  },
  {
    id: 's_ch4_pnr',
    title: {
      en: 'Point of No Return · Betrayal & Blackmail',
      es: 'Punto de No Retorno · Traición y Chantaje',
    },
    subtitle: {
      en: 'Sunset → Starting From Zero (Locks Y Hotel)',
      es: 'Sunset → Starting From Zero (Cierra Y Hotel)',
    },
    chapter: { en: 'Chapter 4 (PNR)', es: 'Capítulo 4 (PNR)' },
    kind: 'milestone',
    description: {
      en: 'Valentina sells Raul out to Méndez; Jason finds Raul tortured and puts him out of his misery. Their bank accounts freeze. Mattia leads them to Giorgio Gallo, who blackmails them into recovering his cocaine in exchange for a pardon.',
      es: 'Valentina delata a Raul ante Méndez; Jason encuentra a Raul torturado y lo remata por piedad. Sus cuentas corrientes se congelan. Mattia los lleva ante Giorgio Gallo, quien los chantajea para recuperar su cocaína a cambio de un perdón.',
    },
    requirements: [
      {
        en: 'Locks Suite 701 and chains 6–7 consecutive missions without free roam',
        es: 'Cierra Suite 701 y encadena 6–7 misiones sin mundo abierto',
      },
    ],
    position: [28, 0, 0],
    characterIds: ['jason', 'lucia', 'raul', 'valentina', 'mendez', 'mattia', 'gallo', 'fuentes'],
    color: '#ff3355',
  },
  {
    id: 's_ch5_orca',
    title: {
      en: 'Ch. 5 · ORCA Operations & Honest Abe',
      es: 'Cap. 5 · Operación ORCA y Honest Abe',
    },
    subtitle: {
      en: 'Pegassi Residences · Niko Bellic · BuckMe Savings',
      es: 'Pegassi Residences · Niko Bellic · BuckMe Savings',
    },
    chapter: { en: 'Chapter 5', es: 'Capítulo 5' },
    kind: 'chapter',
    description: {
      en: "They witness Niko Bellic's $2 billion ultimatum to Gallo. With Vinny Capsik (ORCA) they dognap Rocco, decide whether to help Kat and Mattia in VC Baby, and retrieve the drugs. Abe Gonzalez urges them to deposit funds into BuckMe Family Savings before the final Point of No Return.",
      es: 'Presencian el ultimátum de Niko Bellic ($2,000 millones) a Gallo. Junto a Vinny Capsik (ORCA) secuestran al perro Rocco, deciden si ayudar a Kat y Mattia en VC Baby y recuperan la droga. Abe Gonzalez pide depositar dinero en BuckMe Family Savings antes del Punto de No Retorno final.',
    },
    requirements: [
      {
        en: '$2,000,000 cap in BuckMe Family Savings shielded by Abe',
        es: 'Tope de $2,000,000 en BuckMe Family Savings protegido por Abe',
      },
    ],
    position: [40, 0.4, 0],
    characterIds: ['jason', 'lucia', 'gallo', 'niko', 'vinny', 'rocco', 'kat', 'mattia', 'abe', 'brian', 'cal'],
    color: '#00f0ff',
  },
  {
    id: 's_ch5_custody',
    title: {
      en: 'CRITICAL DECISION · Protective Custody',
      es: 'DECISIÓN CRÍTICA · Protective Custody',
    },
    subtitle: {
      en: 'Hamlet Police Precinct · Méndez Cornered',
      es: 'Comisaría de Hamlet · Méndez Acorralado',
    },
    chapter: { en: 'Chapter 5', es: 'Capítulo 5' },
    kind: 'decision',
    description: {
      en: 'Gallo sells them out to the cops; Danica Howard offers immunity ONLY to Lucia. That night Méndez storms the precinct and Lucia frees Jason. Cornering Méndez against his armored van (after checking for a Level 1 breakup), you decide the final branch.',
      es: 'Gallo los traiciona ante la policía; Danica Howard ofrece inmunidad SOLO a Lucia. Esa noche Méndez asalta la comisaría y Lucia libera a Jason. Al acorralar a Méndez junto a su camión blindado (y tras evaluar si hubo ruptura Nivel 1), decides el rumbo final.',
    },
    requirements: [
      {
        en: 'Press R2/RT: Shoot Méndez → Bridge Route',
        es: 'Apretar R2/RT: Disparar a Méndez → Ruta del Puente',
      },
      {
        en: 'Wait 10–60s & press X/A: Take Deal → Tower / Swamp Route',
        es: 'Esperar 10–60s y pulsar X/A: Aceptar Trato → Ruta de la Torre / Pantano',
      },
    ],
    position: [52, 0, 0],
    characterIds: ['jason', 'lucia', 'mendez', 'danica', 'abe'],
    color: '#ff2e97',
  },

  // --- BRANCH A: SHOOT MÉNDEZ (Y > 0) ---
  {
    id: 's_dec_shoot',
    title: {
      en: 'Shoot Méndez (Bridge Route)',
      es: 'Disparar a Méndez (Ruta del Puente)',
    },
    subtitle: {
      en: 'Execution of Méndez → Chase toward the Keys',
      es: 'Ejecución de Méndez → Persecución hacia los Cayos',
    },
    chapter: { en: 'Chapter 5', es: 'Capítulo 5' },
    kind: 'decision',
    description: {
      en: 'You execute Captain Méndez at the precinct. Jason and Lucia hijack a vehicle and flee south until helicopters and sheriff cars box them in on the Keys bridge. Color drains from the screen before the final choice.',
      es: 'Ejecutas al capitán Méndez en la comisaría. Jason y Lucia roban un vehículo y huyen hacia el sur hasta quedar acorralados por helicópteros y patrullas en el puente de los Cayos. El color se drena de la pantalla ante el último dilema.',
    },
    position: [64, 9.5, 5],
    characterIds: ['jason', 'lucia', 'mendez'],
    color: '#00f0ff',
  },
  {
    id: 's_dec_swim',
    title: {
      en: 'Bridge: "Swim for It" (Jump into Water)',
      es: 'Puente: "Swim for It" (Saltar al Agua)',
    },
    subtitle: {
      en: 'Survival Check · Evaluates Profile & $2M',
      es: 'Decisión de Supervivencia · Evalúa Perfil y $2M',
    },
    chapter: { en: 'The End of the Road', es: 'The End of the Road' },
    kind: 'decision',
    description: {
      en: 'They step out onto the bridge. If Criminal Profile is Professional (clean), they exit unarmed and Jason surrenders at the last second so Lucia can dive into the water; if Violent/Psycho/Irredeemable, Jason draws his gun.',
      es: 'Deciden salir del vehículo en el puente. Si el Perfil Criminal es Professional (limpio), salen desarmados y Jason se entrega en el último segundo para que Lucia salte al agua; si es Violento/Psycho/Irredeemable, Jason saca su arma.',
    },
    requirements: [
      {
        en: 'Checks: Criminal Profile (Professional vs Violent) + Savings ($2,000,000)',
        es: 'Evalúa: Perfil Criminal (Professional vs Violento) + Ahorros ($2,000,000)',
      },
    ],
    position: [75, 13.5, 9],
    characterIds: ['jason', 'lucia', 'abe'],
    color: '#00f0ff',
  },
  {
    id: 's_dec_nosurrender',
    title: {
      en: 'Bridge: "No Surrender"',
      es: 'Puente: "No Surrender" (Sin Rendición)',
    },
    subtitle: {
      en: 'Head-on charge against the police blockade',
      es: 'Carga frontal contra el bloqueo policial',
    },
    chapter: { en: 'The End of the Road', es: 'The End of the Road' },
    kind: 'decision',
    description: {
      en: 'Refusing any immunity that separates them, Jason and Lucia kiss inside the car and floor it straight into the police barricade while firing together.',
      es: 'Rechazan cualquier inmunidad que los separe. Jason y Lucia se besan dentro del coche y embisten directamente la barricada policial mientras abren fuego juntos.',
    },
    position: [75, 4.5, 11],
    characterIds: ['jason', 'lucia'],
    color: '#ff6b4a',
  },
  {
    id: 's_end_fresh',
    title: {
      en: 'ENDING 1 · "Two Years Later" (Fresh Start)',
      es: 'FINAL 1 · "Two Years Later" (Fresh Start)',
    },
    subtitle: {
      en: 'BEST CANON ENDING · Both Alive & Reunited',
      es: 'MEJOR FINAL CANÓNICO · Ambos Vivos y Reunidos',
    },
    chapter: { en: 'Epilogue · 2 Years Later', es: 'Epílogo · 2 Años Después' },
    kind: 'ending',
    fateTag: {
      en: 'BEST ENDING · FAMILY REUNITED',
      es: 'MEJOR FINAL · FAMILIA REUNIDA',
    },
    description: {
      en: "Jason exits unarmed and lets go of Lucia's hand on the bridge rail so she can swim to safety. Two years later, Lucia uses the $2,500,000 (Family Savings + interest) via Abe Gonzalez to buy Jason's release. They pick up Tomás and leave Leonida together.",
      es: 'Jason sale desarmado y suelta la mano de Lucia en la barandilla para entregarse mientras ella escapa nadando. Dos años después, Lucia usa los $2,500,000 (capital + intereses de Family Savings) con Abe Gonzalez para comprar la libertad de Jason. Recogen a Tomás y dejan Leonida juntos.',
    },
    requirements: [
      { en: 'Shoot Méndez + Swim for It', es: 'Disparar a Méndez + Swim for It' },
      { en: 'Relationship Level 4 (Hot Together)', es: 'Relación Nivel 4 (Hot Together)' },
      { en: 'Professional Criminal Profile', es: 'Perfil Criminal Professional' },
      { en: '$2,000,000 in BuckMe Family Savings', es: '$2,000,000 en BuckMe Family Savings' },
    ],
    outcomeSummary: {
      en: 'Jason: Free · Lucia: Free · Tomás: Reunited with both parents.',
      es: 'Jason: Libre · Lucia: Libre · Tomás: Reunido con ambos padres.',
    },
    position: [90, 19.5, 4],
    characterIds: ['jason', 'lucia', 'tomas', 'abe'],
    color: '#38ef7d',
  },
  {
    id: 's_end_split',
    title: {
      en: 'ENDING 2 · "Split Fate" (Jason Takes the Fall)',
      es: 'FINAL 2 · "Split Fate" (Jason Takes the Fall)',
    },
    subtitle: {
      en: 'BITTERSWEET ENDING · Lucia Free, Jason Imprisoned',
      es: 'FINAL AGRIDULCE · Lucia Libre, Jason en Prisión',
    },
    chapter: { en: 'Epilogue · Years Later', es: 'Epílogo · Años Después' },
    kind: 'ending',
    fateTag: {
      en: 'BITTERSWEET · SEPARATED BY BARS',
      es: 'AGRIDULCE · SEPARADOS POR REJAS',
    },
    description: {
      en: "Lucia swims away and takes Danica Howard's pardon, but without $2,000,000 in Family Savings she cannot buy Jason's release. She works at a diner raising Tomás in Liberty City; years later they visit an aging Jason behind prison glass.",
      es: 'Lucia escapa al agua y consigue el indulto de Danica Howard, pero al no reunir los $2,000,000 en Family Savings no puede comprar la libertad de Jason. Lucia trabaja en un diner y cría sola a Tomás en Liberty City; años después visitan a un Jason envejecido tras el cristal.',
    },
    requirements: [
      { en: 'Shoot Méndez + Swim for It', es: 'Disparar a Méndez + Swim for It' },
      {
        en: 'Hot Together + Professional Profile',
        es: 'Relación Hot Together + Perfil Professional',
      },
      {
        en: 'Under $2,000,000 in Family Savings',
        es: 'Menos de $2,000,000 en Family Savings',
      },
    ],
    outcomeSummary: {
      en: 'Jason: Life in prison · Lucia: Free · Tomás: Raised by Lucia.',
      es: 'Jason: Cadena perpetua · Lucia: Libre · Tomás: Criado por Lucia.',
    },
    position: [90, 13.5, 12],
    characterIds: ['jason', 'lucia', 'tomas', 'danica'],
    color: '#ffb347',
  },
  {
    id: 's_end_deadfish',
    title: {
      en: 'ENDING 3 · "Failed Escape" (Dead Fish)',
      es: 'FINAL 3 · "Failed Escape" (Dead Fish)',
    },
    subtitle: {
      en: 'BRIDGE TRAGEDY · +$2M Variant with Abe',
      es: 'TRAGEDIA EN EL PUENTE · +Variante $2M con Abe',
    },
    chapter: { en: 'Epilogue', es: 'Epílogo' },
    kind: 'ending',
    fateTag: {
      en: 'BOTH KILLED ON THE BRIDGE',
      es: 'AMBOS MUEREN EN EL PUENTE',
    },
    description: {
      en: "Due to a Violent, Psycho, or Irredeemable Criminal Profile (or letting the prompt expire), Jason exits armed. Police open fire instantly, killing Jason on the asphalt and Lucia inside the car. Tomás is raised by Lucia's family (with $2M, Abe delivers a cash briefcase for a bigger home).",
      es: 'Debido a un Perfil Criminal Violent, Psycho o Irredeemable (o agotar el tiempo), Jason sale del coche empuñando su arma. La policía abre fuego de inmediato, abatiendo a Jason en el asfalto y a Lucia dentro del auto. Tomás queda con la familia de Lucia (si hay $2M, Abe entrega un maletín para darles una gran casa).',
    },
    requirements: [
      { en: 'Shoot Méndez + Swim for It', es: 'Disparar a Méndez + Swim for It' },
      {
        en: 'Violent / Psycho / Irredeemable Profile',
        es: 'Perfil Violent / Psycho / Irredeemable',
      },
      {
        en: '±$2,000,000 variant alters Tomás’s home with Lorena/Mia',
        es: 'Variante ±$2,000,000 altera el hogar de Tomás con Lorena/Mia',
      },
    ],
    outcomeSummary: {
      en: 'Jason: Killed · Lucia: Killed · Tomás: With Aunt Lorena (+$2M variant).',
      es: 'Jason: Muerto · Lucia: Muerta · Tomás: Con Tía Lorena (+$2M opcional).',
    },
    position: [90, 8, 17],
    characterIds: ['jason', 'lucia', 'tomas', 'lorena', 'mia', 'abe'],
    color: '#ff3355',
  },
  {
    id: 's_end_glory',
    title: {
      en: 'ENDING 4 · "No Surrender" (Blaze of Glory)',
      es: 'FINAL 4 · "No Surrender" (Blaze of Glory)',
    },
    subtitle: {
      en: 'BONNIE & CLYDE STYLE · +$2M Variant with Abe',
      es: 'ESTILO BONNIE & CLYDE · +Variante $2M con Abe',
    },
    chapter: { en: 'Epilogue', es: 'Epílogo' },
    kind: 'ending',
    fateTag: {
      en: 'BOTH KILLED TOGETHER IN COMBAT',
      es: 'AMBOS MUEREN JUNTOS EN COMBATE',
    },
    description: {
      en: "Jason rams the police blockade while Lucia shoots from the passenger seat. They die in a hail of bullets holding hands, refusing to live apart. Tomás grows up with Lucia's family with only a framed photo; if $2M was saved, Abe delivers the estate cash two years later.",
      es: 'Jason embiste el bloqueo policial mientras Lucia dispara. Mueren acribillados tomados de la mano, negándose a vivir separados. Tomás crece con la familia de Lucia sin conocer a sus padres, conservando solo una foto enmarcada; con $2M ahorrados, Abe entrega el fondo dos años después.',
    },
    requirements: [
      {
        en: 'Shoot Méndez + Choose No Surrender on bridge',
        es: 'Disparar a Méndez + Elegir No Surrender en el puente',
      },
      {
        en: '±$2,000,000 variant alters Tomás’s inheritance with Lorena',
        es: 'Variante ±$2,000,000 altera herencia de Tomás con Lorena',
      },
    ],
    outcomeSummary: {
      en: 'Jason: Killed · Lucia: Killed · Tomás: With Aunt Lorena (+$2M variant).',
      es: 'Jason: Muerto · Lucia: Muerta · Tomás: Con Tía Lorena (+$2M opcional).',
    },
    position: [90, 2, 11],
    characterIds: ['jason', 'lucia', 'tomas', 'lorena', 'abe'],
    color: '#ff6b4a',
  },

  // --- BRANCH B: TAKE MÉNDEZ'S DEAL (Y < 0) ---
  {
    id: 's_dec_deal',
    title: {
      en: "Take Méndez's Deal (Gallo's Tower)",
      es: 'Aceptar Trato de Méndez (Torre de Gallo)',
    },
    subtitle: {
      en: 'Wait 10–60s & press X/A · 40th Floor Assault',
      es: 'Esperar 10–60s y pulsar X/A · Asalto al Piso 40',
    },
    chapter: { en: 'Chapter 5', es: 'Capítulo 5' },
    kind: 'decision',
    description: {
      en: "You spare Méndez and agree to help recover the files from the 40th floor of Giorgio Gallo's tower. At the tower climax, your prior relationship state (Intact vs Level 1 Breakup) radically splits the outcome.",
      es: 'Perdonas la vida de Méndez aceptando ayudarlo a recuperar los archivos del piso 40 de la torre de Giorgio Gallo. Al llegar al clímax en la torre, el estado previo de la relación (Intacta vs Ruptura Nivel 1) divide radicalmente el desenlace.',
    },
    position: [64, -9.5, -5],
    characterIds: ['jason', 'lucia', 'mendez', 'gallo'],
    color: '#b967ff',
  },
  {
    id: 's_dec_intact',
    title: {
      en: 'Relationship Intact When Taking Deal',
      es: 'Relación Intacta al Aceptar el Trato',
    },
    subtitle: {
      en: 'No prior breakup · Fake police arrest',
      es: 'Sin ruptura previa · Falsa rendición policial',
    },
    chapter: { en: 'The End of the Road', es: 'The End of the Road' },
    kind: 'decision',
    description: {
      en: 'Coming down from the tower after honoring the deal with their romance intact, Méndez surrounds and cuffs them claiming it is "just for optics."',
      es: 'Al bajar de la torre tras cumplir el trato con la relación intacta, Méndez los rodea y los esposa fingiendo que es "solo por las apariencias" ante los medios.',
    },
    position: [75, -5.5, -10],
    characterIds: ['jason', 'lucia', 'mendez'],
    color: '#ff3355',
  },
  {
    id: 's_dec_breakup',
    title: {
      en: 'Active Breakup at the Tower (Level 1)',
      es: 'Ruptura Activa en la Torre (Nivel 1)',
    },
    subtitle: {
      en: 'SWAT Ambush · "Stay Down" / "Defend Jason" / Escape',
      es: 'Emboscada SWAT · "Stay Down" / "Defend Jason" / Huida',
    },
    chapter: { en: 'The End of the Road', es: 'The End of the Road' },
    kind: 'decision',
    description: {
      en: 'If the relationship fell to Level 1 (Running on Empty) and they broke up at the start of Protective Custody, the tower op ends in a SWAT ambush (or crane escape). Lucia picks Stay Down, Defend Jason, or lets Jason flee with Rocco.',
      es: 'Si la relación cayó a Nivel 1 (Running on Empty) y rompieron al inicio de Protective Custody, la operación en la torre termina en emboscada del SWAT (o huida en la grúa). Lucia decide entre Stay Down, Defend Jason o dejar escapar a Jason con Rocco.',
    },
    requirements: [
      {
        en: 'Relationship Level 1 (Running on Empty) & active breakup',
        es: 'Relación Nivel 1 (Running on Empty) y ruptura activa',
      },
    ],
    position: [75, -14.5, -7],
    characterIds: ['jason', 'lucia', 'danica', 'rocco'],
    color: '#ff2e97',
  },
  {
    id: 's_end_swamp',
    title: {
      en: 'ENDING 5 · "The Swamp" (Swamp Betrayal)',
      es: 'FINAL 5 · "The Swamp" (Traición del Pantano)',
    },
    subtitle: {
      en: 'WORST ENDING · Skips Cal Post-Credits Scene',
      es: 'PEOR FINAL · Sin Escena Poscréditos de Cal',
    },
    chapter: { en: 'Epilogue · Grassrivers', es: 'Epílogo · Grassrivers' },
    kind: 'ending',
    fateTag: {
      en: 'WORST ENDING · SWAMP EXECUTION',
      es: 'PEOR FINAL · EJECUCIÓN EN EL PANTANO',
    },
    description: {
      en: 'Méndez denies their final call to Tomás, drives them cuffed into the Grassrivers swamps, and executes them off-screen. The closing shot shows two skulls in the mud beside an alligator. Méndez gets promoted, and this is the only ending that omits Cal Hampton’s post-credits scene.',
      es: 'Méndez les niega despedirse de Tomás, los conduce esposados a los pantanos de Grassrivers y los ejecuta fuera de cámara. La toma final muestra dos cráneos en el lodo junto a un caimán. Méndez es ascendido y es el único final que omite la escena poscréditos de Cal Hampton.',
    },
    requirements: [
      {
        en: "Take Méndez's deal (wait 10–60s)",
        es: 'Aceptar trato de Méndez (esperar 10–60s)',
      },
      {
        en: 'Relationship intact (no breakup)',
        es: 'Relación intacta (sin ruptura)',
      },
    ],
    outcomeSummary: {
      en: 'Jason: Executed · Lucia: Executed · Méndez: Promoted · No post-credits.',
      es: 'Jason: Ejecutado · Lucia: Ejecutada · Méndez: Ascendido · Sin poscréditos.',
    },
    position: [90, -5, -15],
    characterIds: ['jason', 'lucia', 'mendez', 'tomas'],
    color: '#d90429',
  },
  {
    id: 's_end_sacrifice',
    title: {
      en: 'ENDING 6 · "The Sacrifice" (Stay Down)',
      es: 'FINAL 6 · "The Sacrifice" (Stay Down)',
    },
    subtitle: {
      en: 'Jason Dies, Lucia Survives · 3 Epilogue Variants',
      es: 'Jason Muere, Lucia Sobrevive · 3 Variantes de Epílogo',
    },
    chapter: { en: 'Epilogue', es: 'Epílogo' },
    kind: 'ending',
    fateTag: { en: "JASON'S SACRIFICE", es: 'SACRIFICIO DE JASON' },
    description: {
      en: "Knowing Danica Howard's deal covers only Lucia, Jason shoves her down and charges SWAT to draw fire, dying in a hail of bullets. Without $2M, Lucia leaves Tomás with Lorena out of guilt and returns to crime; with $2M and a clean profile, she builds a lawful home with her son.",
      es: 'Consciente de que el acuerdo de Danica Howard solo cubre a Lucia, Jason la empuja al suelo y sale armado para distraer al SWAT, cayendo acribillado. Sin $2M, Lucia abandona a Tomás con Lorena por culpa y vuelve al crimen; con $2M y perfil limpio, establece un hogar legítimo junto a su hijo.',
    },
    requirements: [
      {
        en: 'Active breakup + SWAT ambush at tower',
        es: 'Ruptura activa + Emboscada SWAT en la torre',
      },
      { en: 'Choose Stay Down (Square/X)', es: 'Elegir Stay Down (Cuadrado/X)' },
      {
        en: '±$2,000,000 & Profile determine if Lucia keeps Tomás',
        es: 'Variante ±$2,000,000 y Perfil definen si Lucia cría a Tomás',
      },
    ],
    outcomeSummary: {
      en: 'Jason: Killed · Lucia: Pardoned · Tomás: With Lucia (clean $2M) or Lorena.',
      es: 'Jason: Muerto · Lucia: Indultada · Tomás: Con Lucia ($2M limpio) o Lorena.',
    },
    position: [90, -11, -9],
    characterIds: ['jason', 'lucia', 'tomas', 'lorena', 'danica'],
    color: '#ff7b3a',
  },
  {
    id: 's_end_laststand',
    title: {
      en: 'ENDING 7 · "Tower Last Stand" (Defend Jason)',
      es: 'FINAL 7 · "Tower Last Stand" (Defend Jason)',
    },
    subtitle: {
      en: '5-Star Shootout · +$2M Variant with Abe',
      es: 'Tiroteo a 5 Estrellas · +Variante $2M con Abe',
    },
    chapter: { en: 'Epilogue', es: 'Epílogo' },
    kind: 'ending',
    fateTag: {
      en: 'BOTH KILLED AT THE TOWER',
      es: 'AMBOS MUEREN EN LA TORRE',
    },
    description: {
      en: "Lucia ignores Jason's plea, grabs her sidearm, and fights an unwinnable five-star SWAT siege to protect wounded Jason. Both are gunned down; Tomás is orphaned under Aunt Lorena's care (with Abe delivering $2M if saved).",
      es: 'Lucia desobedece la petición de Jason, toma su arma y enfrenta un tiroteo imposible a cinco estrellas contra todo el SWAT para proteger a Jason herido. Ambos caen abatidos; Tomás queda huérfano al cuidado de la tía Lorena (con fondo de Abe si hubo $2M).',
    },
    requirements: [
      {
        en: 'Active breakup + SWAT ambush at tower',
        es: 'Ruptura activa + Emboscada SWAT en la torre',
      },
      { en: 'Choose Defend Jason (R2/RT)', es: 'Elegir Defend Jason (R2/RT)' },
    ],
    outcomeSummary: {
      en: 'Jason: Killed · Lucia: Killed · Tomás: With Aunt Lorena (+$2M variant).',
      es: 'Jason: Muerto · Lucia: Muerta · Tomás: Con Tía Lorena (+$2M opcional).',
    },
    position: [90, -17, -14],
    characterIds: ['jason', 'lucia', 'tomas', 'lorena', 'abe'],
    color: '#ff3355',
  },
  {
    id: 's_end_rocco',
    title: {
      en: 'ENDING 8 · "Jason Escapes with Rocco"',
      es: 'FINAL 8 · "Jason Escapes with Rocco"',
    },
    subtitle: {
      en: 'SECRET BREAKUP ENDING · Both Alive Apart',
      es: 'FINAL SECRETO DE RUPTURA · Ambos Vivos Separados',
    },
    chapter: { en: 'Epilogue · Liberty City', es: 'Epílogo · Liberty City' },
    kind: 'ending',
    fateTag: {
      en: 'SECRET ENDING · ESCAPE WITH ROCCO',
      es: 'FINAL SECRETO · FUGA CON ROCCO',
    },
    description: {
      en: "Inside the crane cage they say goodbye: Jason flees Vice City as a fugitive with sniffer dog Rocco. Lucia earns Danica Howard's pardon and raises Tomás in Liberty City (in a much larger house if $2M was saved via Abe). One night Jason leaves a bag of cash on her porch and watches from afar before vanishing.",
      es: 'En la jaula de la grúa se despiden: Jason huye de Vice City como fugitivo acompañado del perro Rocco. Lucia obtiene el perdón de Danica Howard y cría a Tomás en Liberty City (en una gran casa si hubo $2M con Abe). Una noche Jason deja dinero en su porche y los observa desde las sombras antes de partir.',
    },
    requirements: [
      {
        en: 'Relationship Level 1 (Running on Empty) + Breakup in Protective Custody',
        es: 'Relación Nivel 1 (Running on Empty) + Romper en Protective Custody',
      },
      { en: 'Professional Criminal Profile', es: 'Perfil Criminal Professional' },
      {
        en: 'At least $500,000 ($2M for larger house) + Deal/Tower Route',
        es: 'Al menos $500,000 ($2M para casa grande) + Ruta del Trato/Torre',
      },
    ],
    outcomeSummary: {
      en: 'Jason: Fugitive with Rocco · Lucia & Tomás: Free in Liberty City.',
      es: 'Jason: Fugitivo con Rocco · Lucia y Tomás: Libres en Liberty City.',
    },
    position: [90, -22, 4],
    characterIds: ['jason', 'lucia', 'tomas', 'rocco', 'danica', 'abe', 'fuentes'],
    color: '#00f0ff',
  },

  // --- POST-CREDITS EPILOGUE ---
  {
    id: 's_epilogue_cal',
    title: {
      en: 'POST-CREDITS · The Decrypted Hard Drive',
      es: 'POSCRÉDITOS · El Disco Duro Desencriptado',
    },
    subtitle: {
      en: "Cal Hampton's Dock · Leonida Keys",
      es: 'Muelle de Cal Hampton · Cayos de Leonida',
    },
    chapter: { en: 'Post-Credits Scene', es: 'Escena Poscréditos' },
    kind: 'epilogue',
    fateTag: { en: 'CONSPIRACY EXPOSED', es: 'CONSPIRACIÓN REVELADA' },
    description: {
      en: "In every ending (except The Swamp), Cal Hampton sits on his dock at night watching his laptop finish decrypting the copy of Giorgio Gallo's hard drive. Seeing the files implicating Senator Camila Fuentes and state law enforcement, he freezes before the cut to black.",
      es: 'En todos los finales (excepto The Swamp), Cal Hampton aparece de noche en su muelle observando cómo termina de desencriptarse en su portátil la copia del disco duro de Giorgio Gallo. Al ver los archivos que implican a la senadora Camila Fuentes y a la policía estatal, queda helado antes del corte a negro.',
    },
    requirements: [
      {
        en: 'Plays in 7 of 8 endings (omitted in The Swamp)',
        es: 'Presente en 7 de los 8 finales (excluido en The Swamp)',
      },
    ],
    position: [106, 2, 2],
    characterIds: ['cal', 'fuentes', 'gallo'],
    color: '#f5e663',
  },
];

export const STORY_EDGES: StoryEdge[] = [
  { id: 'se_1', fromId: 's_prologue', toId: 's_ch1_keys' },
  { id: 'se_2', fromId: 's_ch1_keys', toId: 's_ch1_trap' },
  { id: 'se_3', fromId: 's_ch1_trap', toId: 's_ch2_motel' },
  { id: 'se_4', fromId: 's_ch2_motel', toId: 's_ch3_vc' },
  { id: 'se_5', fromId: 's_ch3_vc', toId: 's_ch4_vcia' },
  { id: 'se_6', fromId: 's_ch4_vcia', toId: 's_ch4_pnr' },
  { id: 'se_7', fromId: 's_ch4_pnr', toId: 's_ch5_orca' },
  { id: 'se_8', fromId: 's_ch5_orca', toId: 's_ch5_custody' },

  // Branch A: Shoot Méndez
  {
    id: 'se_9',
    fromId: 's_ch5_custody',
    toId: 's_dec_shoot',
    choiceLabel: {
      en: 'Shoot Méndez (R2/RT)',
      es: 'Disparar a Méndez (R2/RT)',
    },
  },
  {
    id: 'se_10',
    fromId: 's_dec_shoot',
    toId: 's_dec_swim',
    choiceLabel: {
      en: 'Swim for It (Triangle/Y)',
      es: 'Swim for It (Triángulo/Y)',
    },
  },
  {
    id: 'se_11',
    fromId: 's_dec_shoot',
    toId: 's_dec_nosurrender',
    choiceLabel: {
      en: 'No Surrender (R2/RT)',
      es: 'No Surrender (R2/RT)',
    },
  },
  {
    id: 'se_12',
    fromId: 's_dec_swim',
    toId: 's_end_fresh',
    choiceLabel: {
      en: 'Hot Together + Professional + $2M',
      es: 'Hot Together + Professional + $2M',
    },
  },
  {
    id: 'se_13',
    fromId: 's_dec_swim',
    toId: 's_end_split',
    choiceLabel: {
      en: 'Hot Together + Professional + <$2M',
      es: 'Hot Together + Professional + <$2M',
    },
  },
  {
    id: 'se_14',
    fromId: 's_dec_swim',
    toId: 's_end_deadfish',
    choiceLabel: {
      en: 'Violent / Irredeemable Profile',
      es: 'Perfil Violento / Irredeemable',
    },
  },
  {
    id: 'se_15',
    fromId: 's_dec_nosurrender',
    toId: 's_end_glory',
    choiceLabel: {
      en: 'Ram the police blockade',
      es: 'Embestir bloqueo policial',
    },
  },

  // Branch B: Take Méndez's Deal
  {
    id: 'se_16',
    fromId: 's_ch5_custody',
    toId: 's_dec_deal',
    choiceLabel: {
      en: 'Take Deal (Wait 10–60s, X/A)',
      es: 'Aceptar Trato (Esperar 10–60s, X/A)',
    },
  },
  {
    id: 'se_17',
    fromId: 's_dec_deal',
    toId: 's_dec_intact',
    choiceLabel: {
      en: 'Relationship Intact (no breakup)',
      es: 'Relación Intacta (sin ruptura)',
    },
  },
  {
    id: 'se_18',
    fromId: 's_dec_deal',
    toId: 's_dec_breakup',
    choiceLabel: {
      en: 'Active Breakup (Level 1)',
      es: 'Ruptura Activa (Nivel 1)',
    },
  },
  {
    id: 'se_19',
    fromId: 's_dec_intact',
    toId: 's_end_swamp',
    choiceLabel: {
      en: 'Ambush in Grassrivers',
      es: 'Emboscada en Grassrivers',
    },
  },
  {
    id: 'se_20',
    fromId: 's_dec_breakup',
    toId: 's_end_sacrifice',
    choiceLabel: {
      en: 'Stay Down (Square/X)',
      es: 'Stay Down (Cuadrado/X)',
    },
  },
  {
    id: 'se_21',
    fromId: 's_dec_breakup',
    toId: 's_end_laststand',
    choiceLabel: {
      en: 'Defend Jason (R2/RT)',
      es: 'Defend Jason (R2/RT)',
    },
  },
  {
    id: 'se_22',
    fromId: 's_dec_breakup',
    toId: 's_end_rocco',
    choiceLabel: {
      en: 'Professional + ≥$500k (Crane Escape)',
      es: 'Professional + ≥$500k (Fuga Grúa)',
    },
  },

  // Post-Credits (all except The Swamp)
  { id: 'se_23', fromId: 's_end_fresh', toId: 's_epilogue_cal' },
  { id: 'se_24', fromId: 's_end_split', toId: 's_epilogue_cal' },
  { id: 'se_25', fromId: 's_end_deadfish', toId: 's_epilogue_cal' },
  { id: 'se_26', fromId: 's_end_glory', toId: 's_epilogue_cal' },
  { id: 'se_27', fromId: 's_end_sacrifice', toId: 's_epilogue_cal' },
  { id: 'se_28', fromId: 's_end_laststand', toId: 's_epilogue_cal' },
  { id: 'se_29', fromId: 's_end_rocco', toId: 's_epilogue_cal' },
];
