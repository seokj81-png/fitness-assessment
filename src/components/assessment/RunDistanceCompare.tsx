// 달린 거리(5분·12분 달리기) — 이번 기록과 이전 기록을 막대로 나란히 보여 준다.
// 회원이 "몇 m를 달렸고 얼마나 늘었는지"를 한눈에 보도록 (2026-12-04 선생님 요청).
// 결과 화면(서버)과 회원 리포트(클라이언트) 양쪽에서 쓰므로 훅 없이 인라인 스타일만 쓴다.
import type { CSSProperties } from 'react';

const GREEN = '#067647';
const RED = '#b42318';
const MUTED = '#8a8a8a';
const INK = '#2c2c2c';

export function fmtMeters(v: number): string {
  return `${Math.round(v).toLocaleString('ko-KR')} m`;
}

// 인쇄에서도 막대 색이 빠지지 않게
const PRINT_EXACT: CSSProperties = {
  WebkitPrintColorAdjust: 'exact',
  printColorAdjust: 'exact',
};

export default function RunDistanceCompare({
  label,
  cur,
  curDate,
  prev,
  prevDate,
  variant = 'card',
}: {
  /** 예: "12분 달리기" */
  label: string;
  cur: number;
  curDate?: string;
  prev?: number | null;
  prevDate?: string | null;
  /** card = 결과 화면 칸, report = 회원 리포트(작게) */
  variant?: 'card' | 'report';
}) {
  const small = variant === 'report';
  const hasPrev = prev != null && prev > 0;
  const diff = hasPrev ? Math.round(cur - (prev as number)) : 0;
  const pct = hasPrev ? Math.round((diff / (prev as number)) * 100) : 0;
  const max = Math.max(cur, hasPrev ? (prev as number) : 0) || 1;
  const color = diff > 0 ? GREEN : diff < 0 ? RED : MUTED;
  const barH = small ? 9 : 14;
  const fs = small ? 11 : 12.5;

  const row = (name: string, date: string | null | undefined, value: number, fill: string, bold: boolean) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: small ? 4 : 6 }}>
      <div style={{ width: small ? 78 : 92, fontSize: fs, color: bold ? INK : MUTED, fontWeight: bold ? 700 : 400, whiteSpace: 'nowrap' }}>
        {name}
        {date ? <span style={{ fontWeight: 400, color: MUTED }}> {date}</span> : null}
      </div>
      <div style={{ flex: 1, background: '#e3e3e3', borderRadius: 99, height: barH, overflow: 'hidden', ...PRINT_EXACT }}>
        <div
          style={{
            width: `${Math.max(2, (value / max) * 100)}%`,
            height: '100%',
            background: fill,
            borderRadius: 99,
            ...PRINT_EXACT,
          }}
        />
      </div>
      <div
        className="tabular-nums"
        style={{ width: small ? 58 : 70, textAlign: 'right', fontSize: fs, color: bold ? INK : MUTED, fontWeight: bold ? 700 : 400, whiteSpace: 'nowrap' }}
      >
        {fmtMeters(value)}
      </div>
    </div>
  );

  return (
    <div
      style={
        small
          ? { background: '#fff', border: '1px solid #e3e3e3', borderRadius: 10, padding: '8px 12px', flex: 1 }
          : { background: '#f2f2f2', border: '1px solid #2c2c2c', borderRadius: 4, padding: 12 }
      }
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8, flexWrap: 'wrap' }}>
        <div>
          <div style={{ fontSize: small ? 11 : 12, color: small ? MUTED : '#5a5a5a' }}>{label} · 달린 거리</div>
          <div className="tabular-nums" style={{ fontSize: small ? 16 : 20, fontWeight: 700, color: INK }}>
            {fmtMeters(cur)}
          </div>
        </div>
        {hasPrev && (
          <div className="tabular-nums" style={{ fontSize: small ? 13 : 15, fontWeight: 800, color, whiteSpace: 'nowrap' }}>
            {diff === 0
              ? '이전과 같음'
              : `${diff > 0 ? '▲ +' : '▼ −'}${Math.abs(diff).toLocaleString('ko-KR')} m`}
            {diff !== 0 && pct !== 0 && (
              <span style={{ fontSize: small ? 10.5 : 12, fontWeight: 600 }}>
                {' '}({diff > 0 ? '+' : '−'}{Math.abs(pct)}%)
              </span>
            )}
          </div>
        )}
      </div>
      {hasPrev ? (
        <div style={{ marginTop: small ? 2 : 4 }}>
          {row('이전', prevDate, prev as number, '#b5b5b5', false)}
          {row('이번', curDate, cur, INK, true)}
        </div>
      ) : (
        <div style={{ fontSize: small ? 10.5 : 12, color: MUTED, marginTop: 4 }}>
          첫 기록입니다. 다음 측정부터 이전 기록과 나란히 비교됩니다.
        </div>
      )}
    </div>
  );
}
