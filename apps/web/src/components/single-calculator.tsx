'use client';

import { useMemo, useState } from 'react';
import { CALCS } from '../lib/expanded-calculators';
import styles from './finance/finance-tool.module.css';
import local from '../app/calculators/expanded/expanded-calculators.module.css';

function formatResult(output: { format?: string }, value: unknown): string {
  if (value === null || value === undefined) return '—';
  if (typeof value === 'string') return value;
  if (typeof value !== 'number' || !isFinite(value)) return '—';
  if (output.format === 'money') return `$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  if (output.format === 'money0') return `$${Math.round(value).toLocaleString('en-US')}`;
  if (output.format === 'percent') return `${value.toFixed(2)}%`;
  if (output.format === 'integer') return Math.round(value).toLocaleString('en-US');
  if (output.format === 'years') return `${value.toFixed(2)} years`;
  if (output.format === 'months') return `${value.toFixed(2)} months`;
  return value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function SingleCalculator({ calcId }: { calcId: string }) {
  const calc = CALCS.find((entry) => entry.id === calcId);
  if (!calc) return null;
  const [values, setValues] = useState<Record<string, number>>(() =>
    Object.fromEntries(calc.inputs.map((input) => [input.key, input.value])),
  );
  const results = useMemo(() => {
    try {
      return calc.compute(values) ?? {};
    } catch {
      return {};
    }
  }, [calc, values]);
  return (
    <div className={styles.card}>
      <h2>{calc.name}</h2>
      <p>{calc.blurb}</p>
      {calc.inputs.map((input) => (
        <div key={input.key} className={local.field}>
          <label className={local.label} htmlFor={`single-${calc.id}-${input.key}`}>
            {input.label}
          </label>
          <input
            id={`single-${calc.id}-${input.key}`}
            type="number"
            step={input.step ?? 1}
            min={input.min}
            max={input.max}
            value={values[input.key] ?? 0}
            onChange={(event) =>
              setValues((prev) => ({ ...prev, [input.key]: parseFloat(event.target.value) || 0 }))
            }
            className={local.input}
          />
        </div>
      ))}
      <div className={local.results}>
        {calc.outputs.map((output) => (
          <div key={output.key} className={local.resultRow}>
            <span className={local.resultLabel}>{output.label}</span>
            <strong className={local.resultValue}>{formatResult(output, results[output.key])}</strong>
          </div>
        ))}
      </div>
      <div className={local.note}>
        <strong>Formula:</strong> {calc.formula}
      </div>
      <div className={local.note}>
        <strong>Limits:</strong> {calc.limits}
      </div>
    </div>
  );
}
