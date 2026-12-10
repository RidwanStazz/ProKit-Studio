import React, { useEffect, useState } from 'react';
import { ATHLETIC_SWATCHES } from '../data/presets';
import { type AppLanguage, UI_STRINGS } from '../i18n/translations';
import { isValidHex, normalizeHex } from '../utils/color';

interface ColorInputRowProps {
  label: string;
  value: string;
  onChange: (hex: string) => void;
  showSwatches?: boolean;
  lang?: AppLanguage;
}

export const ColorInputRow: React.FC<ColorInputRowProps> = ({
  label,
  value,
  onChange,
  showSwatches = false,
  lang = 'id',
}) => {
  const [textVal, setTextVal] = useState(value);
  const t = UI_STRINGS[lang];

  useEffect(() => {
    setTextVal(value);
  }, [value]);

  const handleTextChange = (raw: string) => {
    setTextVal(raw);
    if (isValidHex(raw)) {
      onChange(normalizeHex(raw));
    }
  };

  return (
    <div className="space-y-2 py-2.5 border-b border-white/[0.06] last:border-b-0">
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-medium text-slate-200 truncate">{label}</span>
        <div className="flex items-center gap-2 shrink-0">
          <label className="relative w-7 h-7 rounded-md border border-white/15 overflow-hidden cursor-pointer shrink-0">
            <input
              type="color"
              aria-label={t.pickColorAria(label)}
              value={normalizeHex(value)}
              onChange={(e) => onChange(e.target.value.toUpperCase())}
              className="absolute inset-0 w-10 h-10 -top-1.5 -left-1.5 cursor-pointer opacity-0"
            />
            <span
              className="block w-full h-full"
              style={{ backgroundColor: normalizeHex(value) }}
            />
          </label>
          <input
            type="text"
            aria-label={t.hexCodeAria(label)}
            value={textVal}
            onChange={(e) => handleTextChange(e.target.value)}
            onBlur={() => setTextVal(normalizeHex(value))}
            maxLength={7}
            className="w-20 px-2 py-1 text-xs font-mono-tech uppercase bg-slate-900/90 border border-white/10 rounded-md text-slate-100 focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>

      {showSwatches && (
        <div className="grid grid-cols-7 gap-1.5 pt-1">
          {ATHLETIC_SWATCHES.map((swatch) => {
            const active = normalizeHex(value) === normalizeHex(swatch.hex);
            return (
              <button
                key={swatch.hex}
                type="button"
                title={swatch.name}
                aria-label={`${label}: ${swatch.name}`}
                onClick={() => onChange(swatch.hex)}
                className={`h-6 rounded border transition-transform hover:scale-105 ${
                  active
                    ? 'border-blue-400 ring-1 ring-blue-400'
                    : 'border-white/15'
                }`}
                style={{ backgroundColor: swatch.hex }}
              />
            );
          })}
        </div>
      )}
    </div>
  );
};
