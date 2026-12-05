"use client";

import { useEffect, useState } from "react";

type Pair = { fg: string; bg: string; note: string };

const PAIRS: Pair[] = [
  { fg: "text", bg: "canvas", note: "основний текст на фоні сторінки" },
  { fg: "text", bg: "surface-deco", note: "текст у картках" },
  { fg: "text", bg: "surface-alt", note: "текст у полях і на нижній смузі" },
  { fg: "text-muted", bg: "canvas", note: "підказки, другорядний текст" },
  { fg: "text-muted", bg: "surface-deco", note: "другорядний текст у картках" },
  { fg: "text-muted", bg: "surface-alt", note: "підказки в полях" },
  { fg: "accent", bg: "canvas", note: "обрана мова, активний пункт меню" },
  { fg: "accent", bg: "surface-deco", note: "знак «#» у картці" },
  { fg: "accent", bg: "surface-alt", note: "акцентний текст на білому" },
  { fg: "danger", bg: "canvas", note: "текст помилки" },
  { fg: "danger", bg: "surface-alt", note: "текст помилки в полі" },
  { fg: "canvas", bg: "text", note: "текст темної кнопки" },
  { fg: "text", bg: "accent", note: "текст кнопки при ховері" },
];

function parse(color: string): [number, number, number] | null {
  const m = color.match(/rgba?\(([^)]+)\)/);
  if (!m) return null;
  const [r, g, b] = m[1].split(/[ ,/]+/).map(Number);
  return [r, g, b];
}

function luminance([r, g, b]: [number, number, number]) {
  const [R, G, B] = [r, g, b].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * R + 0.7152 * G + 0.0722 * B;
}

function ratio(fg: string, bg: string): number | null {
  const a = parse(fg);
  const b = parse(bg);
  if (!a || !b) return null;
  const [x, y] = [luminance(a), luminance(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

function resolve(token: string): string {
  const probe = document.createElement("span");
  probe.style.color = `var(--color-${token})`;
  document.body.appendChild(probe);
  const value = getComputedStyle(probe).color;
  probe.remove();
  return value;
}

function verdict(r: number) {
  if (r >= 4.5) return { text: "Проходить AA", ok: true };
  if (r >= 3) return { text: "Лише великий текст і елементи інтерфейсу", ok: false };
  return { text: "Не проходить", ok: false };
}

export function ContrastTable() {
  const [rows, setRows] = useState<(Pair & { r: number | null })[]>([]);

  useEffect(() => {
    setRows(PAIRS.map((p) => ({ ...p, r: ratio(resolve(p.fg), resolve(p.bg)) })));
  }, []);

  return (
    <div className="overflow-x-auto text-text">
      <table className="w-full border-collapse text-left text-ui-m">
        <thead>
          <tr className="border-b border-line">
            <th className="p-2 font-semibold">Приклад</th>
            <th className="p-2 font-semibold">Текст / фон</th>
            <th className="p-2 font-semibold">Контраст</th>
            <th className="p-2 font-semibold">Оцінка (WCAG 2.2)</th>
            <th className="p-2 font-semibold">Де використовується</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ fg, bg, note, r }) => {
            const v = r === null ? null : verdict(r);
            return (
              <tr key={`${fg}-${bg}`} className="border-b border-line">
                <td className="p-2">
                  <span
                    className="inline-block rounded-control border border-line px-4 py-2 text-ui-m"
                    style={{
                      color: `var(--color-${fg})`,
                      backgroundColor: `var(--color-${bg})`,
                    }}
                  >
                    Аа Text
                  </span>
                </td>
                <td className="p-2">
                  <code>{fg}</code> на <code>{bg}</code>
                </td>
                <td className="p-2">{r === null ? "—" : `${r.toFixed(2)} : 1`}</td>
                <td className="p-2">{v ? (v.ok ? "✓ " : "✗ ") + v.text : "—"}</td>
                <td className="p-2">{note}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
