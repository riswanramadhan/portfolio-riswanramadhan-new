import variants from "./image-variants.generated.json";

type VariantEntry = { hash: string; widths: number[] };

const table = variants as Record<string, VariantEntry>;

/**
 * next/image loader that serves the static WebP variants made by scripts/image-variants.mjs,
 * so images never depend on Vercel Image Optimization (and its shared monthly quota).
 * Unknown sources are returned unchanged, which still loads the original file.
 */
export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  const entry = table[src];
  if (!entry) return src;
  const chosen = entry.widths.find((candidate) => candidate >= width) ?? entry.widths[entry.widths.length - 1];
  return `/_img${src.replace(/\.[a-z0-9]+$/i, "")}.${entry.hash}-${chosen}.webp`;
}
