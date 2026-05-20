import { Smile, Hash, GraduationCap } from 'lucide-react';
import { TONE_ICONS } from '../constants';
import type { Tone, Template, PlatformConfig, PlatformId } from '../types';

interface Props {
  platform: PlatformId;
  config: PlatformConfig;
  tones: Tone[];
  template: Template;
  onUpdate: (patch: Partial<PlatformConfig>) => void;
}

export default function InlinePlatformConfig({ platform, config, tones, template, onUpdate }: Props) {
  const unit = platform === 'x' ? 'car.' : 'mots';

  return (
    <div className="ipc">
      <div className="ipc-field">
        <label className="pc-label">Tone of voice</label>
        <div className="tone-row">
          {tones.map((t) => {
            const TIcon = TONE_ICONS[t.icon] || GraduationCap;
            const on = t.id === config.toneId;
            return (
              <button
                key={t.id}
                className={`tone-chip ${on ? 'on' : ''}`}
                onClick={() => onUpdate({ toneId: t.id, opts: { ...t.defaults } })}
                style={on ? { background: t.color, color: '#fff', borderColor: t.color } : {}}
              >
                <TIcon size={11} /> {t.name}
              </button>
            );
          })}
        </div>
      </div>

      <div className="ipc-field">
        <label className="pc-label">
          Longueur — <span className="muted">{config.length} {unit}</span>
        </label>
        <div className="presets">
          {Object.entries(template.presets).map(([k, v]) => (
            <button
              key={k}
              className={`preset ${config.length === v ? 'on' : ''}`}
              onClick={() => onUpdate({ length: v })}
            >
              {k[0].toUpperCase() + k.slice(1)}
            </button>
          ))}
        </div>
        <input
          type="range"
          min={template.minLength}
          max={template.maxLength}
          step={platform === 'x' ? 5 : 10}
          value={config.length}
          onChange={(e) => onUpdate({ length: parseInt(e.target.value, 10) })}
          className="slider"
        />
      </div>

      <div className="ipc-options">
        <label className="opt-toggle">
          <input
            type="checkbox"
            checked={config.opts.emojis}
            onChange={(e) => onUpdate({ opts: { ...config.opts, emojis: e.target.checked } })}
          />
          <Smile size={12} /> Emojis
        </label>
        <label className="opt-toggle">
          <input
            type="checkbox"
            checked={config.opts.hashtags}
            onChange={(e) => onUpdate({ opts: { ...config.opts, hashtags: e.target.checked } })}
          />
          <Hash size={12} /> Hashtags
        </label>
      </div>

      <div className="ipc-jargon">
        <span className="muted-tiny">Jargon :</span>
        {(['low', 'medium', 'high'] as const).map((j) => (
          <button
            key={j}
            className={`jchip ${config.opts.jargon === j ? 'on' : ''}`}
            onClick={() => onUpdate({ opts: { ...config.opts, jargon: j } })}
          >
            {j === 'low' ? 'Bas' : j === 'medium' ? 'Moyen' : 'Élevé'}
          </button>
        ))}
      </div>
    </div>
  );
}
