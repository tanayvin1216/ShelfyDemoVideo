import { loadFont as loadFraunces } from "@remotion/google-fonts/Fraunces";
import { loadFont as loadArchivo } from "@remotion/google-fonts/Archivo";

// Loaded once at module import; Remotion blocks render until fonts are ready,
// so type never reflows mid-frame (a classic source of "glitchy" video).
const fraunces = loadFraunces("normal", {
  weights: ["400", "500", "600", "700"],
});
const archivo = loadArchivo("normal", {
  weights: ["400", "500", "600", "700"],
});

export const SERIF = fraunces.fontFamily;
export const SANS = archivo.fontFamily;

export const fontsReady = Promise.all([
  fraunces.waitUntilDone(),
  archivo.waitUntilDone(),
]);
