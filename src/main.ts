import { Engine, Scene, HemisphericLight, Vector3 } from "@babylonjs/core";
import { createWorld } from "./world";
import { createCar } from "./car";
import { setupCarControls } from "./carControls";
import { setupCameras } from "./cameras";
import { setupTouchControls } from "./touchControls";
import { setupWebXR } from "./webxr";

const canvas = document.getElementById("renderCanvas") as HTMLCanvasElement;
const engine = new Engine(canvas, true);
const scene = new Scene(engine);

new HemisphericLight("luz", new Vector3(0, 1, 0), scene);

const floorMeshes = createWorld(scene);
const car = createCar(scene);
setupCarControls(scene, car);
setupTouchControls();

const { alternarModo, getModo } = setupCameras(scene, canvas, car);

const btnModo = document.getElementById("btnModo") as HTMLButtonElement;
btnModo.addEventListener("click", () => {
  alternarModo();
  btnModo.textContent = getModo() === "conducir" ? "🚗 Modo: Conducir" : "🔍 Modo: Explorar";
});

setupWebXR(scene, floorMeshes, car);

engine.runRenderLoop(() => scene.render());
window.addEventListener("resize", () => engine.resize());