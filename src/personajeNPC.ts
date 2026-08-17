import { Scene, TransformNode, Vector3, Mesh } from "@babylonjs/core";
import { crearPersonajeVisual } from "./personaje";

export interface OpcionesPeaton {
  nombre: string;
  xVereda: number;
  zInicial: number;
  direccionInicial?: number;
  velocidad?: number;
}

export function crearPeatonAutonomo(scene: Scene, opciones: OpcionesPeaton): TransformNode {
  const {
    root, piernaIzq, piernaDer, rodillaIzq, rodillaDer, brazoIzq, brazoDer, codoIzq, codoDer,
  } = crearPersonajeVisual(scene, opciones.nombre);

  const torso = scene.getMeshByName(`torso_${opciones.nombre}`) as Mesh;
  const cabeza = scene.getMeshByName(`cabeza_${opciones.nombre}`) as Mesh;
  const torsoBaseY = torso.position.y;
  const cabezaBaseY = cabeza.position.y;

  root.position = new Vector3(opciones.xVereda, 0, opciones.zInicial);

  const rangoRecorrido = 38;
  const velocidad = opciones.velocidad ?? 1.2;
  let direccion = opciones.direccionInicial ?? 1;
  let tiempo = 0;
  const frecuencia = 6;

  // Si al probar la rodilla se dobla "hacia adelante" en vez de hacia
  // atrás (como una rodilla real), cambia este número a -0.9.
  const anguloMaxRodilla = 0.9;
  const anguloMaxCodo = 0.25;

  scene.onBeforeRenderObservable.add(() => {
    const dt = scene.getEngine().getDeltaTime() / 1000;
    tiempo += dt;

    root.position.z += direccion * velocidad * dt;
    if (root.position.z > rangoRecorrido) direccion = -1;
    if (root.position.z < -rangoRecorrido) direccion = 1;
    root.rotation.y = direccion > 0 ? 0 : Math.PI;

    const fase = tiempo * frecuencia;
    const balanceo = Math.sin(fase) * 0.5;

    piernaIzq.rotation.x = balanceo;
    piernaDer.rotation.x = -balanceo;

    // La rodilla se dobla solo mientras esa pierna está "en el aire",
    // y queda casi recta al tocar el suelo — como al caminar de verdad.
    rodillaIzq.rotation.x = Math.max(0, Math.cos(fase)) * anguloMaxRodilla;
    rodillaDer.rotation.x = Math.max(0, -Math.cos(fase)) * anguloMaxRodilla;

    brazoIzq.rotation.x = -balanceo * 0.7;
    brazoDer.rotation.x = balanceo * 0.7;

    codoIzq.rotation.x = 0.3 + Math.max(0, Math.cos(fase)) * anguloMaxCodo;
    codoDer.rotation.x = 0.3 + Math.max(0, -Math.cos(fase)) * anguloMaxCodo;

    const rebote = Math.abs(Math.sin(fase)) * 0.04;
    torso.position.y = torsoBaseY + rebote;
    cabeza.position.y = cabezaBaseY + rebote * 0.6;
    torso.rotation.z = balanceo * 0.08;
  });

  return root;
}