import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Box,
  Focus,
  GitBranch,
  GitCommitHorizontal,
  Sparkles,
  Star,
  User,
  X,
} from 'lucide-react';
import { FACTION_META, RELATION_META } from '../data/gtaData';
import { SIDE_MISSION_CATEGORY_META } from '../data/sideMissionsData';
import { loc, UI_TEXT } from '../i18n/translations';
import { Language, SelectionState } from '../types/universe';
import {
  getCharacterById,
  getRelationshipById,
  getRelationshipsForCharacter,
  getSideMissionById,
  getSideMissionsForCharacter,
  getSideMissionsForStoryNode,
  getStoryNodeById,
  HighlightResult,
  SimulationOutcome,
} from '../utils/graphTraversal';

interface InspectorPanelProps {
  lang: Language;
  selection: SelectionState;
  highlight: HighlightResult;
  simulation: SimulationOutcome | null;
  onSelect: (sel: SelectionState) => void;
  onFocusSelected: () => void;
  onClose: () => void;
}

export const InspectorPanel: React.FC<InspectorPanelProps> = ({
  lang,
  selection,
  highlight,
  simulation,
  onSelect,
  onFocusSelected,
  onClose,
}) => {
  const [expanded, setExpanded] = useState(false);
  const touchStartYRef = useRef<number | null>(null);

  useEffect(() => {
    setExpanded(false);
  }, [selection?.kind, selection?.id]);

  if (!selection) return null;

  const t = UI_TEXT[lang];

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartYRef.current = e.touches[0]?.clientY ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const startY = touchStartYRef.current;
    touchStartYRef.current = null;
    if (startY === null) return;
    const endY = e.changedTouches[0]?.clientY ?? startY;
    const dy = endY - startY;
    if (dy < -32) {
      setExpanded(true);
    } else if (dy > 38) {
      if (expanded) {
        setExpanded(false);
      } else {
        onClose();
      }
    }
  };

  const renderSheetHandle = () => (
    <button
      type="button"
      className="sheet-handle-btn"
      aria-label={expanded ? t.collapseSheetAria : t.expandSheetAria}
      aria-expanded={expanded}
      onClick={() => setExpanded((v) => !v)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <span className="sheet-handle-bar" aria-hidden="true" />
    </button>
  );

  const renderHeaderActions = () => (
    <div className="inspector-header-actions">
      <button
        type="button"
        className="close-icon-btn focus-icon-btn"
        aria-label={t.focusIn3dAria}
        title={t.focusIn3dAria}
        onClick={onFocusSelected}
      >
        <Focus size={15} />
      </button>
      <button
        type="button"
        className="close-icon-btn"
        aria-label={t.closePanelAria}
        onClick={onClose}
      >
        <X size={15} />
      </button>
    </div>
  );

  const renderTrajectoryFooter = () => (
    <>
      {highlight.nextOutgoingEdges.length > 0 && (
        <div>
          <div className="section-label">
            {t.inspectorNextBranches} ({highlight.nextOutgoingEdges.length})
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
            {highlight.nextOutgoingEdges.map(({ edge, target }) => (
              <button
                key={edge.id}
                type="button"
                className="list-action-btn"
                onClick={() => onSelect({ kind: 'story', id: target.id })}
              >
                {edge.choiceLabel && (
                  <span
                    className="font-mono"
                    style={{ fontSize: 10, color: '#ff2e97' }}
                  >
                    {t.inspectorOptionPrefix}: {loc(edge.choiceLabel, lang)}
                  </span>
                )}
                <span
                  style={{
                    fontSize: 12.5,
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                  }}
                >
                  <span>{loc(target.title, lang)}</span>
                  <ArrowRight size={13} color="#ffb347" style={{ flexShrink: 0 }} />
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {highlight.ancestorNodes.length > 0 && (
        <div>
          <div className="section-label" style={{ color: '#00f0ff' }}>
            {t.inspectorPastTrail} ({highlight.ancestorNodes.length}{' '}
            {t.inspectorPastUnit})
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {highlight.ancestorNodes.map((n) => (
              <button
                key={n.id}
                type="button"
                className="chip-btn"
                style={{
                  borderColor: 'rgba(0, 240, 255, 0.35)',
                  fontSize: 11,
                }}
                onClick={() => onSelect({ kind: 'story', id: n.id })}
              >
                <GitCommitHorizontal size={11} color="#00f0ff" />
                {loc(n.chapter, lang)}
              </button>
            ))}
          </div>
        </div>
      )}

      {highlight.reachableEndings.length > 0 && (
        <div>
          <div className="section-label" style={{ color: '#ffb347' }}>
            {t.inspectorPossibleEndings} ({highlight.reachableEndings.length})
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
            {highlight.reachableEndings.map((end) => (
              <button
                key={end.id}
                type="button"
                className="list-action-btn"
                style={{ borderColor: `${end.color}44` }}
                onClick={() => onSelect({ kind: 'story', id: end.id })}
              >
                <span
                  className="font-mono"
                  style={{ fontSize: 10, color: end.color }}
                >
                  {end.fateTag ? loc(end.fateTag, lang) : loc(end.chapter, lang)}
                </span>
                <span style={{ fontSize: 12.5, fontWeight: 600 }}>
                  {loc(end.title, lang)}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );

  // 1. RELATIONSHIP CUBE VIEW
  if (selection.kind === 'relationship') {
    const rel = getRelationshipById(selection.id);
    if (!rel) return null;
    const from = getCharacterById(rel.fromId);
    const to = getCharacterById(rel.toId);
    const meta = RELATION_META[rel.type];

    return (
      <aside
        className={`inspector-drawer vice-glass ${expanded ? 'is-expanded' : ''}`}
        style={{ borderTopColor: meta.color }}
      >
        {renderSheetHandle()}
        <div
          className="inspector-header"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div>
            <span
              className="badge-pill"
              style={{
                color: meta.color,
                background: `${meta.color}22`,
                border: `1px solid ${meta.color}66`,
              }}
            >
              <Box size={11} />
              {t.inspectorRelBadge} · {loc(meta.label, lang)}
            </span>
            <h2
              className="font-display"
              style={{ margin: '8px 0 2px', fontSize: 25, lineHeight: 1.05 }}
            >
              {loc(rel.title, lang)}
            </h2>
            <div style={{ fontSize: 11.5, color: '#a699c4' }}>
              {t.inspectorActiveChapters}: {loc(rel.chapters, lang)}
            </div>
          </div>
          {renderHeaderActions()}
        </div>

        <div className="inspector-body">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {from && (
              <button
                type="button"
                className="chip-btn"
                onClick={() => onSelect({ kind: 'character', id: from.id })}
              >
                <User size={12} color="#00f0ff" />
                {loc(from.name, lang)}
              </button>
            )}
            <span style={{ alignSelf: 'center', color: '#ff2e97', fontWeight: 700 }}>
              ↔
            </span>
            {to && (
              <button
                type="button"
                className="chip-btn"
                onClick={() => onSelect({ kind: 'character', id: to.id })}
              >
                <User size={12} color="#ff2e97" />
                {loc(to.name, lang)}
              </button>
            )}
          </div>

          <div className="inspector-card">
            <div className="section-label">{t.inspectorRelStory}</div>
            <p style={{ margin: 0, fontSize: 13, lineHeight: 1.55, color: '#efe9ff' }}>
              {loc(rel.story, lang)}
            </p>
          </div>

          <div className="inspector-card">
            <div className="section-label">{t.inspectorKeyEvents}</div>
            <ul
              style={{
                margin: 0,
                paddingLeft: 17,
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
                fontSize: 12.5,
                color: '#d8cff0',
              }}
            >
              {rel.keyEvents.map((ev, i) => (
                <li key={i}>{loc(ev, lang)}</li>
              ))}
            </ul>
          </div>

          {renderTrajectoryFooter()}
        </div>
      </aside>
    );
  }

  // 2. CHARACTER STAR VIEW
  if (selection.kind === 'character') {
    const char = getCharacterById(selection.id);
    if (!char) return null;
    const fac = FACTION_META[char.faction];
    const rels = getRelationshipsForCharacter(char.id);
    const charSides = getSideMissionsForCharacter(char.id);

    return (
      <aside
        className={`inspector-drawer vice-glass ${expanded ? 'is-expanded' : ''}`}
        style={{ borderTopColor: fac.color }}
      >
        {renderSheetHandle()}
        <div
          className="inspector-header"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div>
            <span
              className="badge-pill"
              style={{
                color: fac.color,
                background: `${fac.color}22`,
                border: `1px solid ${fac.color}66`,
              }}
            >
              <Sparkles size={11} />
              {t.tooltipStarPrefix} · {loc(fac.label, lang)}
            </span>
            <h2
              className="font-display"
              style={{ margin: '8px 0 2px', fontSize: 28, lineHeight: 1 }}
            >
              {loc(char.name, lang)}
            </h2>
            <div style={{ fontSize: 12, color: '#ffd3ea', fontWeight: 600 }}>
              {loc(char.role, lang)}
            </div>
            <div style={{ fontSize: 11, color: '#a699c4', marginTop: 2 }}>
              {char.alias ? `${t.inspectorAlias}: ${char.alias} · ` : ''}
              {loc(char.chapters, lang)}
            </div>
          </div>
          {renderHeaderActions()}
        </div>

        <div className="inspector-body">
          <div
            className="inspector-card"
            style={{ borderLeft: `3px solid ${fac.color}` }}
          >
            <div
              style={{
                fontSize: 12.5,
                fontStyle: 'italic',
                color: '#ffe7bf',
                marginBottom: 8,
              }}
            >
              “{loc(char.tagline, lang)}”
            </div>
            <p style={{ margin: 0, fontSize: 12.8, lineHeight: 1.55, color: '#eae2ff' }}>
              {loc(char.bio, lang)}
            </p>
          </div>

          <div>
            <div className="section-label">
              {t.inspectorRelCubes} ({rels.length})
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
              {rels.map((r) => {
                const otherId = r.fromId === char.id ? r.toId : r.fromId;
                const other = getCharacterById(otherId);
                const meta = RELATION_META[r.type];
                return (
                  <button
                    key={r.id}
                    type="button"
                    className="list-action-btn"
                    onClick={() => onSelect({ kind: 'relationship', id: r.id })}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 8,
                      }}
                    >
                      <span style={{ fontWeight: 700, fontSize: 12.5 }}>
                        <Box
                          size={12}
                          color={meta.color}
                          style={{ verticalAlign: 'middle', marginRight: 6 }}
                        />
                        {other ? loc(other.name, lang) : ''}
                      </span>
                      <span
                        className="font-mono"
                        style={{ fontSize: 9.5, color: meta.color }}
                      >
                        {loc(meta.label, lang)}
                      </span>
                    </div>
                    <span style={{ fontSize: 11.5, color: '#b7aad8' }}>
                      {loc(r.title, lang)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {charSides.length > 0 && (
            <div>
              <div className="section-label" style={{ color: '#c77dff' }}>
                {t.inspectorSideMissions} ({charSides.length})
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {charSides.map((sm) => {
                  const meta = SIDE_MISSION_CATEGORY_META[sm.category];
                  return (
                    <button
                      key={sm.id}
                      type="button"
                      className="list-action-btn"
                      onClick={() => onSelect({ kind: 'sideMission', id: sm.id })}
                    >
                      <span
                        className="font-mono"
                        style={{ fontSize: 9.5, color: meta.color }}
                      >
                        {loc(sm.chapter, lang)} · {loc(meta.label, lang)}
                      </span>
                      <span style={{ fontSize: 12, fontWeight: 600 }}>
                        {loc(sm.title, lang)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {renderTrajectoryFooter()}
        </div>
      </aside>
    );
  }

  // 2.5 SIDE MISSION STAR VIEW
  if (selection.kind === 'sideMission') {
    const sm = getSideMissionById(selection.id);
    if (!sm) return null;
    const catMeta = SIDE_MISSION_CATEGORY_META[sm.category];

    return (
      <aside
        className={`inspector-drawer vice-glass ${expanded ? 'is-expanded' : ''}`}
        style={{ borderTopColor: catMeta.color }}
      >
        {renderSheetHandle()}
        <div
          className="inspector-header"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              <span
                className="badge-pill"
                style={{
                  color: catMeta.color,
                  background: `${catMeta.color}22`,
                  border: `1px solid ${catMeta.color}66`,
                }}
              >
                <Star size={11} />
                {loc(catMeta.label, lang)}
              </span>
              {sm.missable && (
                <span
                  className="badge-pill"
                  style={{
                    color: '#ffb347',
                    background: 'rgba(255, 179, 71, 0.16)',
                    border: '1px solid rgba(255, 179, 71, 0.55)',
                  }}
                >
                  <AlertTriangle size={11} />
                  {t.inspectorSideMissableBadge}
                </span>
              )}
            </div>
            <h2
              className="font-display"
              style={{ margin: '8px 0 2px', fontSize: 23, lineHeight: 1.05 }}
            >
              {loc(sm.title, lang)}
            </h2>
            <div style={{ fontSize: 11.5, color: '#a699c4' }}>
              {loc(sm.chapter, lang)} · {loc(sm.location, lang)}
            </div>
            <div style={{ fontSize: 11, color: '#ffd3ea', marginTop: 2 }}>
              {t.inspectorProtagonist}: {loc(sm.protagonist, lang)}
            </div>
          </div>
          {renderHeaderActions()}
        </div>

        <div className="inspector-body">
          {sm.missable && sm.missableNote && (
            <div
              className="inspector-card"
              style={{
                borderColor: 'rgba(255, 179, 71, 0.45)',
                background: 'rgba(255, 179, 71, 0.08)',
              }}
            >
              <div className="section-label" style={{ color: '#ffb347' }}>
                {t.inspectorAvailability}
              </div>
              <p style={{ margin: 0, fontSize: 12.2, lineHeight: 1.45, color: '#ffe7bf' }}>
                {loc(sm.missableNote, lang)}
              </p>
            </div>
          )}

          <div className="inspector-card">
            <div className="section-label">{t.inspectorSideSummary}</div>
            <p style={{ margin: 0, fontSize: 12.8, lineHeight: 1.55, color: '#efe9ff' }}>
              {loc(sm.summary, lang)}
            </p>
          </div>

          <div
            className="inspector-card"
            style={{ borderLeft: `3px solid ${catMeta.color}` }}
          >
            <div className="section-label" style={{ color: '#00f0ff' }}>
              {t.inspectorMainStoryRel}
            </div>
            <p style={{ margin: 0, fontSize: 12.8, lineHeight: 1.55, color: '#dafcff' }}>
              {loc(sm.mainStoryRelation, lang)}
            </p>
          </div>

          <div className="inspector-card">
            <div className="section-label" style={{ color: '#38ef7d' }}>
              {t.inspectorRewards}
            </div>
            <p style={{ margin: 0, fontSize: 12.3, lineHeight: 1.48, color: '#d7ffe9' }}>
              {loc(sm.rewards, lang)}
            </p>
          </div>

          <div>
            <div className="section-label">
              {t.inspectorLinkedMain} ({sm.linkedStoryNodeIds.length})
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
              {sm.linkedStoryNodeIds.map((sid) => {
                const st = getStoryNodeById(sid);
                if (!st) return null;
                return (
                  <button
                    key={sid}
                    type="button"
                    className="list-action-btn"
                    style={{ borderColor: `${st.color}44` }}
                    onClick={() => onSelect({ kind: 'story', id: st.id })}
                  >
                    <span
                      className="font-mono"
                      style={{ fontSize: 10, color: st.color }}
                    >
                      {loc(st.chapter, lang)}
                    </span>
                    <span style={{ fontSize: 12.3, fontWeight: 600 }}>
                      {loc(st.title, lang)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {sm.characterIds.length > 0 && (
            <div>
              <div className="section-label">
                {t.inspectorRelatedChars} ({sm.characterIds.length})
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {sm.characterIds.map((cid) => {
                  const c = getCharacterById(cid);
                  if (!c) return null;
                  return (
                    <button
                      key={cid}
                      type="button"
                      className="chip-btn"
                      onClick={() => onSelect({ kind: 'character', id: c.id })}
                    >
                      <User size={11} color={FACTION_META[c.faction].color} />
                      {loc(c.name, lang)}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {renderTrajectoryFooter()}
        </div>
      </aside>
    );
  }

  // 3. STORY / DECISION / ENDING NODE VIEW
  const node = getStoryNodeById(selection.id);
  if (!node) return null;
  const linkedSideMissions = getSideMissionsForStoryNode(node.id);

  return (
    <aside
      className={`inspector-drawer vice-glass ${expanded ? 'is-expanded' : ''}`}
      style={{ borderTopColor: node.color }}
    >
      {renderSheetHandle()}
      <div
        className="inspector-header"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div>
          <span
            className="badge-pill"
            style={{
              color: node.color,
              background: `${node.color}22`,
              border: `1px solid ${node.color}66`,
            }}
          >
            <GitBranch size={11} />
            {t.storyKindLabels[node.kind] ?? loc(node.chapter, lang)}
          </span>
          <h2
            className="font-display"
            style={{ margin: '8px 0 2px', fontSize: 24, lineHeight: 1.05 }}
          >
            {loc(node.title, lang)}
          </h2>
          <div style={{ fontSize: 11.5, color: '#a699c4' }}>
            {loc(node.subtitle, lang)}
          </div>
        </div>
        {renderHeaderActions()}
      </div>

      <div className="inspector-body">
        {simulation && simulation.endingNodeId === node.id && (
          <div
            className="inspector-card"
            style={{
              borderColor: '#38ef7d66',
              background: 'rgba(56, 239, 125, 0.1)',
            }}
          >
            <div className="section-label" style={{ color: '#38ef7d' }}>
              {t.inspectorSimOutcome}
            </div>
            <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.48 }}>
              {loc(simulation.explanation, lang)}
            </p>
            <p
              style={{
                margin: '6px 0 0',
                fontSize: 11.5,
                color: '#ffe7bf',
              }}
            >
              {loc(simulation.savingsNote, lang)}
            </p>
          </div>
        )}

        <div className="inspector-card">
          <div className="section-label">{t.inspectorChronicle}</div>
          <p style={{ margin: 0, fontSize: 13, lineHeight: 1.55, color: '#efe9ff' }}>
            {loc(node.description, lang)}
          </p>
          {node.outcomeSummary && (
            <div
              className="font-mono"
              style={{
                marginTop: 10,
                padding: '7px 9px',
                borderRadius: 8,
                background: 'rgba(0, 0, 0, 0.35)',
                color: node.color,
                fontSize: 11,
              }}
            >
              {loc(node.outcomeSummary, lang)}
            </div>
          )}
        </div>

        {node.requirements && node.requirements.length > 0 && (
          <div className="inspector-card">
            <div className="section-label" style={{ color: '#ffb347' }}>
              {t.inspectorConditions}
            </div>
            <ul
              style={{
                margin: 0,
                paddingLeft: 17,
                display: 'flex',
                flexDirection: 'column',
                gap: 5,
                fontSize: 12.2,
                color: '#ffe7bf',
              }}
            >
              {node.requirements.map((req, idx) => (
                <li key={idx}>{loc(req, lang)}</li>
              ))}
            </ul>
          </div>
        )}

        {node.characterIds.length > 0 && (
          <div>
            <div className="section-label">
              {t.inspectorInvolvedChars} ({node.characterIds.length})
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {node.characterIds.map((cid) => {
                const c = getCharacterById(cid);
                if (!c) return null;
                return (
                  <button
                    key={cid}
                    type="button"
                    className="chip-btn"
                    onClick={() => onSelect({ kind: 'character', id: c.id })}
                  >
                    <User size={11} color={FACTION_META[c.faction].color} />
                    {loc(c.name, lang)}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {linkedSideMissions.length > 0 && (
          <div>
            <div className="section-label" style={{ color: '#c77dff' }}>
              {t.inspectorLinkedSides} ({linkedSideMissions.length})
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {linkedSideMissions.map((sm) => {
                const meta = SIDE_MISSION_CATEGORY_META[sm.category];
                return (
                  <button
                    key={sm.id}
                    type="button"
                    className="list-action-btn"
                    style={{ borderColor: `${meta.color}44` }}
                    onClick={() => onSelect({ kind: 'sideMission', id: sm.id })}
                  >
                    <span
                      className="font-mono"
                      style={{ fontSize: 9.5, color: meta.color }}
                    >
                      {loc(sm.chapter, lang)} · {loc(meta.label, lang)}
                      {sm.missable ? ` · ${t.inspectorSideMissableBadge}` : ''}
                    </span>
                    <span style={{ fontSize: 12, fontWeight: 600 }}>
                      {loc(sm.title, lang)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {renderTrajectoryFooter()}
      </div>
    </aside>
  );
};
