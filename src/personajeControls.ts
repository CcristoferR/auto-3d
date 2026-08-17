import { Scene, TransformNode, AbstractMesh, Mesh } from "@babylonjs/core";
import type { EstadoControl } from "./controlState";

export function setupPersonajeControls(
  scene: Scene,
  personajeRoot: TransformNode,
  piernaIzq: TransformNode,
  piernaDer: TransformNode,
  brazoIzq: TransformNode,
  brazoDer: TransformNode,
  obstaculos: AbstractMesh[],
  estado: EstadoControl
): void {
  const teclas: Record<string, boolean> = {};
  window.addEventListener("keydown", (e) => { teclas[e.key.toLowerCase()] = true; });
  window.addEventListener("keyup", (e) => { teclas[e.key.toLowerCase()] = false; });

  const velocidadCaminar = 0.06;
  const velocidadGiro = 0.045;
  let tiempoAnimacion = 0;

  const torso = scene.getMeshByName("torso_jugador") as Mesh;

  scene.onBeforeRenderObservable.add(() => {
    if (estado.entidadActiva !== "personaje") return;

    let avanzando = 0;
    if (teclas["w"] || teclas["arrowup"]) avanzando = 1;
    else if (teclas["s"] || teclas["arrowdown"]) avanzando = -1;

    if (teclas["a"] || teclas["arrowleft"]) personajeRoot.rotation.y -= velocidadGiro;
    if (teclas["d"] || teclas["arrowright"]) personajeRoot.rotation.y += velocidadGiro;

    const posAnterior = personajeRoot.position.clone();

    if (avanzando !== 0) {
      personajeRoot.position.x += Math.sin(personajeRoot.rotation.y) * velocidadCaminar * avanzando;
      personajeRoot.position.z += Math.cos(personajeRoot.rotation.y) * velocidadCaminar * avanzando;

      tiempoAnimacion += scene.getEngine().getDeltaTime() / 1000;
      const balanceo = Math.sin(tiempoAnimacion * 9) * 0.5;
      piernaIzq.rotation.x = balanceo;
      piernaDer.rotation.x = -balanceo;
      brazoIzq.rotation.x = -balanceo;
      brazoDer.rotation.x = balanceo;
    } else {
      piernaIzq.rotation.x = 0;
      piernaDer.rotation.x = 0;
      brazoIzq.rotation.x = 0;
      brazoDer.rotation.x = 0;
    }

    torso.computeWorldMatrix(true);
    const choco = obstaculos.some((o) => torso.intersectsMesh(o, true));
    if (choco) {
      personajeRoot.position.copyFrom(posAnterior);
    }
  });
}