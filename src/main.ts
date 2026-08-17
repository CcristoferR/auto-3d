import { Engine, Scene, HemisphericLight, Vector3 } from "@babylonjs/core";
import { createWorld } from "./world";
import { createCar } from "./car";
import { setupCarControls } from "./carControls";
import { setupCameras } from "./cameras";

const canvas = document.getElementById("renderCanvas") as HTMLCanvasElement;
const engine = new Engine(canvas, true);
const scene = new Scene(engine);

new HemisphericLight("luz", new Vector3(0, 1, 0), scene);

createWorld(scene);
const car = createCar(scene);
setupCarControls(scene, car);

const { alternarModo, getModo } = setupCameras(scene, canvas, car);

const btnModo = document.getElementById("btnModo") as HTMLButtonElement;
btnModo.addEventListener("click", () => {
  alternarModo();
  btnModo.textContent = getModo() === "conducir" ? "🚗 Modo: Conducir" : "🔍 Modo: Explorar";
});

engine.runRenderLoop(() => scene.render());
window.addEventListener("resize", () => engine.resize());