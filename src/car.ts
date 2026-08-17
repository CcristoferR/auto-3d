import { Scene, MeshBuilder, StandardMaterial, Color3, TransformNode, Vector3 } from "@babylonjs/core";

// El auto es un TransformNode que agrupa todas sus piezas (carrocería,
// cabina, ruedas, luces). Hoy son formas simples; cuando llegue el modelo
// .glb real, se reemplaza el contenido de esta función y el resto del
// proyecto sigue igual, porque todo cuelga del mismo nodo padre.
export function createCar(scene: Scene): TransformNode {
  const carRoot = new TransformNode("carRoot", scene);
  carRoot.position = new Vector3(0, 0, -20);

  const matCarroceria = new StandardMaterial("matCarroceria", scene);
  matCarroceria.diffuseColor = new Color3(0.75, 0.08, 0.08);
  matCarroceria.specularColor = new Color3(0.25, 0.25, 0.25); // brillo tipo pintura de auto

  const carroceria = MeshBuilder.CreateBox("carroceria", { width: 2, height: 0.9, depth: 4 }, scene);
  carroceria.position.y = 0.55;
  carroceria.parent = carRoot;
  carroceria.material = matCarroceria;
  carroceria.receiveShadows = true;

  // Cabina/techo: caja más angosta y corta, da silueta reconocible de auto.
  const matCabina = new StandardMaterial("matCabina", scene);
  matCabina.diffuseColor = new Color3(0.08, 0.09, 0.12);
  const cabina = MeshBuilder.CreateBox("cabina", { width: 1.6, height: 0.55, depth: 1.8 }, scene);
  cabina.position.set(0, 1.15, -0.3);
  cabina.parent = carRoot;
  cabina.material = matCabina;

  // Ruedas: cilindros rotados 90° para que el "tubo" quede horizontal, como un neumático.
  const matRueda = new StandardMaterial("matRueda", scene);
  matRueda.diffuseColor = new Color3(0.05, 0.05, 0.05);

  const posicionesRuedas: [number, number, number][] = [
    [-1.05, 0.35, 1.3], [1.05, 0.35, 1.3],
    [-1.05, 0.35, -1.3], [1.05, 0.35, -1.3],
  ];
  posicionesRuedas.forEach(([x, y, z], i) => {
    const rueda = MeshBuilder.CreateCylinder(`rueda_${i}`, { diameter: 0.7, height: 0.4 }, scene);
    rueda.rotation.z = Math.PI / 2;
    rueda.position.set(x, y, z);
    rueda.parent = carRoot;
    rueda.material = matRueda;
  });

  // Faros delanteros: emisivos, para que el GlowLayer les dé un halo visible.
  const matFaro = new StandardMaterial("matFaro", scene);
  matFaro.diffuseColor = new Color3(1, 1, 0.9);
  matFaro.emissiveColor = new Color3(1, 0.95, 0.7);

  [-0.7, 0.7].forEach((x) => {
    const faro = MeshBuilder.CreateBox(`faro_${x}`, { width: 0.35, height: 0.2, depth: 0.1 }, scene);
    faro.position.set(x, 0.6, 2.02);
    faro.parent = carRoot;
    faro.material = matFaro;
  });

  // Luces traseras: mismo truco, en rojo.
  const matStop = new StandardMaterial("matStop", scene);
  matStop.diffuseColor = new Color3(0.6, 0, 0);
  matStop.emissiveColor = new Color3(0.9, 0.05, 0.05);

  [-0.7, 0.7].forEach((x) => {
    const stop = MeshBuilder.CreateBox(`stop_${x}`, { width: 0.35, height: 0.2, depth: 0.1 }, scene);
    stop.position.set(x, 0.6, -2.02);
    stop.parent = carRoot;
    stop.material = matStop;
  });

  return carRoot;
}