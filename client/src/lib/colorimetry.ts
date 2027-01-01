import type { ProfileSeason, ProfileColorimtery, ProfileLightness, ProfileUndertone } from "@customTypes/profiles";
/**
 * ------------------------------------------------------------------
 * Bunch of other types
 */
export interface ColorSample {
  r: number;
  g: number;
  b: number;
}
export type Color = { name: string; hex: string };
/**
 * -----------------------------------
 * Convert color codes from RGB to HEX
 */
export function rgbToHex(color: ColorSample): string {
  return `#${[color.r, color.g, color.b].map(v => v.toString(16).padStart(2, "0")).join("")}`;
}
/**
 * -----------------------------------
 * Extract skin tones
 */
function extractSkinTone(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D): ColorSample {
  const w = canvas.width;
  const h = canvas.height;
  // Sample from center region where face is most likely
  const startX = Math.floor(w * 0.3);
  const endX = Math.floor(w * 0.7);
  const startY = Math.floor(h * 0.15);
  const endY = Math.floor(h * 0.55);

  const imageData = ctx.getImageData(startX, startY, endX - startX, endY - startY);
  const data = imageData.data;

  let rSum = 0, gSum = 0, bSum = 0, count = 0;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    // Filter for skin-like pixels: reddish/brownish tones
    if (r > 60 && r > g && r > b && (r - g) > 5 && (r - b) > 5) {
      rSum += r; gSum += g; bSum += b; count++;
    }
  }

  if (count === 0) {
    // Fallback: average center region
    for (let i = 0; i < data.length; i += 4) {
      rSum += data[i]; gSum += data[i + 1]; bSum += data[i + 2]; count++;
    }
  }

  return {
    r: Math.round(rSum / count),
    g: Math.round(gSum / count),
    b: Math.round(bSum / count),
  };
}
/**
 * -----------------------------------
 * Classify undertones
 */
function classifyUndertone(skin: ColorSample): ProfileUndertone {
  // Warm: more red/yellow (r > b, and yellow tones)
  // Cool: more blue/pink (b relatively higher)
  const warmScore = skin.r - skin.b;
  const yellowScore = skin.g - skin.b;
  if (warmScore > 30 && yellowScore > 10) return "Warm";
  if (warmScore < 15 || skin.b > skin.g - 5) return "Cool";
  return "Neutral";
}
/**
 * -----------------------------------
 * Classify lightness
 */
function classifyLightness(skin: ColorSample): ProfileLightness {
  const luminance = 0.299 * skin.r + 0.587 * skin.g + 0.114 * skin.b;
  if (luminance > 170) return "Light";
  if (luminance > 100) return "Medium";
  return "Deep";
}
/**
 * -----------------------------------
 * Find season output
 */
function determineSeason(undertone: ProfileUndertone, lightness: ProfileLightness): ProfileSeason {
  if (undertone === "Warm") return lightness === "Deep" ? "Autumn" : "Spring";
  if (undertone === "Cool") return lightness === "Light" ? "Summer" : "Winter";
  return lightness === "Light" ? "Summer" : "Autumn";
}
/**
 * -----------------------------------
 * Main usable method to launch colorimetry 
 * analysis
 */
export async function getColorimetryFromPhoto(photoUrl: string): Promise<ProfileColorimtery> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const maxSize = 400;
      const scale = Math.min(maxSize / img.width, maxSize / img.height, 1);
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      const ctx = canvas.getContext("2d")!;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const skin = extractSkinTone(canvas, ctx);
      const undertone = classifyUndertone(skin);
      const lightness = classifyLightness(skin);
      const contrast = skin.r - skin.b > 60 || (255 - (0.299 * skin.r + 0.587 * skin.g + 0.114 * skin.b)) > 140
        ? "High" : skin.r - skin.b > 25 ? "Medium" : "Low";
      const season = determineSeason(undertone, lightness);
      URL.revokeObjectURL(photoUrl);
      resolve({
        skinHex: rgbToHex(skin),
        contrast,
        lightness,
        undertone,
        season: season,
        subSeason: "True"
      });
    };
    img.onerror = () => reject(new Error("Failed to load image"));
    img.src = photoUrl;
  });
}