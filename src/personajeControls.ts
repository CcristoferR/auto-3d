import { Scene, TransformNode, AbstractMesh, Mesh } from "@babylonjs/core";
import type { EstadoControl } from "./controlState";

export function setupPersonajeControls(
  scene: Scene,
  personajeRoot: TransformNode,
  piernaIzq: TransformNode,
  piernaDer: TransformNode,
  rodillaIzq: TransformNode,
  rodillaDer: TransformNode,
  brazoIzq: TransformNode,
  brazoDer: TransformNode,
  codoIzq: TransformNode,
  codoDer: TransformNode,
  obstaculos: AbstractMesh[],
  estado: EstadoControl
): void {
  const teclas: Record<string, boolean> = {};
  window.addEventListener("keydown", (e) => { teclas[e.key.toLowerCase()] = true; });
  window.addEventListener("keyup", (e) => { teclas[e.key.toLowerCase()] = false; });

  const velocidadCaminar = 0.06;
  const velocidadGiro = 0.045;
  let tiempoAnimacion = 0;

  const fuerzaSalto = 3.2;
  const gravedad = 9;
  let velocidadY = 0;
  let enElAire = false;

  const torso = scene.getMeshByName("torso_jugador") as Mesh;
  const cabeza = scene.getMeshByName("cabeza_jugador") as Mesh;
  const torsoBaseY = torso.position.y;
  const cabezaBaseY = cabeza.position.y;

  const anguloMaxRodilla = 0.9;
  const anguloMaxCodo = 0.25;
  const codoBase = 0.3;

  scene.onBeforeRenderObservable.add(() => {
    if (estado.entidadActiva !== "personaje") return;

    const dt = scene.getEngine().getDeltaTime() / 1000;

    let avanzando = 0;
    if (teclas["w"] || teclas["arrowup"]) avanzando = 1;
    else if (teclas["s"] || teclas["arrowdown"]) avanzando = -1;

    if (teclas["a"] || teclas["arrowleft"]) personajeRoot.rotation.y -= velocidadGiro;
    if (teclas["d"] || teclas["arrowright"]) personajeRoot.rotation.y += velocidadGiro;

    const posAnterior = personajeRoot.position.clone();

    if (avanzando !== 0) {
      personajeRoot.position.x += Math.sin(personajeRoot.rotation.y) * velocidadCaminar * avanzando;
      personajeRoot.position.z += Math.cos(personajeRoot.rotation.y) * velocidadCaminar * avanzando;

      tiempoAnimacion += dt;
      const fase = tiempoAnimacion * 9;
      const balanceo = Math.sin(fase) * 0.5;

      piernaIzq.rotation.x = balanceo;
      piernaDer.rotation.x = -balanceo;
      rodillaIzq.rotation.x = Math.max(0, Math.cos(fase)) * anguloMaxRodilla;
      rodillaDer.rotation.x = Math.max(0, -Math.cos(fase)) * anguloMaxRodilla;

      brazoIzq.rotation.x = -balanceo * 0.7;
      brazoDer.rotation.x = balanceo * 0.7;
      codoIzq.rotation.x = codoBase + Math.max(0, Math.cos(fase)) * anguloMaxCodo;
      codoDer.rotation.x = codoBase + Math.max(0, -Math.cos(fase)) * anguloMaxCodo;

      const rebote = Math.abs(Math.sin(fase)) * 0.04;
      torso.position.y = torsoBaseY + rebote;
      cabeza.position.y = cabezaBaseY + rebote * 0.6;
      torso.rotation.z = balanceo * 0.08;
    } else if (!enElAire) {
      piernaIzq.rotation.x = 0;
      piernaDer.rotation.x = 0;
      rodillaIzq.rotation.x = 0;
      rodillaDer.rotation.x = 0;
      brazoIzq.rotation.x = 0;
      brazoDer.rotation.x = 0;
      codoIzq.rotation.x = codoBase;
      codoDer.rotation.x = codoBase;
      torso.position.y = torsoBaseY;
      cabeza.position.y = cabezaBaseY;
      torso.rotation.z = 0;
    }

    if (teclas[" "] && !enElAire) {
      velocidadY = fuerzaSalto;
      enElAire = true;
    }

    if (enElAire) {
      personajeRoot.position.y += velocidadY * dt;
      velocidadY -= gravedad * dt;

      if (personajeRoot.position.y <= 0) {
        personajeRoot.position.y = 0;
        velocidadY = 0;
        enElAire = false;
      }
    }

    torso.computeWorldMatrix(true);
    const choco = obstaculos.some((o) => torso.intersectsMesh(o, true));
    if (choco) {
      personajeRoot.position.copyFrom(posAnterior);
    }
  });
}