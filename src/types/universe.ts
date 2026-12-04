export type Language = 'en' | 'es';

export interface LocalizedText {
  en: string;
  es: string;
}

export type FactionId =
  | 'protagonists'
  | 'keys'
  | 'gellhorn'
  | 'vicecity'
  | 'heist'
  | 'megamundo'
  | 'gallo'
  | 'law';

export type RelationType =
  | 'romance'
  | 'family'
  | 'alliance'
  | 'mentorship'
  | 'betrayal'
  | 'authority';

export type SideMissionCategory =
  | 'strangers'
  | 'missable'
  | 'contract'
  | 'mystery';

export interface CharacterNode {
  id: string;
  name: LocalizedText;
  alias?: string;
  role: LocalizedText;
  faction: FactionId;
  chapters: LocalizedText;
  bio: LocalizedText;
  tagline: LocalizedText;
  position: [number, number, number];
  starRadius: number;
  pivotStoryNodeId: string;
  relatedStoryNodeIds: string[];
}

export interface RelationshipEdge {
  id: string;
  fromId: string;
  toId: string;
  type: RelationType;
  title: LocalizedText;
  summary: LocalizedText;
  story: LocalizedText;
  keyEvents: LocalizedText[];
  chapters: LocalizedText;
  pivotStoryNodeId: string;
  curveOffset?: [number, number, number];
}

export type StoryNodeKind =
  | 'start'
  | 'chapter'
  | 'milestone'
  | 'decision'
  | 'ending'
  | 'epilogue';

export interface StoryNode {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  chapter: LocalizedText;
  kind: StoryNodeKind;
  description: LocalizedText;
  requirements?: LocalizedText[];
  outcomeSummary?: LocalizedText;
  fateTag?: LocalizedText;
  position: [number, number, number];
  characterIds: string[];
  color: string;
}

export interface StoryEdge {
  id: string;
  fromId: string;
  toId: string;
  choiceLabel?: LocalizedText;
}

export interface SideMissionNode {
  id: string;
  title: LocalizedText;
  shortLabel: LocalizedText;
  chapter: LocalizedText;
  category: SideMissionCategory;
  location: LocalizedText;
  protagonist: LocalizedText;
  missable: boolean;
  missableNote?: LocalizedText;
  summary: LocalizedText;
  mainStoryRelation: LocalizedText;
  rewards: LocalizedText;
  position: [number, number, number];
  starRadius: number;
  linkedStoryNodeIds: string[];
  characterIds: string[];
}

export type ViewMode = 'all' | 'characters' | 'story';

export interface LayerVisibility {
  mainStory: boolean;
  sideMissions: boolean;
}

export type SelectionState =
  | { kind: 'character'; id: string }
  | { kind: 'relationship'; id: string }
  | { kind: 'story'; id: string }
  | { kind: 'sideMission'; id: string }
  | null;

export interface GameVariables {
  relationship: 'hot_together' | 'breakup';
  profile: 'professional' | 'violent';
  savings: 'full_2m' | 'under_2m';
  mendezChoice: 'shoot' | 'deal';
  bridgeChoice: 'swim' | 'no_surrender';
  towerChoice: 'stay_down' | 'defend' | 'escape_rocco';
}

export interface HoveredEntity {
  kind: 'character' | 'relationship' | 'story' | 'sideMission';
  id: string;
  screenX: number;
  screenY: number;
}
