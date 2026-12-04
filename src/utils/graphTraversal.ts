import { CHARACTERS, RELATIONSHIPS, STORY_EDGES, STORY_NODES } from '../data/gtaData';
import { SIDE_MISSIONS } from '../data/sideMissionsData';
import {
  CharacterNode,
  GameVariables,
  LocalizedText,
  RelationshipEdge,
  SelectionState,
  SideMissionNode,
  StoryEdge,
  StoryNode,
} from '../types/universe';

export interface HighlightResult {
  hasSelection: boolean;
  pivotStoryNodeIds: Set<string>;
  pastStoryNodeIds: Set<string>;
  pastStoryEdgeIds: Set<string>;
  futureStoryNodeIds: Set<string>;
  futureStoryEdgeIds: Set<string>;
  activeCharacterIds: Set<string>;
  activeRelationshipIds: Set<string>;
  activeSideMissionIds: Set<string>;
  activeSideLinkKeys: Set<string>;
  ancestorNodes: StoryNode[];
  descendantNodes: StoryNode[];
  reachableEndings: StoryNode[];
  nextOutgoingEdges: Array<{ edge: StoryEdge; target: StoryNode }>;
}

const charById = new Map<string, CharacterNode>(CHARACTERS.map((c) => [c.id, c]));
const relById = new Map<string, RelationshipEdge>(RELATIONSHIPS.map((r) => [r.id, r]));
const storyById = new Map<string, StoryNode>(STORY_NODES.map((s) => [s.id, s]));
const sideById = new Map<string, SideMissionNode>(SIDE_MISSIONS.map((s) => [s.id, s]));

const outgoingByNode = new Map<string, StoryEdge[]>();
const incomingByNode = new Map<string, StoryEdge[]>();
for (const edge of STORY_EDGES) {
  const out = outgoingByNode.get(edge.fromId) ?? [];
  out.push(edge);
  outgoingByNode.set(edge.fromId, out);

  const inc = incomingByNode.get(edge.toId) ?? [];
  inc.push(edge);
  incomingByNode.set(edge.toId, inc);
}

export function getCharacterById(id: string): CharacterNode | undefined {
  return charById.get(id);
}

export function getRelationshipById(id: string): RelationshipEdge | undefined {
  return relById.get(id);
}

export function getStoryNodeById(id: string): StoryNode | undefined {
  return storyById.get(id);
}

export function getSideMissionById(id: string): SideMissionNode | undefined {
  return sideById.get(id);
}

export function getSideMissionsForStoryNode(storyNodeId: string): SideMissionNode[] {
  return SIDE_MISSIONS.filter((sm) => sm.linkedStoryNodeIds.includes(storyNodeId));
}

export function getSideMissionsForCharacter(characterId: string): SideMissionNode[] {
  return SIDE_MISSIONS.filter((sm) => sm.characterIds.includes(characterId));
}

export function getRelationshipsForCharacter(characterId: string): RelationshipEdge[] {
  return RELATIONSHIPS.filter(
    (r) => r.fromId === characterId || r.toId === characterId
  );
}

export function computeHighlight(selection: SelectionState): HighlightResult {
  const empty: HighlightResult = {
    hasSelection: false,
    pivotStoryNodeIds: new Set(),
    pastStoryNodeIds: new Set(),
    pastStoryEdgeIds: new Set(),
    futureStoryNodeIds: new Set(),
    futureStoryEdgeIds: new Set(),
    activeCharacterIds: new Set(),
    activeRelationshipIds: new Set(),
    activeSideMissionIds: new Set(),
    activeSideLinkKeys: new Set(),
    ancestorNodes: [],
    descendantNodes: [],
    reachableEndings: [],
    nextOutgoingEdges: [],
  };

  if (!selection) return empty;

  const pivotStoryNodeIds = new Set<string>();
  const activeCharacterIds = new Set<string>();
  const activeRelationshipIds = new Set<string>();
  const activeSideMissionIds = new Set<string>();
  const activeSideLinkKeys = new Set<string>();

  if (selection.kind === 'story') {
    const node = storyById.get(selection.id);
    if (!node) return empty;
    pivotStoryNodeIds.add(node.id);
    for (const cid of node.characterIds) {
      activeCharacterIds.add(cid);
    }
    for (const sm of getSideMissionsForStoryNode(node.id)) {
      activeSideMissionIds.add(sm.id);
      activeSideLinkKeys.add(`${sm.id}->${node.id}`);
    }
  } else if (selection.kind === 'character') {
    const char = charById.get(selection.id);
    if (!char) return empty;
    pivotStoryNodeIds.add(char.pivotStoryNodeId);
    activeCharacterIds.add(char.id);
    for (const rel of getRelationshipsForCharacter(char.id)) {
      activeRelationshipIds.add(rel.id);
      activeCharacterIds.add(rel.fromId);
      activeCharacterIds.add(rel.toId);
    }
    for (const sm of getSideMissionsForCharacter(char.id)) {
      activeSideMissionIds.add(sm.id);
      for (const sid of sm.linkedStoryNodeIds) {
        activeSideLinkKeys.add(`${sm.id}->${sid}`);
      }
    }
  } else if (selection.kind === 'relationship') {
    const rel = relById.get(selection.id);
    if (!rel) return empty;
    pivotStoryNodeIds.add(rel.pivotStoryNodeId);
    activeRelationshipIds.add(rel.id);
    activeCharacterIds.add(rel.fromId);
    activeCharacterIds.add(rel.toId);
  } else if (selection.kind === 'sideMission') {
    const side = sideById.get(selection.id);
    if (!side) return empty;
    activeSideMissionIds.add(side.id);
    for (const sid of side.linkedStoryNodeIds) {
      pivotStoryNodeIds.add(sid);
      activeSideLinkKeys.add(`${side.id}->${sid}`);
    }
    for (const cid of side.characterIds) {
      activeCharacterIds.add(cid);
    }
  }

  // Reverse BFS from pivots back to s_prologue
  const pastStoryNodeIds = new Set<string>();
  const pastStoryEdgeIds = new Set<string>();
  const backQueue = Array.from(pivotStoryNodeIds);
  const backVisited = new Set<string>(pivotStoryNodeIds);

  while (backQueue.length > 0) {
    const currentId = backQueue.shift()!;
    const incEdges = incomingByNode.get(currentId) ?? [];
    for (const edge of incEdges) {
      pastStoryEdgeIds.add(edge.id);
      pastStoryNodeIds.add(edge.fromId);
      if (!backVisited.has(edge.fromId)) {
        backVisited.add(edge.fromId);
        backQueue.push(edge.fromId);
      }
    }
  }

  // Forward BFS from pivots to all reachable ramifications and endings
  const futureStoryNodeIds = new Set<string>();
  const futureStoryEdgeIds = new Set<string>();
  const fwdQueue = Array.from(pivotStoryNodeIds);
  const fwdVisited = new Set<string>(pivotStoryNodeIds);

  while (fwdQueue.length > 0) {
    const currentId = fwdQueue.shift()!;
    const outEdges = outgoingByNode.get(currentId) ?? [];
    for (const edge of outEdges) {
      futureStoryEdgeIds.add(edge.id);
      futureStoryNodeIds.add(edge.toId);
      if (!fwdVisited.has(edge.toId)) {
        fwdVisited.add(edge.toId);
        fwdQueue.push(edge.toId);
      }
    }
  }

  // Illuminate characters appearing on the pivot & trajectory when inspecting a story node
  if (selection.kind === 'story') {
    const allStoryNodes = new Set([
      ...pivotStoryNodeIds,
      ...pastStoryNodeIds,
      ...futureStoryNodeIds,
    ]);
    for (const sid of allStoryNodes) {
      const sNode = storyById.get(sid);
      if (sNode) {
        for (const cid of sNode.characterIds) {
          activeCharacterIds.add(cid);
        }
      }
    }
    for (const rel of RELATIONSHIPS) {
      if (
        pivotStoryNodeIds.has(rel.pivotStoryNodeId) ||
        (activeCharacterIds.has(rel.fromId) && activeCharacterIds.has(rel.toId))
      ) {
        activeRelationshipIds.add(rel.id);
      }
    }
  }

  const orderIndex = new Map<string, number>(
    STORY_NODES.map((n, idx) => [n.id, idx])
  );

  const ancestorNodes = Array.from(pastStoryNodeIds)
    .map((id) => storyById.get(id))
    .filter((n): n is StoryNode => Boolean(n))
    .sort((a, b) => (orderIndex.get(a.id) ?? 0) - (orderIndex.get(b.id) ?? 0));

  const descendantNodes = Array.from(futureStoryNodeIds)
    .map((id) => storyById.get(id))
    .filter((n): n is StoryNode => Boolean(n))
    .sort((a, b) => (orderIndex.get(a.id) ?? 0) - (orderIndex.get(b.id) ?? 0));

  const reachableEndings = descendantNodes.filter((n) => n.kind === 'ending');
  for (const pid of pivotStoryNodeIds) {
    const pNode = storyById.get(pid);
    if (pNode && pNode.kind === 'ending' && !reachableEndings.some((e) => e.id === pNode.id)) {
      reachableEndings.unshift(pNode);
    }
  }

  const primaryPivot = Array.from(pivotStoryNodeIds)[0];
  const nextOutgoingEdges = (outgoingByNode.get(primaryPivot) ?? [])
    .map((edge) => {
      const target = storyById.get(edge.toId);
      return target ? { edge, target } : null;
    })
    .filter((x): x is { edge: StoryEdge; target: StoryNode } => Boolean(x));

  return {
    hasSelection: true,
    pivotStoryNodeIds,
    pastStoryNodeIds,
    pastStoryEdgeIds,
    futureStoryNodeIds,
    futureStoryEdgeIds,
    activeCharacterIds,
    activeRelationshipIds,
    activeSideMissionIds,
    activeSideLinkKeys,
    ancestorNodes,
    descendantNodes,
    reachableEndings,
    nextOutgoingEdges,
  };
}

export interface SimulationOutcome {
  endingNodeId: string;
  explanation: LocalizedText;
  savingsNote: LocalizedText;
  highlight: HighlightResult;
}

export function simulateEnding(vars: GameVariables): SimulationOutcome {
  let branchNodes: string[] = [];
  let endingNodeId = 's_end_fresh';
  let explanation: LocalizedText = { en: '', es: '' };

  const savingsNote: LocalizedText =
    vars.savings === 'full_2m'
      ? {
          en: 'BuckMe Family Savings maxed ($2,000,000 shielded by Abe → $2,500,000 with interest).',
          es: 'BuckMe Family Savings al máximo ($2,000,000 protegidos por Abe → $2,500,000 con intereses).',
        }
      : {
          en: 'Under $2,000,000 in BuckMe Family Savings (insufficient for full legal buyout).',
          es: 'Fondos inferiores a $2,000,000 en BuckMe Family Savings (sin rescate financiero completo).',
        };

  if (vars.mendezChoice === 'shoot') {
    if (vars.bridgeChoice === 'no_surrender') {
      branchNodes = ['s_dec_shoot', 's_dec_nosurrender', 's_end_glory'];
      endingNodeId = 's_end_glory';
      explanation = {
        en: 'You executed Méndez and chose "No Surrender" on the bridge: Jason and Lucia die together ramming the police blockade Bonnie & Clyde style.',
        es: 'Ejecutaste a Méndez y elegiste "No Surrender" en el puente: Jason y Lucia mueren juntos embistiendo la barricada policial al estilo Bonnie & Clyde.',
      };
    } else {
      if (vars.profile === 'violent') {
        branchNodes = ['s_dec_shoot', 's_dec_swim', 's_end_deadfish'];
        endingNodeId = 's_end_deadfish';
        explanation = {
          en: 'You shot Méndez and chose "Swim for It", but your violent Criminal Profile forces Jason to exit armed and police gun them down immediately.',
          es: 'Disparaste a Méndez y elegiste "Swim for It", pero tu Perfil Criminal violento hace que Jason salga armado del coche y la policía los abate al instante.',
        };
      } else if (vars.savings === 'full_2m' && vars.relationship === 'hot_together') {
        branchNodes = ['s_dec_shoot', 's_dec_swim', 's_end_fresh'];
        endingNodeId = 's_end_fresh';
        explanation = {
          en: "Best Canon Ending! With Hot Together, Professional Profile, and $2M saved, Lucia swims away and buys Jason's release 2 years later via Abe Gonzalez.",
          es: '¡Mejor Final Canónico! Con Relación Hot Together, Perfil Professional y $2M ahorrados, Lucia escapa nadando y compra la libertad de Jason 2 años después mediante Abe Gonzalez.',
        };
      } else {
        branchNodes = ['s_dec_shoot', 's_dec_swim', 's_end_split'];
        endingNodeId = 's_end_split';
        explanation = {
          en: 'With a Professional Profile Lucia swims to freedom and receives a pardon, but without $2,000,000 (or max relationship) Jason remains in prison.',
          es: 'Con Perfil Professional Lucia escapa nadando y obtiene el indulto, pero sin reunir los $2,000,000 (o sin vínculo máximo) Jason permanece en prisión y solo se ven tras el cristal.',
        };
      }
    }
  } else {
    if (vars.relationship === 'hot_together') {
      branchNodes = ['s_dec_deal', 's_dec_intact', 's_end_swamp'];
      endingNodeId = 's_end_swamp';
      explanation = {
        en: 'You took Méndez’s deal with your romance intact: Méndez cuffs them at the tower "for optics", drives them to Grassrivers, and executes them. The only ending without Cal’s post-credits scene.',
        es: 'Aceptaste el trato de Méndez manteniendo la relación intacta: Méndez los esposa en la torre "por las apariencias", los lleva a Grassrivers y los ejecuta. Es el único final sin escena poscréditos de Cal.',
      };
    } else {
      if (vars.towerChoice === 'escape_rocco' && vars.profile === 'professional') {
        branchNodes = ['s_dec_deal', 's_dec_breakup', 's_end_rocco'];
        endingNodeId = 's_end_rocco';
        explanation = {
          en: 'Secret Breakup Ending: with a Professional Profile and active breakup, Jason flees Vice City alongside sniffer dog Rocco while Lucia is pardoned and raises Tomás in Liberty City.',
          es: 'Final Secreto de Ruptura: con Perfil Professional y ruptura activa, Jason huye de Vice City acompañado del perro Rocco mientras Lucia es indultada y cría a Tomás en Liberty City.',
        };
      } else if (vars.towerChoice === 'defend') {
        branchNodes = ['s_dec_deal', 's_dec_breakup', 's_end_laststand'];
        endingNodeId = 's_end_laststand';
        explanation = {
          en: 'Following the breakup and SWAT tower ambush, Lucia chooses "Defend Jason" and both fall in a five-star shootout.',
          es: 'Tras la ruptura y la emboscada del SWAT en la torre, Lucia elige "Defend Jason" y ambos caen en un tiroteo a cinco estrellas.',
        };
      } else {
        branchNodes = ['s_dec_deal', 's_dec_breakup', 's_end_sacrifice'];
        endingNodeId = 's_end_sacrifice';
        explanation = {
          en: 'Jason sacrifices himself against SWAT so Lucia survives ("Stay Down"). With $2M saved and a clean profile, Lucia raises Tomás peacefully; otherwise she leaves him with Lorena out of guilt.',
          es: 'Jason se sacrifica frente al SWAT para que Lucia sobreviva ("Stay Down"). Si ahorraste $2M con perfil limpio, Lucia cría a Tomás en paz; si no, lo deja con Lorena por culpa.',
        };
      }
    }
  }

  const spineNodes = [
    's_prologue',
    's_ch1_keys',
    's_ch1_trap',
    's_ch2_motel',
    's_ch3_vc',
    's_ch4_vcia',
    's_ch4_pnr',
    's_ch5_orca',
    's_ch5_custody',
  ];

  const fullChain = [...spineNodes, ...branchNodes];
  if (endingNodeId !== 's_end_swamp') {
    fullChain.push('s_epilogue_cal');
  }

  const pastStoryNodeIds = new Set<string>(spineNodes);
  const pastStoryEdgeIds = new Set<string>();
  const futureStoryNodeIds = new Set<string>(branchNodes);
  const futureStoryEdgeIds = new Set<string>();
  if (endingNodeId !== 's_end_swamp') {
    futureStoryNodeIds.add('s_epilogue_cal');
  }

  for (let i = 0; i < fullChain.length - 1; i++) {
    const fromId = fullChain[i];
    const toId = fullChain[i + 1];
    const edge = STORY_EDGES.find((e) => e.fromId === fromId && e.toId === toId);
    if (edge) {
      if (i < spineNodes.length - 1) {
        pastStoryEdgeIds.add(edge.id);
      } else {
        futureStoryEdgeIds.add(edge.id);
      }
    }
  }

  const pivotStoryNodeIds = new Set<string>(['s_ch5_custody', endingNodeId]);
  const activeCharacterIds = new Set<string>();
  const activeRelationshipIds = new Set<string>();

  for (const sid of fullChain) {
    const sNode = storyById.get(sid);
    if (sNode) {
      for (const cid of sNode.characterIds) {
        activeCharacterIds.add(cid);
      }
    }
  }
  for (const rel of RELATIONSHIPS) {
    if (activeCharacterIds.has(rel.fromId) && activeCharacterIds.has(rel.toId)) {
      activeRelationshipIds.add(rel.id);
    }
  }

  const endNode = storyById.get(endingNodeId)!;
  const ancestorNodes = spineNodes
    .map((id) => storyById.get(id))
    .filter((n): n is StoryNode => Boolean(n));
  const descendantNodes = fullChain
    .slice(spineNodes.length)
    .map((id) => storyById.get(id))
    .filter((n): n is StoryNode => Boolean(n));

  return {
    endingNodeId,
    explanation,
    savingsNote,
    highlight: {
      hasSelection: true,
      pivotStoryNodeIds,
      pastStoryNodeIds,
      pastStoryEdgeIds,
      futureStoryNodeIds,
      futureStoryEdgeIds,
      activeCharacterIds,
      activeRelationshipIds,
      activeSideMissionIds: new Set<string>(),
      activeSideLinkKeys: new Set<string>(),
      ancestorNodes,
      descendantNodes,
      reachableEndings: [endNode],
      nextOutgoingEdges: [],
    },
  };
}
