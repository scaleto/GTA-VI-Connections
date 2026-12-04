import React from 'react';
import { Box, GitBranch, Sparkles } from 'lucide-react';
import { UI_TEXT } from '../i18n/translations';
import { Language } from '../types/universe';

interface IntroOverlayProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onEnter: () => void;
}

export const IntroOverlay: React.FC<IntroOverlayProps> = ({
  lang,
  onChangeLang,
  onEnter,
}) => {
  const t = UI_TEXT[lang];

  return (
    <div className="intro-backdrop">
      <div className="intro-card vice-glass">
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <svg width="42" height="42" viewBox="0 0 48 48" aria-hidden="true">
              <defs>
                <linearGradient id="viceSun" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ff2e97" />
                  <stop offset="55%" stopColor="#ff7b3a" />
                  <stop offset="100%" stopColor="#ffb347" />
                </linearGradient>
              </defs>
              <circle cx="24" cy="24" r="20" fill="url(#viceSun)" />
              <rect x="4" y="25" width="40" height="2.4" fill="#0d061b" />
              <rect x="6" y="30" width="36" height="2.6" fill="#0d061b" />
              <rect x="10" y="35" width="28" height="2.8" fill="#0d061b" />
            </svg>
            <div>
              <div className="brand-sub">{t.introTag}</div>
              <h1
                className="brand-title"
                style={{ margin: 0, fontSize: 40, lineHeight: 0.95 }}
              >
                GTA VI // LEONIDA CONNECTIONS
              </h1>
            </div>
          </div>

          <div className="lang-toggle-group" role="group" aria-label="Language selector">
            <button
              type="button"
              className={`lang-pill-btn ${lang === 'en' ? 'is-active' : ''}`}
              onClick={() => onChangeLang('en')}
            >
              EN
            </button>
            <button
              type="button"
              className={`lang-pill-btn ${lang === 'es' ? 'is-active' : ''}`}
              onClick={() => onChangeLang('es')}
            >
              ES
            </button>
          </div>
        </div>

        <p
          style={{
            marginTop: 14,
            marginBottom: 16,
            fontSize: 13.5,
            lineHeight: 1.55,
            color: '#dfd5f7',
          }}
        >
          {t.introSubtitlePrefix}{' '}
          <strong style={{ color: '#ff2e97' }}>Grand Theft Auto VI</strong>{' '}
          {t.introSubtitleSuffix}
        </p>

        <div style={{ display: 'grid', gap: 10 }}>
          <div
            className="inspector-card"
            style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}
          >
            <Sparkles size={18} color="#00f0ff" style={{ flexShrink: 0, marginTop: 2 }} />
            <div style={{ fontSize: 12.5, lineHeight: 1.45 }}>
              <strong style={{ color: '#00f0ff' }}>{t.introCard1Lead}</strong>{' '}
              {t.introCard1Body}
            </div>
          </div>

          <div
            className="inspector-card"
            style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}
          >
            <Box size={18} color="#ff2e97" style={{ flexShrink: 0, marginTop: 2 }} />
            <div style={{ fontSize: 12.5, lineHeight: 1.45 }}>
              <strong style={{ color: '#ff2e97' }}>{t.introCard2Lead}</strong>{' '}
              {t.introCard2Body}
            </div>
          </div>

          <div
            className="inspector-card"
            style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}
          >
            <GitBranch size={18} color="#ffb347" style={{ flexShrink: 0, marginTop: 2 }} />
            <div style={{ fontSize: 12.5, lineHeight: 1.45 }}>
              <strong style={{ color: '#ffb347' }}>{t.introCard3Lead}</strong>{' '}
              {t.introCard3BodyBefore}{' '}
              <span style={{ color: '#00f0ff' }}>{t.introCard3Cyan}</span>{' '}
              {t.introCard3Mid}{' '}
              <span style={{ color: '#ff2e97' }}>{t.introCard3Pink}</span>{' '}
              {t.introCard3After}
            </div>
          </div>
        </div>

        <button type="button" className="intro-cta" onClick={onEnter}>
          {t.introCta}
        </button>
      </div>
    </div>
  );
};
