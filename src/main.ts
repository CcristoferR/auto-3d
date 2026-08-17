import { Engine, Scene } from "@babylonjs/core";
import { createWorld } from "./world";
import { createCar } from "./car";
import { setupCarControls } from "./carControls";
import { setupCameras } from "./cameras";
import { setupTouchControls } from "./touchControls";
import { setupWebXR } from "./webxr";
import { setupAmbient } from "./ambient";
import { setupPostProcessing } from "./postProcessing";
import { setupSky } from "./skybox";
import { setupReflectiveGround } from "./reflections";

const canvas = document.getElementById("renderCanvas") as HTMLCanvasElement;
const engine = new Engine(canvas, true);
const scene = new Scene(engine);

const { shadowGenerator } = setupAmbient(scene);
setupSky(scene);

const { floorMeshes, obstaculos } = createWorld(scene);
floorMeshes.forEach((m) => (m.receiveShadows = true));
obstaculos.forEach((m) => shadowGenerator.addShadowCaster(m));

const car = createCar(scene);
car.getChildMeshes().forEach((m) => shadowGenerator.addShadowCaster(m));

const suelo = floorMeshes[0];
setupReflectiveGround(scene, suelo, [...obstaculos, ...car.getChildMeshes()]);

setupCarControls(scene, car, obstaculos);
setupTouchControls();

const { alternarModo, getModo, camConducir, camExplorar } = setupCameras(scene, canvas, car);

setupPostProcessing(scene, [camConducir, camExplorar]);

const btnModo = document.getElementById("btnModo") as HTMLButtonElement;
btnModo.addEventListener("click", () => {
  alternarModo();
  btnModo.textContent = getModo() === "conducir" ? "🚗 Modo: Conducir" : "🔍 Modo: Explorar";
});

setupWebXR(scene, floorMeshes, car);

engine.runRenderLoop(() => scene.render());
window.addEventListener("resize", () => engine.resize());