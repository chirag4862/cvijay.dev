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

const SERIES_COLORS = ["#5E86B0", "#E8915B", "#58C1C9", "#7FA3C4"];

const axis = { stroke: "#8C8C8C", fontSize: 11, fontFamily: "var(--font-jetbrains)" };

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

  const grid = <CartesianGrid strokeDasharray="3 3" stroke="#242424" vertical={false} />;
  const tooltip = (
    <Tooltip
      cursor={{ fill: "rgba(255,255,255,0.03)" }}
      contentStyle={{
        background: "#141414",
        border: "1px solid #242424",
        borderRadius: 12,
        fontFamily: "var(--font-jetbrains)",
        fontSize: 12,
        color: "#F5F5F5",
      }}
    />
  );
  const legend = <Legend wrapperStyle={{ fontSize: 12, color: "#8C8C8C" }} />;

  return (
    <figure className="my-8">
      {title && <figcaption className="ref-index mb-3">{title}</figcaption>}
      <div className="glass glass-rim rounded-card p-4 pt-6">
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
                  radius={[4, 4, 0, 0]}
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
