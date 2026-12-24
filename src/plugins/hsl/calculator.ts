import { hslToRgb, rgbToCssString, rgbToHex } from "@library/color";
import type { ResultItem } from "../../core/types";
import { parseAlpha, parseChannel, parseCssColorArgs, parseHue } from "../shared/css-color-args";

export function compute(input: string): ResultItem[] {
  const parsed = parseCssColorArgs(input);
  if (!parsed) return [];

  const [hRaw, sRaw, lRaw] = parsed.channels;
  const h = parseHue(hRaw);
  const s = parseChannel(sRaw, 100);
  const l = parseChannel(lRaw, 100);
  const a = parseAlpha(parsed.alpha);

  const rgb = hslToRgb(a !== undefined ? { h, s, l, a } : { h, s, l });

  return [
    { label: "RGB", value: rgbToCssString(rgb), type: "text" },
    { label: "HEX", value: rgbToHex(rgb).toUpperCase(), type: "text" },
  ];
}
