import { Scene, MeshBuilder } from "@babylonjs/core";
import { SkyMaterial } from "@babylonjs/materials/sky";

// Cielo dinámico real (no un color plano): calcula el degradado del cielo
// según la posición del "sol" que le indiquemos, con tono anaranjado de
// atardecer para hacer juego con la luz direccional "sol" que ya tenemos.
export function setupSky(scene: Scene): void {
  const skybox = MeshBuilder.CreateBox("skyBox", { size: 1000 }, scene);

  const skyMaterial = new SkyMaterial("skyMaterial", scene);
  skyMaterial.backFaceCulling = false; // se ve desde adentro de la caja, no desde afuera

skyMaterial.inclination = 0.08;   // antes 0.0 — sol un poco sobre el horizonte, no clavado en él
  skyMaterial.azimuth = 0.25;      // posición horizontal del sol en el cielo
  skyMaterial.turbidity = 6;        // antes 12 — menos "bruma", más contraste azul-naranja
  skyMaterial.luminance = 1;

  skybox.material = skyMaterial;
  skybox.infiniteDistance = true; // el cielo nunca se "acerca" aunque el auto se mueva
}