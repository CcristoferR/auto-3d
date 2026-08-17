
import { Scene, Camera, DefaultRenderingPipeline, SSAO2RenderingPipeline } from "@babylonjs/core";

// Efectos de post-procesado: se aplican sobre la imagen ya renderizada,
// como los filtros de una cámara real. No necesitan assets nuevos y son
// lo que más cambia la sensación de "calidad de producción" de la escena.
export function setupPostProcessing(scene: Scene, camaras: Camera[]): void {
  const pipeline = new DefaultRenderingPipeline("pipelinePrincipal", true, scene, camaras);

  pipeline.fxaaEnabled = true; // suaviza bordes dentados, barato y muy notorio

  pipeline.bloomEnabled = true;
pipeline.bloomThreshold = 0.85;  // solo lo realmente brillante "sangra" luz
pipeline.bloomWeight = 0.15;     // halo mucho más discreto
pipeline.bloomKernel = 32;       // menos difuminado, más contenido

pipeline.imageProcessing.contrast = 1.08;  // apenas perceptible
pipeline.imageProcessing.exposure = 1.0;   // neutro
  pipeline.imageProcessing.vignetteEnabled = true;
pipeline.imageProcessing.vignetteWeight = 0.4;  // esquinas apenas oscurecidas, no túnel
  // Sombras de contacto: oscurece un poco donde dos superficies se tocan
  // (auto-suelo, edificio-vereda). Es lo que hace que las cosas se vean
  // "apoyadas" de verdad y no flotando.
  const ssao = new SSAO2RenderingPipeline("ssao", scene, { ssaoRatio: 0.5, blurRatio: 0.5 }, camaras);
  ssao.radius = 2;
ssao.totalStrength = 0.6;  // sombras de contacto presentes, no marcadas en exceso  ssao.samples = 16;
  ssao.maxZ = 100;
}