import { Scene, TransformNode, Vector3, Mesh } from "@babylonjs/core";
import { crearPersonajeVisual } from "./personaje";

export interface OpcionesPeaton {
  nombre: string; // identificador único — necesario para no mezclar animaciones entre peatones
  xVereda: number; // -7.3 (izquierda) o 7.3 (derecha)
  zInicial: number;
  direccionInicial?: number; // 1 = hacia adelante, -1 = hacia atrás
  velocidad?: number;
}

// Peatón de ambiente: camina solo, sin controles. Se puede llamar varias
// veces con distintas opciones para tener varios a la vez, cada uno con
// su propio recorrido y ritmo — así no se ven como clones sincronizados.
export function crearPeatonAutonomo(scene: Scene, opciones: OpcionesPeaton): TransformNode {
  const { root, piernaIzq, piernaDer, brazoIzq, brazoDer } = crearPersonajeVisual(scene, opciones.nombre);

  const torso = scene.getMeshByName(`torso_${opciones.nombre}`) as Mesh;
  const cabeza = scene.getMeshByName(`cabeza_${opciones.nombre}`) as Mesh;
  const torsoBaseY = torso.position.y;
  const cabezaBaseY = cabeza.position.y;

  root.position = new Vector3(opciones.xVereda, 0, opciones.zInicial);

  const rangoRecorrido = 38;
  const velocidad = opciones.velocidad ?? 1.2;
  let direccion = opciones.direccionInicial ?? 1;
  let tiempo = 0;

  scene.onBeforeRenderObservable.add(() => {
    const dt = scene.getEngine().getDeltaTime() / 1000;
    tiempo += dt;

    root.position.z += direccion * velocidad * dt;
    if (root.position.z > rangoRecorrido) direccion = -1;
    if (root.position.z < -rangoRecorrido) direccion = 1;
    root.rotation.y = direccion > 0 ? 0 : Math.PI;

    const balanceo = Math.sin(tiempo * 6) * 0.5;
    piernaIzq.rotation.x = balanceo;
    piernaDer.rotation.x = -balanceo;
    brazoIzq.rotation.x = -balanceo * 0.7; // brazos con un poco menos de amplitud que las piernas
    brazoDer.rotation.x = balanceo * 0.7;

    // Rebote vertical leve + inclinación lateral sutil, sincronizados con
    // el paso — es el detalle que más se lee como "caminata real" sin
    // agregar geometría ni perder la estética simple.
    const rebote = Math.abs(Math.sin(tiempo * 6)) * 0.04;
    torso.position.y = torsoBaseY + rebote;
    cabeza.position.y = cabezaBaseY + rebote * 0.6;
    torso.rotation.z = balanceo * 0.08;
  });

  return root;
}