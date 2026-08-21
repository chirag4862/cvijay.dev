"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

type Row = Record<string, string | number>;

// Steel primary + cyan secondary + steel-container tones. Cyan (secondary) is
// the "won" series, steel the baseline — matches the Technical Index palette.
const SERIES_COLORS = ["#85d3dc", "#b9c8de", "#94a3b8", "#e1c19d"];

const axis = { stroke: "#8e9197", fontSize: 11, fontFamily: "var(--font-jetbrains)" };

// Pre-styled, palette-themed chart for MDX. Infers the category (x) axis from the
// first string-valued key; every numeric key becomes a series.
export function Chart({
  type = "bar",
  title,
  data: rawData,
  height = 300,
}: {
  type?: "line" | "bar" | "area";
  title?: string;
  // Accept a JSON string too (next-mdx-remote v6 drops object-array JSX props).
  data: Row[] | string;
  height?: number;
}) {
  const data: Row[] =
    typeof rawData === "string" ? JSON.parse(rawData) : rawData ?? [];
  if (!data.length) return null;
  const keys = Object.keys(data[0]);
  const xKey = keys.find((k) => typeof data[0][k] === "string") ?? keys[0];
  const series = keys.filter((k) => k !== xKey && typeof data[0][k] === "number");

  const grid = (
    <CartesianGrid
      strokeDasharray="3 3"
      stroke="rgba(185,200,222,0.12)"
      vertical={false}
    />
  );
  const tooltip = (
    <Tooltip
      cursor={{ fill: "rgba(185,200,222,0.06)" }}
      contentStyle={{
        background: "#1b1b1c",
        border: "1px solid rgba(185,200,222,0.2)",
        borderRadius: 0,
        fontFamily: "var(--font-jetbrains)",
        fontSize: 12,
        color: "#e5e2e3",
      }}
    />
  );
  const legend = <Legend wrapperStyle={{ fontSize: 12, color: "#8e9197" }} />;

  return (
    <figure className="my-10">
      {title && (
        <figcaption className="mb-3 font-mono-label text-mono-label text-primary/60">
          {title}
        </figcaption>
      )}
      <div className="border border-primary/20 bg-surface-container-low p-4 pt-6">
        <ResponsiveContainer width="100%" height={height}>
          {type === "line" ? (
            <LineChart data={data}>
              {grid}
              <XAxis dataKey={xKey} {...axis} tickLine={false} />
              <YAxis {...axis} tickLine={false} width={36} />
              {tooltip}
              {series.length > 1 && legend}
              {series.map((s, i) => (
                <Line
                  key={s}
                  type="monotone"
                  dataKey={s}
                  stroke={SERIES_COLORS[i % SERIES_COLORS.length]}
                  strokeWidth={2}
                  dot={{ r: 3 }}
                />
              ))}
            </LineChart>
          ) : type === "area" ? (
            <AreaChart data={data}>
              {grid}
              <XAxis dataKey={xKey} {...axis} tickLine={false} />
              <YAxis {...axis} tickLine={false} width={36} />
              {tooltip}
              {series.length > 1 && legend}
              {series.map((s, i) => (
                <Area
                  key={s}
                  type="monotone"
                  dataKey={s}
                  stroke={SERIES_COLORS[i % SERIES_COLORS.length]}
                  fill={SERIES_COLORS[i % SERIES_COLORS.length]}
                  fillOpacity={0.15}
                  strokeWidth={2}
                />
              ))}
            </AreaChart>
          ) : (
            <BarChart data={data}>
              {grid}
              <XAxis dataKey={xKey} {...axis} tickLine={false} />
              <YAxis {...axis} tickLine={false} width={36} />
              {tooltip}
              {series.length > 1 && legend}
              {series.map((s, i) => (
                <Bar
                  key={s}
                  dataKey={s}
                  fill={SERIES_COLORS[i % SERIES_COLORS.length]}
                  radius={[0, 0, 0, 0]}
                  maxBarSize={54}
                />
              ))}
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </figure>
  );
}
