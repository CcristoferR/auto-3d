import { Scene, TransformNode, Vector3 } from "@babylonjs/core";
import { crearPersonajeVisual } from "./personaje";

export function crearPeatonAutonomo(scene: Scene): TransformNode {
  const { root, piernaIzq, piernaDer, brazoIzq, brazoDer } = crearPersonajeVisual(scene, "npc");

  const xVereda = -7.3;
  root.position = new Vector3(xVereda, 0, -38);

  const rangoRecorrido = 38;
  const velocidad = 1.2;
  let direccion = 1;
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
    brazoIzq.rotation.x = -balanceo;
    brazoDer.rotation.x = balanceo;
  });

  return root;
}