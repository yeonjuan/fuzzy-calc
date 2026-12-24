/**
 * Parse the argument list of a CSS color function such as `rgb(...)` or `hsl(...)`.
 *
 * Handles both the legacy comma-separated syntax (`rgb(255, 0, 0, 0.5)`) and the
 * modern space-separated syntax (`rgb(255 0 0 / 50%)`). Returns the three color
 * channels as raw strings plus the optional alpha string.
 */
export function parseCssColorArgs(
  input: string
): { channels: [string, string, string]; alpha?: string } | null {
  const match = input.trim().match(/^[a-z]+\(\s*(.*?)\s*\)$/i);
  if (!match) return null;

  const body = match[1];
  let parts: string[];
  let alpha: string | undefined;

  if (body.includes(",")) {
    parts = body.split(",").map((p) => p.trim());
    if (parts.length === 4) alpha = parts.pop();
  } else {
    const [colorPart, alphaPart] = body.split("/").map((p) => p.trim());
    parts = colorPart.split(/\s+/);
    alpha = alphaPart;
  }

  if (parts.length !== 3) return null;
  return { channels: [parts[0], parts[1], parts[2]], alpha };
}

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

/** `none` → 0, percentage → scaled to `max`, number → as-is. Clamped to [0, max]. */
export function parseChannel(raw: string, max: number): number {
  if (raw === "none") return 0;
  const n = parseFloat(raw);
  const value = raw.endsWith("%") ? (n / 100) * max : n;
  return clamp(value, 0, max);
}

/** Alpha in 0..1. `none` or missing → undefined. Percentage → divided by 100. */
export function parseAlpha(raw: string | undefined): number | undefined {
  if (raw === undefined || raw === "none") return undefined;
  const n = parseFloat(raw);
  const value = raw.endsWith("%") ? n / 100 : n;
  return clamp(value, 0, 1);
}

/** Hue in degrees. Accepts unitless, `deg`, `grad`, `rad`, `turn`. `none` → 0. */
export function parseHue(raw: string): number {
  if (raw === "none") return 0;
  const n = parseFloat(raw);
  const unit = raw.match(/(deg|grad|rad|turn)$/i)?.[1]?.toLowerCase();
  switch (unit) {
    case "grad":
      return (n * 360) / 400;
    case "rad":
      return (n * 180) / Math.PI;
    case "turn":
      return n * 360;
    default:
      return n;
  }
}
