import { Scene, MeshBuilder, StandardMaterial, Color3, TransformNode } from "@babylonjs/core";

export interface PersonajeMeshes {
  root: TransformNode;
  piernaIzq: TransformNode;
  piernaDer: TransformNode;
  brazoIzq: TransformNode;
  brazoDer: TransformNode;
}

// Construye SOLO la parte visual de un personaje (torso, cabeza, brazos con
// manos, piernas). No lo mueve — eso lo decide quien lo use: personajeNPC.ts
// (camina solo) o personajeControls.ts (lo maneja el usuario).
export function crearPersonajeVisual(scene: Scene, nombre: string): PersonajeMeshes {
  const root = new TransformNode(`personajeRoot_${nombre}`, scene);

  const matRopa = new StandardMaterial(`matRopa_${nombre}`, scene);
  matRopa.diffuseColor = nombre === "jugador" ? new Color3(0.15, 0.35, 0.2) : new Color3(0.15, 0.25, 0.45);

  const matPiel = new StandardMaterial(`matPiel_${nombre}`, scene);
  matPiel.diffuseColor = new Color3(0.75, 0.55, 0.4);

  const matPantalon = new StandardMaterial(`matPantalon_${nombre}`, scene);
  matPantalon.diffuseColor = new Color3(0.12, 0.12, 0.15);

  const torso = MeshBuilder.CreateCapsule(`torso_${nombre}`, { height: 0.6, radius: 0.16 }, scene);
  torso.position.y = 1.05;
  torso.parent = root;
  torso.material = matRopa;

  const cabeza = MeshBuilder.CreateSphere(`cabeza_${nombre}`, { diameter: 0.26 }, scene);
  cabeza.position.y = 1.5;
  cabeza.parent = root;
  cabeza.material = matPiel;

  const piernaIzq = crearPierna(scene, `izq_${nombre}`, -0.09, matPantalon, root);
  const piernaDer = crearPierna(scene, `der_${nombre}`, 0.09, matPantalon, root);

  const brazoIzq = crearBrazo(scene, `izq_${nombre}`, -0.22, matRopa, matPiel, root);
  const brazoDer = crearBrazo(scene, `der_${nombre}`, 0.22, matRopa, matPiel, root);

  return { root, piernaIzq, piernaDer, brazoIzq, brazoDer };
}

function crearPierna(scene: Scene, nombre: string, offsetX: number, mat: StandardMaterial, padre: TransformNode): TransformNode {
  const pivote = new TransformNode(`piernaPivote_${nombre}`, scene);
  pivote.position.set(offsetX, 0.75, 0);
  pivote.parent = padre;

  const pierna = MeshBuilder.CreateCylinder(`pierna_${nombre}`, { height: 0.55, diameter: 0.09 }, scene);
  pierna.position.y = -0.28;
  pierna.parent = pivote;
  pierna.material = mat;

  return pivote;
}

// Brazo con mano: pivote en el hombro para que balancee como una bisagra
// real, un cilindro para el brazo (color de manga) y una esfera chica al
// final para la mano (color piel) — mismo patrón que la pierna.
function crearBrazo(scene: Scene, nombre: string, offsetX: number, matManga: StandardMaterial, matPiel: StandardMaterial, padre: TransformNode): TransformNode {
  const pivote = new TransformNode(`brazoPivote_${nombre}`, scene);
  pivote.position.set(offsetX, 1.3, 0);
  pivote.parent = padre;

  const brazo = MeshBuilder.CreateCylinder(`brazo_${nombre}`, { height: 0.5, diameter: 0.09 }, scene);
  brazo.position.y = -0.25;
  brazo.parent = pivote;
  brazo.material = matManga;

  const mano = MeshBuilder.CreateSphere(`mano_${nombre}`, { diameter: 0.1 }, scene);
  mano.position.y = -0.52;
  mano.parent = pivote;
  mano.material = matPiel;

  return pivote;
}