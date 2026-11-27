/**
 * Gera a imagem de compartilhamento (WhatsApp, Instagram, Facebook) em JPG leve.
 * Uso: node scripts/build-share-image.mjs
 * Reexecute sempre que trocar a foto (public/images/hero.jpg) ou os textos abaixo.
 */
import { ImageResponse } from "next/og.js";
import { createElement as h } from "react";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const file = (p) => readFile(path.join(root, p));
const dataUri = async (p, mime) => `data:${mime};base64,${(await file(p)).toString("base64")}`;

const TEXT = {
  kicker: "UM PRESENTE DA PRIME SALVADOR",
  title: ["Você", "ganhou"],
  benefit: "1 ml de Skinbooster PHD",
  validity: "RESGATE ATÉ 30/11",
};

const [photo, logo, symbol] = await Promise.all([
  dataUri("public/images/hero.jpg", "image/jpeg"),
  dataUri("public/brand/logo-negativo.png", "image/png"),
  dataUri("public/brand/simbolo.png", "image/png"),
]);
const font = (f) => file(`node_modules/@fontsource/${f}`);
const fonts = [
  { name: "Playfair", data: await font("playfair-display/files/playfair-display-latin-400-normal.woff"), style: "normal", weight: 400 },
  { name: "Playfair", data: await font("playfair-display/files/playfair-display-latin-400-italic.woff"), style: "italic", weight: 400 },
  { name: "Jost", data: await font("jost/files/jost-latin-500-normal.woff"), style: "normal", weight: 500 },
];

const W = 1200;
const H = 630;
const caps = { fontFamily: "Jost", fontWeight: 500, fontSize: 17, letterSpacing: 5, color: "#f3dcb4" };

const tree = h(
  "div",
  { style: { width: W, height: H, display: "flex", position: "relative", background: "#b9553d" } },
  // Fotografia à direita
  h("img", { src: photo, width: 520, height: 876, style: { position: "absolute", right: 0, top: -246, width: 520, height: 876, objectFit: "cover" } }),
  h("div", {
    style: {
      position: "absolute", right: 0, top: 0, width: 520, height: H,
      background: "linear-gradient(90deg, #b9553d 0%, rgba(185,85,61,0.55) 30%, rgba(185,85,61,0) 60%)",
    },
  }),
  // Conteúdo
  h(
    "div",
    { style: { position: "absolute", left: 80, top: 56, display: "flex", flexDirection: "column" } },
    h("img", { src: logo, width: 170, height: 77 }),
    h(
      "div",
      { style: { display: "flex", alignItems: "center", marginTop: 52, ...caps } },
      h("div", { style: { width: 36, height: 1, background: "#e1b588", marginRight: 16 } }),
      TEXT.kicker,
    ),
    h("div", { style: { fontFamily: "Playfair", fontSize: 128, lineHeight: 0.95, color: "#f5ebde", marginTop: 18 } }, TEXT.title[0]),
    h("div", { style: { fontFamily: "Playfair", fontStyle: "italic", fontSize: 128, lineHeight: 0.95, color: "#f5ebde", marginLeft: 70 } }, TEXT.title[1]),
    h("div", { style: { fontFamily: "Playfair", fontStyle: "italic", fontSize: 50, color: "#ecc493", marginTop: 14 } }, TEXT.benefit),
    h(
      "div",
      { style: { display: "flex", alignItems: "center", marginTop: 22, ...caps, fontSize: 16 } },
      h("img", { src: symbol, width: 18, height: 18, style: { marginRight: 14 } }),
      TEXT.validity,
    ),
  ),
);

const res = new ImageResponse(tree, { width: W, height: H, fonts });
const png = Buffer.from(await res.arrayBuffer());
const out = path.join(root, "src/app/opengraph-image.jpg");
await sharp(png).jpeg({ quality: 84, mozjpeg: true }).toFile(out);
await writeFile(path.join(root, "src/app/opengraph-image.alt.txt"), "Prime Esthetics Salvador — Você ganhou 1 ml de Skinbooster PHD");
const { size } = await sharp(out).metadata().then(async () => ({ size: (await readFile(out)).length }));
console.log(`Imagem de compartilhamento gerada (${Math.round(size / 1024)} KB).`);
