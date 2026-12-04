import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Info, Sliders, Sparkles, Zap } from 'lucide-react';
import { UI_TEXT } from '../i18n/translations';
import { QualityMode, SceneStats } from '../three/UniverseScene';
import { GameVariables, Language } from '../types/universe';

interface FateSimulatorBarProps {
  lang: Language;
  vars: GameVariables;
  onChangeVars: (next: GameVariables) => void;
  onRunSimulation: () => void;
  qualityMode: QualityMode;
  onCycleQualityMode: () => void;
  stats: SceneStats;
  hiddenOnMobile?: boolean;
}

export const FateSimulatorBar: React.FC<FateSimulatorBarProps> = ({
  lang,
  vars,
  onChangeVars,
  onRunSimulation,
  qualityMode,
  onCycleQualityMode,
  stats,
  hiddenOnMobile = false,
}) => {
  const [tab, setTab] = useState<'legend' | 'simulator'>('legend');
  const [collapsed, setCollapsed] = useState(
    () => typeof window !== 'undefined' && window.innerWidth <= 768
  );
  const t = UI_TEXT[lang];

  return (
    <div className={`bottom-dock ${hiddenOnMobile ? 'is-hidden-mobile' : ''}`}>
      <div className="dock-panel vice-glass">
        <div className="dock-tabs">
          <div style={{ display: 'flex', gap: 4 }}>
            <button
              type="button"
              className={`dock-tab-btn ${tab === 'legend' ? 'is-active' : ''}`}
              onClick={() => {
                setTab('legend');
                setCollapsed(false);
              }}
            >
              <Info size={13} />
              {t.dockLegend}
            </button>
            <button
              type="button"
              className={`dock-tab-btn ${tab === 'simulator' ? 'is-active' : ''}`}
              onClick={() => {
                setTab('simulator');
                setCollapsed(false);
              }}
            >
              <Sliders size={13} />
              {t.dockSimulator}
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <button
              type="button"
              className={`perf-pill ${qualityMode === 'performance' || !stats.bloomActive ? 'is-turbo' : ''}`}
              onClick={onCycleQualityMode}
              title={t.qualityTooltip}
            >
              <Zap size={11} />
              {stats.fps > 0 ? `${stats.fps} FPS` : '60 FPS'} ·{' '}
              {t.qualityLabels[qualityMode]}
            </button>
            <button
              type="button"
              aria-label={collapsed ? t.dockExpandAria : t.dockCollapseAria}
              onClick={() => setCollapsed((v) => !v)}
              style={{
                border: 0,
                background: 'transparent',
                color: '#a699c4',
                cursor: 'pointer',
                padding: '4px 6px',
                display: 'grid',
              }}
            >
              {collapsed ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
            </button>
          </div>
        </div>

        {!collapsed && tab === 'legend' && (
          <div className="dock-content">
            <div className="legend-grid">
              <div className="legend-item">
                <span
                  className="legend-swatch"
                  style={{
                    borderRadius: '50%',
                    background: '#ff2e97',
                    boxShadow: '0 0 8px #ff2e97',
                  }}
                />
                <span>{t.legendChar}</span>
              </div>
              <div className="legend-item">
                <span
                  className="legend-swatch"
                  style={{
                    borderRadius: 2,
                    background: '#00f0ff',
                    border: '1px solid #fff',
                    boxShadow: '0 0 8px #00f0ff',
                  }}
                />
                <span>{t.legendCube}</span>
              </div>
              <div className="legend-item">
                <span
                  className="legend-swatch"
                  style={{
                    borderRadius: 2,
                    transform: 'rotate(45deg) scale(0.85)',
                    background: '#ffb347',
                    boxShadow: '0 0 8px #ffb347',
                  }}
                />
                <span>{t.legendNode}</span>
              </div>
              <div className="legend-item">
                <span
                  className="legend-swatch"
                  style={{
                    height: 3,
                    borderRadius: 99,
                    background: '#00f0ff',
                    boxShadow: '0 0 8px #00f0ff',
                  }}
                />
                <span>{t.legendPast}</span>
              </div>
              <div className="legend-item">
                <span
                  className="legend-swatch"
                  style={{
                    borderRadius: '50%',
                    background: '#c77dff',
                    border: '1px solid #ffd08a',
                    boxShadow: '0 0 8px #c77dff',
                  }}
                />
                <span>{t.legendSide}</span>
              </div>
              <div className="legend-item" style={{ gridColumn: '1 / -1' }}>
                <span
                  className="legend-swatch"
                  style={{
                    height: 3,
                    width: 18,
                    borderRadius: 99,
                    background: 'linear-gradient(90deg, #ff2e97, #ffb347)',
                    boxShadow: '0 0 8px #ff2e97',
                  }}
                />
                <span>{t.legendFuture}</span>
              </div>
            </div>
            <div className="mobile-touch-hint">{t.touchHint}</div>
          </div>
        )}

        {!collapsed && tab === 'simulator' && (
          <div className="dock-content">
            <div className="sim-grid">
              <div className="sim-field">
                <label htmlFor="sim-relationship">{t.simRelationship}</label>
                <select
                  id="sim-relationship"
                  name="relationship"
                  className="sim-select"
                  value={vars.relationship}
                  onChange={(e) =>
                    onChangeVars({
                      ...vars,
                      relationship: e.target.value as GameVariables['relationship'],
                    })
                  }
                >
                  <option value="hot_together">{t.simRelHot}</option>
                  <option value="breakup">{t.simRelBreakup}</option>
                </select>
              </div>

              <div className="sim-field">
                <label htmlFor="sim-profile">{t.simProfile}</label>
                <select
                  id="sim-profile"
                  name="profile"
                  className="sim-select"
                  value={vars.profile}
                  onChange={(e) =>
                    onChangeVars({
                      ...vars,
                      profile: e.target.value as GameVariables['profile'],
                    })
                  }
                >
                  <option value="professional">{t.simProfClean}</option>
                  <option value="violent">{t.simProfViolent}</option>
                </select>
              </div>

              <div className="sim-field">
                <label htmlFor="sim-savings">{t.simSavings}</label>
                <select
                  id="sim-savings"
                  name="savings"
                  className="sim-select"
                  value={vars.savings}
                  onChange={(e) =>
                    onChangeVars({
                      ...vars,
                      savings: e.target.value as GameVariables['savings'],
                    })
                  }
                >
                  <option value="full_2m">{t.simSavFull}</option>
                  <option value="under_2m">{t.simSavUnder}</option>
                </select>
              </div>

              <div className="sim-field">
                <label htmlFor="sim-mendez">{t.simMendez}</label>
                <select
                  id="sim-mendez"
                  name="mendezChoice"
                  className="sim-select"
                  value={vars.mendezChoice}
                  onChange={(e) =>
                    onChangeVars({
                      ...vars,
                      mendezChoice: e.target.value as GameVariables['mendezChoice'],
                    })
                  }
                >
                  <option value="shoot">{t.simMendezShoot}</option>
                  <option value="deal">{t.simMendezDeal}</option>
                </select>
              </div>

              {vars.mendezChoice === 'shoot' ? (
                <div className="sim-field" style={{ gridColumn: '1 / -1' }}>
                  <label htmlFor="sim-bridge">{t.simBridge}</label>
                  <select
                    id="sim-bridge"
                    name="bridgeChoice"
                    className="sim-select"
                    value={vars.bridgeChoice}
                    onChange={(e) =>
                      onChangeVars({
                        ...vars,
                        bridgeChoice: e.target.value as GameVariables['bridgeChoice'],
                      })
                    }
                  >
                    <option value="swim">{t.simBridgeSwim}</option>
                    <option value="no_surrender">{t.simBridgeNoSurrender}</option>
                  </select>
                </div>
              ) : vars.relationship === 'breakup' ? (
                <div className="sim-field" style={{ gridColumn: '1 / -1' }}>
                  <label htmlFor="sim-tower">{t.simTower}</label>
                  <select
                    id="sim-tower"
                    name="towerChoice"
                    className="sim-select"
                    value={vars.towerChoice}
                    onChange={(e) =>
                      onChangeVars({
                        ...vars,
                        towerChoice: e.target.value as GameVariables['towerChoice'],
                      })
                    }
                  >
                    <option value="stay_down">{t.simTowerStay}</option>
                    <option value="defend">{t.simTowerDefend}</option>
                    <option value="escape_rocco">{t.simTowerRocco}</option>
                  </select>
                </div>
              ) : null}
            </div>

            <button
              type="button"
              className="sim-run-btn"
              onClick={onRunSimulation}
            >
              <Sparkles size={14} />
              {t.simRunBtn}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
