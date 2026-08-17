import { Scene, TransformNode, Mesh } from "@babylonjs/core";
import type { EstadoControl } from "./controlState";

export function setupCarControls(scene: Scene, carRoot: TransformNode, obstaculos: Mesh[], estado: EstadoControl): void {
  const teclas: Record<string, boolean> = {};

  window.addEventListener("keydown", (e) => { teclas[e.key.toLowerCase()] = true; });
  window.addEventListener("keyup", (e) => { teclas[e.key.toLowerCase()] = false; });

  const velocidadMax = 0.15;
  const aceleracion = 0.005;
  const friccion = 0.003;
  const velocidadGiro = 0.03;

  let velocidadActual = 0;

  const carroceria = scene.getMeshByName("carroceria") as Mesh;

  const ruedas = [0, 1, 2, 3].map((i) => scene.getMeshByName(`rueda_${i}`) as Mesh);
  const radioRueda = 0.35;

  scene.onBeforeRenderObservable.add(() => {
    if (estado.entidadActiva !== "auto") {
      velocidadActual = 0;
      return;
    }

    if (teclas["w"] || teclas["arrowup"]) {
      velocidadActual = Math.min(velocidadActual + aceleracion, velocidadMax);
    } else if (teclas["s"] || teclas["arrowdown"]) {
      velocidadActual = Math.max(velocidadActual - aceleracion, -velocidadMax / 2);
    } else {
      if (velocidadActual > 0) velocidadActual = Math.max(velocidadActual - friccion, 0);
      else if (velocidadActual < 0) velocidadActual = Math.min(velocidadActual + friccion, 0);
    }

    if (teclas["a"] || teclas["arrowleft"]) carRoot.rotation.y -= velocidadGiro;
    if (teclas["d"] || teclas["arrowright"]) carRoot.rotation.y += velocidadGiro;

    const posAnterior = carRoot.position.clone();

    carRoot.position.x += Math.sin(carRoot.rotation.y) * velocidadActual;
    carRoot.position.z += Math.cos(carRoot.rotation.y) * velocidadActual;

    carroceria.computeWorldMatrix(true);
    const chocó = obstaculos.some((obstaculo) => carroceria.intersectsMesh(obstaculo, true));

    if (chocó) {
      carRoot.position.copyFrom(posAnterior);
      velocidadActual = 0;
    }

    ruedas.forEach((rueda) => {
      rueda.rotation.x += velocidadActual / radioRueda;
    });
  });
}