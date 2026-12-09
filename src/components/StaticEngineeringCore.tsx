'use client';

import React from 'react';

export interface CoreNodeInfo {
  id: string;
  label: string;
  metric: string;
  color: string;
}

export const CORE_DOMAINS: readonly CoreNodeInfo[] = [
  { id: 'ai-ml', label: 'AI & ML', metric: 'XGBoost · SHAP · TimeSeries', color: '#38bdf8' },
  { id: 'genai', label: 'GenAI & Agents', metric: 'LangGraph · Hybrid RAG', color: '#818cf8' },
  { id: 'swe', label: 'Software Eng', metric: 'FastAPI · Next.js · Spring Boot', color: '#34d399' },
  { id: 'data', label: 'Data & BI', metric: 'Power BI · 62 DAX · Star ETL', color: '#fbbf24' },
  { id: 'cloud', label: 'Cloud Infra', metric: 'AWS Terraform · Docker · K8s', color: '#fb923c' },
  { id: 'mlops', label: 'MLOps', metric: 'MLflow · Evidently · Grafana', color: '#a78bfa' },
  { id: 'servicenow', label: 'ServiceNow', metric: 'CAD · CSA · x_snc_ai_ops', color: '#2dd4bf' },
];

export function StaticEngineeringCore({
  activeIndex,
  onSelect,
}: {
  activeIndex: number;
  onSelect?: (index: number) => void;
}) {
  const cx = 150;
  const cy = 140;
  const radius = 92;

  return (
    <div className="relative flex h-full w-full items-center justify-center p-3">
      <svg
        viewBox="0 0 300 280"
        role="img"
        aria-label="Engineering Intelligence Core architectural diagram"
        className="h-full max-h-[260px] w-full max-w-[280px]"
      >
        <defs>
          <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.32" />
            <stop offset="65%" stopColor="#818cf8" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx={cx} cy={cy} r="108" fill="url(#coreGlow)" />
        <circle cx={cx} cy={cy} r={radius} fill="none" stroke="var(--border-strong)" strokeDasharray="4 4" />
        <circle cx={cx} cy={cy} r={54} fill="none" stroke="var(--border)" />
        {CORE_DOMAINS.map((node, i) => {
          const angle = (i / CORE_DOMAINS.length) * Math.PI * 2 - Math.PI / 2;
          const nx = cx + Math.cos(angle) * radius;
          const ny = cy + Math.sin(angle) * radius;
          const selected = i === activeIndex;
          return (
            <g
              key={node.id}
              onClick={() => onSelect?.(i)}
              className={onSelect ? 'cursor-pointer' : undefined}
            >
              <line
                x1={cx}
                y1={cy}
                x2={nx}
                y2={ny}
                stroke={selected ? node.color : 'var(--border-strong)'}
                strokeWidth={selected ? 2 : 1}
              />
              <circle
                cx={nx}
                cy={ny}
                r={selected ? 11 : 7.5}
                fill={selected ? node.color : 'var(--surface-solid)'}
                stroke={node.color}
                strokeWidth="2"
              />
            </g>
          );
        })}
        <circle cx={cx} cy={cy} r="24" fill="var(--surface-solid)" stroke="var(--accent)" strokeWidth="2" />
        <text
          x={cx}
          y={cy + 4}
          textAnchor="middle"
          fill="var(--text)"
          fontSize="11"
          fontWeight="700"
          letterSpacing="0.08em"
        >
          CORE
        </text>
      </svg>
    </div>
  );
}
