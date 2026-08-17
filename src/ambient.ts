import {
  Scene,
  Color3,
  Color4,
  Vector3,
  HemisphericLight,
  DirectionalLight,
  ShadowGenerator,
  GlowLayer,
} from "@babylonjs/core";

export interface Ambiente {
  shadowGenerator: ShadowGenerator;
  glowLayer: GlowLayer;
}

// Configura el "mood" visual de toda la escena: fondo, niebla, luces y el
// halo de las cosas emisivas (faros, ventanas). Todo esto es gratis en
// términos de assets — no necesita texturas ni modelos, solo matemática
// de luces, y es lo que más cambia la sensación general de calidad.
export function setupAmbient(scene: Scene): Ambiente {
  // Fondo cálido tipo atardecer.
  scene.clearColor = new Color4(0.75, 0.55, 0.45, 1);

  // Niebla suave: los edificios lejanos se difuminan en vez de cortarse en
  // seco contra el fondo — da sensación de profundidad y ciudad más grande.
  scene.fogMode = Scene.FOGMODE_EXP2;
  scene.fogDensity = 0.008;
  scene.fogColor = new Color3(0.75, 0.55, 0.45);

  // Luz de relleno, suave y fría, para que las sombras no queden negras del todo.
  const cielo = new HemisphericLight("cielo", new Vector3(0, 1, 0), scene);
  cielo.intensity = 0.35;
  cielo.diffuse = new Color3(0.85, 0.85, 1);
  cielo.groundColor = new Color3(0.25, 0.22, 0.28);

  // Luz "sol": cálida y direccional, la que realmente genera sombras y
  // le da el ambiente de atardecer a toda la escena.
  const sol = new DirectionalLight("sol", new Vector3(-0.5, -1, 0.3), scene);
  sol.intensity = 1;
  sol.diffuse = new Color3(1, 0.85, 0.65);

  const shadowGenerator = new ShadowGenerator(1024, sol);
  shadowGenerator.useBlurExponentialShadowMap = true;
  shadowGenerator.blurKernel = 16;

  // Halo suave alrededor de lo emisivo (faros del auto, ventanas encendidas).
  const glowLayer = new GlowLayer("glow", scene);
  glowLayer.intensity = 0.6;

  return { shadowGenerator, glowLayer };
}