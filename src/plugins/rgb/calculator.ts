import { rgbToHex, rgbToHsl } from "@library/color";
import type { ResultItem } from "../../core/types";
import { parseAlpha, parseChannel, parseCssColorArgs } from "../shared/css-color-args";

export function compute(input: string): ResultItem[] {
  const parsed = parseCssColorArgs(input);
  if (!parsed) return [];

  const [r, g, b] = parsed.channels.map((c) => Math.round(parseChannel(c, 255)));
  const a = parseAlpha(parsed.alpha);

  const rgb = a !== undefined ? { r, g, b, a } : { r, g, b };
  const { h, s, l } = rgbToHsl(rgb);

  return [
    { label: "HEX", value: rgbToHex(rgb).toUpperCase(), type: "text" },
    {
      label: "HSL",
      value: a !== undefined ? `hsla(${h}, ${s}%, ${l}%, ${a})` : `hsl(${h}, ${s}%, ${l}%)`,
      type: "text",
    },
  ];
}
