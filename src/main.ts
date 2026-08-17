import { Engine, Scene, FreeCamera, HemisphericLight, Vector3 } from "@babylonjs/core";
import { createWorld } from "./world";
import { createCar } from "./car";

const canvas = document.getElementById("renderCanvas") as HTMLCanvasElement;
const engine = new Engine(canvas, true);
const scene = new Scene(engine);

// Cámara temporal, para poder mirar la escena mientras construimos.
// Se reemplaza por las cámaras reales (explorar/conducir/VR) en la Parte 5.
const camera = new FreeCamera("cam", new Vector3(0, 15, -40), scene);
camera.setTarget(new Vector3(0, 0, -20));
camera.attachControl(canvas, true);

new HemisphericLight("luz", new Vector3(0, 1, 0), scene);

createWorld(scene);
const car = createCar(scene);

engine.runRenderLoop(() => scene.render());
window.addEventListener("resize", () => engine.resize());