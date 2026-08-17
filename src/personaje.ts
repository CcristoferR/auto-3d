import { Scene, MeshBuilder, StandardMaterial, Color3, TransformNode } from "@babylonjs/core";

export interface PersonajeMeshes {
  root: TransformNode;
  piernaIzq: TransformNode;   // pivote de cadera — mueve todo el muslo+pantorrilla+zapato
  piernaDer: TransformNode;
  rodillaIzq: TransformNode;  // pivote de rodilla — mueve solo pantorrilla+zapato
  rodillaDer: TransformNode;
  brazoIzq: TransformNode;    // pivote de hombro — mueve todo el brazo
  brazoDer: TransformNode;
  codoIzq: TransformNode;     // pivote de codo — mueve solo antebrazo+mano
  codoDer: TransformNode;
}

export function crearPersonajeVisual(scene: Scene, nombre: string): PersonajeMeshes {
  const root = new TransformNode(`personajeRoot_${nombre}`, scene);

  const matRopa = new StandardMaterial(`matRopa_${nombre}`, scene);
  matRopa.diffuseColor = nombre === "jugador" ? new Color3(0.15, 0.35, 0.2) : new Color3(0.15, 0.25, 0.45);

  const matPiel = new StandardMaterial(`matPiel_${nombre}`, scene);
  matPiel.diffuseColor = new Color3(0.75, 0.55, 0.4);

  const matPantalon = new StandardMaterial(`matPantalon_${nombre}`, scene);
  matPantalon.diffuseColor = new Color3(0.12, 0.12, 0.15);

  const matZapato = new StandardMaterial(`matZapato_${nombre}`, scene);
  matZapato.diffuseColor = new Color3(0.05, 0.04, 0.04);

  const torso = MeshBuilder.CreateCapsule(`torso_${nombre}`, { height: 0.6, radius: 0.16 }, scene);
  torso.position.y = 1.05;
  torso.parent = root;
  torso.material = matRopa;

  const cabeza = MeshBuilder.CreateSphere(`cabeza_${nombre}`, { diameter: 0.26 }, scene);
  cabeza.position.y = 1.5;
  cabeza.parent = root;
  cabeza.material = matPiel;

  const { caderaPivote: piernaIzq, rodillaPivote: rodillaIzq } = crearPierna(scene, `izq_${nombre}`, -0.09, matPantalon, matZapato, root);
  const { caderaPivote: piernaDer, rodillaPivote: rodillaDer } = crearPierna(scene, `der_${nombre}`, 0.09, matPantalon, matZapato, root);

  const { hombroPivote: brazoIzq, codoPivote: codoIzq } = crearBrazo(scene, `izq_${nombre}`, -0.22, matRopa, matPiel, root);
  const { hombroPivote: brazoDer, codoPivote: codoDer } = crearBrazo(scene, `der_${nombre}`, 0.22, matRopa, matPiel, root);

  return { root, piernaIzq, piernaDer, rodillaIzq, rodillaDer, brazoIzq, brazoDer, codoIzq, codoDer };
}

// Pierna en dos piezas articuladas: el pivote de cadera mueve el muslo
// completo, y un segundo pivote de rodilla — hijo del de cadera — mueve
// solo la pantorrilla y el zapato, independiente del vaivén general.
function crearPierna(
  scene: Scene,
  nombre: string,
  offsetX: number,
  matPantalon: StandardMaterial,
  matZapato: StandardMaterial,
  padre: TransformNode
): { caderaPivote: TransformNode; rodillaPivote: TransformNode } {
  const caderaPivote = new TransformNode(`caderaPivote_${nombre}`, scene);
  caderaPivote.position.set(offsetX, 0.75, 0);
  caderaPivote.parent = padre;

  const muslo = MeshBuilder.CreateCylinder(`muslo_${nombre}`, { height: 0.29, diameter: 0.1 }, scene);
  muslo.position.y = -0.145;
  muslo.parent = caderaPivote;
  muslo.material = matPantalon;

  const rodillaPivote = new TransformNode(`rodillaPivote_${nombre}`, scene);
  rodillaPivote.position.set(0, -0.29, 0); // a la altura de la rodilla
  rodillaPivote.parent = caderaPivote;

  const pantorrilla = MeshBuilder.CreateCylinder(`pantorrilla_${nombre}`, { height: 0.29, diameter: 0.08 }, scene);
  pantorrilla.position.y = -0.145;
  pantorrilla.parent = rodillaPivote;
  pantorrilla.material = matPantalon;

  const zapato = MeshBuilder.CreateBox(`zapato_${nombre}`, { width: 0.12, height: 0.08, depth: 0.22 }, scene);
  zapato.position.set(0, -0.3, 0.06);
  zapato.parent = rodillaPivote;
  zapato.material = matZapato;

  return { caderaPivote, rodillaPivote };
}

// Brazo en dos piezas: el pivote de hombro mueve el brazo completo, y un
// pivote de codo — hijo del de hombro — mueve solo el antebrazo y la mano.
function crearBrazo(
  scene: Scene,
  nombre: string,
  offsetX: number,
  matManga: StandardMaterial,
  matPiel: StandardMaterial,
  padre: TransformNode
): { hombroPivote: TransformNode; codoPivote: TransformNode } {
  const hombroPivote = new TransformNode(`hombroPivote_${nombre}`, scene);
  hombroPivote.position.set(offsetX, 1.3, 0);
  hombroPivote.parent = padre;

  const brazoSuperior = MeshBuilder.CreateCylinder(`brazoSuperior_${nombre}`, { height: 0.25, diameter: 0.095 }, scene);
  brazoSuperior.position.y = -0.125;
  brazoSuperior.parent = hombroPivote;
  brazoSuperior.material = matManga;

  const codoPivote = new TransformNode(`codoPivote_${nombre}`, scene);
  codoPivote.position.set(0, -0.25, 0); // a la altura del codo
  codoPivote.parent = hombroPivote;

  const antebrazo = MeshBuilder.CreateCylinder(`antebrazo_${nombre}`, { height: 0.25, diameter: 0.08 }, scene);
  antebrazo.position.y = -0.125;
  antebrazo.parent = codoPivote;
  antebrazo.material = matManga;

  const mano = MeshBuilder.CreateSphere(`mano_${nombre}`, { diameter: 0.1 }, scene);
  mano.position.y = -0.27;
  mano.parent = codoPivote;
  mano.material = matPiel;

  return { hombroPivote, codoPivote };
}