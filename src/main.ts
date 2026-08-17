import { Engine, Scene, Vector3 } from "@babylonjs/core";
import { createWorld } from "./world";
import { createCar } from "./car";
import { crearPersonajeVisual } from "./personaje";
import { crearPeatonAutonomo } from "./personajeNPC";
import { setupCarControls } from "./carControls";
import { setupPersonajeControls } from "./personajeControls";
import { crearEstadoControl } from "./controlState";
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

const peatones = [
  crearPeatonAutonomo(scene, { nombre: "npc1", xVereda: -7.3, zInicial: -38, velocidad: 1.2 }),
  crearPeatonAutonomo(scene, { nombre: "npc2", xVereda: 7.3, zInicial: 20, direccionInicial: -1, velocidad: 1.0 }),
  crearPeatonAutonomo(scene, { nombre: "npc3", xVereda: -7.3, zInicial: 8, direccionInicial: -1, velocidad: 1.4 }),
];
peatones.forEach((p) => p.getChildMeshes().forEach((m) => shadowGenerator.addShadowCaster(m)));

const {
  root: personaje, piernaIzq, piernaDer, rodillaIzq, rodillaDer, brazoIzq, brazoDer, codoIzq, codoDer,
} = crearPersonajeVisual(scene, "jugador");
personaje.getChildMeshes().forEach((m) => shadowGenerator.addShadowCaster(m));
personaje.position = car.position.add(new Vector3(1.8, 0, 0));
personaje.setEnabled(false);

const suelo = floorMeshes[0];
setupReflectiveGround(scene, suelo, [
  ...obstaculos,
  ...car.getChildMeshes(),
  ...personaje.getChildMeshes(),
  ...peatones.flatMap((p) => p.getChildMeshes()),
]);

const estado = crearEstadoControl();
const obstaculosPersonaje = [...obstaculos, ...car.getChildMeshes()];

setupCarControls(scene, car, obstaculos, estado);
setupPersonajeControls(
  scene, personaje, piernaIzq, piernaDer, rodillaIzq, rodillaDer, brazoIzq, brazoDer, codoIzq, codoDer,
  obstaculosPersonaje, estado
);
setupTouchControls();

const { alternarModo, getModo, camConducir, camExplorar, actualizarCamaraSeguimiento } =
  setupCameras(scene, canvas, () => (estado.entidadActiva === "auto" ? car : personaje));

setupPostProcessing(scene, [camConducir, camExplorar]);

const btnModo = document.getElementById("btnModo") as HTMLButtonElement;
btnModo.addEventListener("click", () => {
  alternarModo();
  btnModo.textContent = getModo() === "conducir" ? "🚗 Modo: Conducir" : "🔍 Modo: Explorar";
});

const btnEntidad = document.getElementById("btnEntidad") as HTMLButtonElement;

btnEntidad.addEventListener("click", () => {
  if (estado.entidadActiva === "auto") {
    const lateral = new Vector3(Math.cos(car.rotation.y), 0, -Math.sin(car.rotation.y)).scale(1.8);
    personaje.position = car.position.add(lateral);
    personaje.rotation.y = car.rotation.y;
    personaje.setEnabled(true);
    estado.entidadActiva = "personaje";
  } else {
    personaje.setEnabled(false);
    estado.entidadActiva = "auto";
  }
  actualizarCamaraSeguimiento();
});

const distanciaMaxima = 3;

scene.onBeforeRenderObservable.add(() => {
  if (estado.entidadActiva === "auto") {
    btnEntidad.style.display = "block";
    btnEntidad.textContent = "🚶 Bajar del auto";
  } else {
    const distancia = Vector3.Distance(personaje.position, car.position);
    btnEntidad.style.display = distancia <= distanciaMaxima ? "block" : "none";
    btnEntidad.textContent = "🚗 Subir al auto";
  }
});

setupWebXR(scene, floorMeshes, car);

engine.runRenderLoop(() => scene.render());
window.addEventListener("resize", () => engine.resize());