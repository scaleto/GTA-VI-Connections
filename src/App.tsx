import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FateSimulatorBar } from './components/FateSimulatorBar';
import { HoverTooltip } from './components/HoverTooltip';
import { InspectorPanel } from './components/InspectorPanel';
import { IntroOverlay } from './components/IntroOverlay';
import { TopHud } from './components/TopHud';
import { UI_TEXT } from './i18n/translations';
import {
  CameraPreset,
  QualityMode,
  SceneStats,
  UniverseScene,
} from './three/UniverseScene';
import {
  GameVariables,
  HoveredEntity,
  Language,
  LayerVisibility,
  SelectionState,
  ViewMode,
} from './types/universe';
import {
  computeHighlight,
  simulateEnding,
  SimulationOutcome,
} from './utils/graphTraversal';

export const App: React.FC = () => {
  const canvasHostRef = useRef<HTMLDivElement | null>(null);
  const labelLayerRef = useRef<HTMLDivElement | null>(null);
  const sceneRef = useRef<UniverseScene | null>(null);

  const [lang, setLang] = useState<Language>('en');
  const [showIntro, setShowIntro] = useState(true);
  const [viewMode, setViewMode] = useState<ViewMode>('all');
  const [layers, setLayers] = useState<LayerVisibility>({
    mainStory: true,
    sideMissions: false,
  });
  const [qualityMode, setQualityMode] = useState<QualityMode>('auto');
  const [sceneStats, setSceneStats] = useState<SceneStats>({
    fps: 60,
    bloomActive: true,
  });
  const [autoZoomOnClick, setAutoZoomOnClick] = useState(false);
  const autoZoomRef = useRef(false);
  const [selection, setSelection] = useState<SelectionState>(null);
  const [hovered, setHovered] = useState<HoveredEntity | null>(null);
  const [simulation, setSimulation] = useState<SimulationOutcome | null>(null);
  const [simVars, setSimVars] = useState<GameVariables>({
    relationship: 'hot_together',
    profile: 'professional',
    savings: 'full_2m',
    mendezChoice: 'shoot',
    bridgeChoice: 'swim',
    towerChoice: 'stay_down',
  });

  const activeHighlight = useMemo(() => {
    if (simulation) return simulation.highlight;
    return computeHighlight(selection);
  }, [selection, simulation]);

  useEffect(() => {
    autoZoomRef.current = autoZoomOnClick;
  }, [autoZoomOnClick]);

  useEffect(() => {
    sceneRef.current?.setLayerVisibility(layers);
  }, [layers]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = UI_TEXT[lang].pageTitle;
    sceneRef.current?.setLanguage(lang);
  }, [lang]);

  const handleSelect = useCallback((next: SelectionState) => {
    setSimulation(null);
    setSelection(next);
    if (next) {
      if (next.kind === 'sideMission') {
        setLayers((prev) =>
          prev.sideMissions ? prev : { ...prev, sideMissions: true }
        );
      } else {
        setLayers((prev) =>
          prev.mainStory ? prev : { ...prev, mainStory: true }
        );
      }
      if (autoZoomRef.current && sceneRef.current) {
        sceneRef.current.focusOnEntity(next);
      }
    }
  }, []);

  const handleClear = useCallback(() => {
    setSimulation(null);
    setSelection(null);
  }, []);

  const handleRunSimulation = useCallback(() => {
    const outcome = simulateEnding(simVars);
    setSimulation(outcome);
    const endingSel: SelectionState = { kind: 'story', id: outcome.endingNodeId };
    setSelection(endingSel);
    setViewMode('all');
    setLayers((prev) => ({ ...prev, mainStory: true }));
    sceneRef.current?.setViewMode('all');
    sceneRef.current?.focusCameraPreset('endings');
  }, [simVars]);

  const handleChangeViewMode = useCallback((mode: ViewMode) => {
    setViewMode(mode);
    sceneRef.current?.setViewMode(mode);
  }, []);

  const handleFocusPreset = useCallback((preset: CameraPreset) => {
    sceneRef.current?.focusCameraPreset(preset);
  }, []);

  const handleCycleQualityMode = useCallback(() => {
    setQualityMode((prev) => {
      const next: QualityMode =
        prev === 'auto'
          ? 'performance'
          : prev === 'performance'
            ? 'high'
            : 'auto';
      sceneRef.current?.setQualityMode(next);
      return next;
    });
  }, []);

  useEffect(() => {
    if (!canvasHostRef.current || !labelLayerRef.current) return;

    const universe = new UniverseScene(
      canvasHostRef.current,
      labelLayerRef.current,
      {
        onSelect: (sel) => {
          setSimulation(null);
          setSelection(sel);
          if (sel && autoZoomRef.current) {
            universe.focusOnEntity(sel);
          }
        },
        onHover: (entity) => {
          setHovered(entity);
        },
        onStats: (stats) => {
          setSceneStats(stats);
        },
      }
    );
    sceneRef.current = universe;

    return () => {
      universe.dispose();
      sceneRef.current = null;
    };
  }, []);

  useEffect(() => {
    sceneRef.current?.applyHighlight(selection, activeHighlight);
  }, [selection, activeHighlight]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClear();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleClear]);

  return (
    <div className="app-shell">
      <div ref={canvasHostRef} className="canvas-host" />
      <div className="vignette-overlay" />
      <div ref={labelLayerRef} className="label-layer" />

      <TopHud
        lang={lang}
        onChangeLang={setLang}
        viewMode={viewMode}
        onChangeViewMode={handleChangeViewMode}
        onSelect={handleSelect}
        onFocusPreset={handleFocusPreset}
        onClearSelection={handleClear}
        hasSelection={Boolean(selection)}
        autoZoomOnClick={autoZoomOnClick}
        onToggleAutoZoom={() => setAutoZoomOnClick((v) => !v)}
        layers={layers}
        onToggleMainStory={() =>
          setLayers((prev) => ({ ...prev, mainStory: !prev.mainStory }))
        }
        onToggleSideMissions={() =>
          setLayers((prev) => ({ ...prev, sideMissions: !prev.sideMissions }))
        }
      />

      <InspectorPanel
        lang={lang}
        selection={selection}
        highlight={activeHighlight}
        simulation={simulation}
        onSelect={handleSelect}
        onFocusSelected={() => selection && sceneRef.current?.focusOnEntity(selection)}
        onClose={handleClear}
      />

      <FateSimulatorBar
        lang={lang}
        vars={simVars}
        onChangeVars={setSimVars}
        onRunSimulation={handleRunSimulation}
        qualityMode={qualityMode}
        onCycleQualityMode={handleCycleQualityMode}
        stats={sceneStats}
        hiddenOnMobile={Boolean(selection)}
      />

      <HoverTooltip lang={lang} hovered={hovered} />

      {showIntro && (
        <IntroOverlay
          lang={lang}
          onChangeLang={setLang}
          onEnter={() => setShowIntro(false)}
        />
      )}
    </div>
  );
};

export default App;
