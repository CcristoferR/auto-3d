import { Engine, Scene, FreeCamera, HemisphericLight, MeshBuilder, Vector3 } from "@babylonjs/core";

const canvas = document.getElementById("renderCanvas") as HTMLCanvasElement;
const engine = new Engine(canvas, true);
const scene = new Scene(engine);

// Cámara temporal solo para confirmar que la escena funciona.
const camera = new FreeCamera("cam", new Vector3(0, 5, -10), scene);
camera.setTarget(Vector3.Zero());
camera.attachControl(canvas, true);

new HemisphericLight("luz", new Vector3(0, 1, 0), scene);

MeshBuilder.CreateGround("suelo", { width: 50, height: 50 }, scene);
const caja = MeshBuilder.CreateBox("caja", { size: 2 }, scene);
caja.position.y = 1;

engine.runRenderLoop(() => scene.render());
window.addEventListener("resize", () => engine.resize());