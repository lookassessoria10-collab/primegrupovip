/**
 * Gera os arquivos de imagem otimizados a partir dos materiais originais da Prime.
 * Uso: node scripts/prepare-assets.mjs <pasta-com-os-arquivos-originais>
 *
 * Arquivos esperados na pasta:
 *   5.jpg  -> peça "Você ganhou 1ml de Skinbooster PHD" (fonte da fotografia)
 *   6.png  -> logo vertical colorido (fundo transparente)
 *   7.png  -> logo horizontal colorido (fundo transparente)
 *   8.png  -> logo vertical negativo (branco + símbolo dourado)
 *
 * Observação: a fotografia é recortada apenas na região sem textos aplicados.
 * Assim que a foto original (sem textos) estiver disponível, basta salvá-la em
 * public/images/hero.jpg — nenhuma alteração de código é necessária.
 */
import sharp from "sharp";
import { writeFile } from "node:fs/promises";
import path from "node:path";

const src = process.argv[2];
if (!src) {
  console.error("Informe a pasta com os arquivos originais.");
  process.exit(1);
}
const root = path.resolve(import.meta.dirname, "..");
const out = (p) => path.join(root, p);
const TERRACOTTA = "#b9553d";

// 1. Fotografia — recorte sem os textos da peça (olhar + cabelo)
await sharp(path.join(src, "5.jpg"))
  .extract({ left: 462, top: 0, width: 438, height: 738 })
  // ampliação com Lanczos (melhor que o redimensionamento do navegador em telas retina)
  .resize({ width: 876, kernel: "lanczos3" })
  .sharpen({ sigma: 0.6 })
  .jpeg({ quality: 92, mozjpeg: true })
  .toFile(out("public/images/hero.jpg"));

// 2. Logos originais, apenas com o espaço transparente excedente removido
const trim = (file, dest) =>
  sharp(path.join(src, file)).trim({ threshold: 1 }).png({ compressionLevel: 9 }).toFile(out(dest));
await trim("8.png", "public/brand/logo-negativo.png");
await trim("6.png", "public/brand/logo.png");
await trim("7.png", "public/brand/logo-horizontal.png");

// 3. Símbolo isolado (para favicon e ornamentos)
const symbolArea = await sharp(path.join(src, "6.png"))
  .extract({ left: 430, top: 330, width: 220, height: 205 })
  .png()
  .toBuffer();
const symbol = await sharp(symbolArea).trim({ threshold: 1 }).png().toBuffer();
await sharp(symbol).png().toFile(out("public/brand/simbolo.png"));

const square = async (size, pad, bg) => {
  const inner = Math.round(size * (1 - pad * 2));
  const icon = await sharp(symbol).resize(inner, inner, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background: bg } })
    .composite([{ input: icon, gravity: "center" }])
    .png()
    .toBuffer();
};
const bgTerra = TERRACOTTA;
await writeFile(out("src/app/icon.png"), await square(512, 0.18, bgTerra));
await writeFile(out("src/app/apple-icon.png"), await square(180, 0.2, bgTerra));

// favicon.ico (PNG embutido, 32px e 48px)
const pngs = [await square(32, 0.12, bgTerra), await square(48, 0.12, bgTerra)];
const header = Buffer.alloc(6 + 16 * pngs.length);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(pngs.length, 4);
let offset = header.length;
pngs.forEach((png, i) => {
  const size = i === 0 ? 32 : 48;
  const e = 6 + i * 16;
  header.writeUInt8(size, e);
  header.writeUInt8(size, e + 1);
  header.writeUInt8(0, e + 2);
  header.writeUInt8(0, e + 3);
  header.writeUInt16LE(1, e + 4);
  header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(png.length, e + 8);
  header.writeUInt32LE(offset, e + 12);
  offset += png.length;
});
await writeFile(out("src/app/favicon.ico"), Buffer.concat([header, ...pngs]));

console.log("Arquivos gerados com sucesso.");
