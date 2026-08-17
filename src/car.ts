import { Scene, MeshBuilder, Vector3, StandardMaterial, Color3, TransformNode } from "@babylonjs/core";

// El auto es un TransformNode (nodo invisible que agrupa piezas).
// Hoy le colgamos una caja roja. Cuando llegue el modelo .glb real,
// se reemplaza el contenido de esta función y todo lo demás sigue igual.
export function createCar(scene: Scene): TransformNode {
  const carRoot = new TransformNode("carRoot", scene);
  carRoot.position = new Vector3(0, 0, -20); // punto de partida, al inicio de la calle

  const carroceria = MeshBuilder.CreateBox("carroceria", { width: 2, height: 1, depth: 4 }, scene);
  carroceria.position.y = 0.5; // para que "apoye" sobre el suelo, no quede a mitad enterrada
  carroceria.parent = carRoot; // clave: la caja cuelga del nodo padre

  const matAuto = new StandardMaterial("matAuto", scene);
  matAuto.diffuseColor = new Color3(0.8, 0.1, 0.1); // rojo, para distinguirlo del resto
  carroceria.material = matAuto;

  return carRoot;
}