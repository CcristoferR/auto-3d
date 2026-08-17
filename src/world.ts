import { Scene, MeshBuilder, StandardMaterial, Color3 } from "@babylonjs/core";// Construye el suelo, los edificios (ciudad) y el garage.
// Todo con cajas por ahora — se reemplaza por modelos reales después,
// sin tocar el resto del proyecto.
export function createWorld(scene: Scene): void {
  // --- Suelo grande, sirve de "calle" y terreno general ---
  const suelo = MeshBuilder.CreateGround("suelo", { width: 100, height: 100 }, scene);
  const matSuelo = new StandardMaterial("matSuelo", scene);
  matSuelo.diffuseColor = new Color3(0.3, 0.3, 0.3); // gris asfalto
  suelo.material = matSuelo;

  // --- Edificios: una fila de cajas a cada lado de la "calle" ---
  const matEdificio = new StandardMaterial("matEdificio", scene);
  matEdificio.diffuseColor = new Color3(0.6, 0.55, 0.5);

  for (let i = 0; i < 5; i++) {
    const alturaAleatoria = 4 + Math.random() * 6; // entre 4 y 10 de alto

    const edificioIzq = MeshBuilder.CreateBox(`edificio_izq_${i}`, {
      width: 4, depth: 4, height: alturaAleatoria,
    }, scene);
    edificioIzq.position.set(-10, alturaAleatoria / 2, i * 8 - 16);
    edificioIzq.material = matEdificio;

    const edificioDer = MeshBuilder.CreateBox(`edificio_der_${i}`, {
      width: 4, depth: 4, height: alturaAleatoria,
    }, scene);
    edificioDer.position.set(10, alturaAleatoria / 2, i * 8 - 16);
    edificioDer.material = matEdificio;
  }

  crearGarage(scene);
}

// Garage tipo estacionamiento techado: piso + 4 pilares + techo. Sin paredes,
// así el auto entra y sale conduciendo sin necesidad de animar una puerta.
function crearGarage(scene: Scene): void {
  const posX = 30; // separado de la ciudad, a un costado
  const posZ = 0;

  const matGarage = new StandardMaterial("matGarage", scene);
  matGarage.diffuseColor = new Color3(0.45, 0.4, 0.35);

  const piso = MeshBuilder.CreateBox("garagePiso", { width: 12, depth: 12, height: 0.2 }, scene);
  piso.position.set(posX, 0.1, posZ);
  piso.material = matGarage;

  const techo = MeshBuilder.CreateBox("garageTecho", { width: 12, depth: 12, height: 0.3 }, scene);
  techo.position.set(posX, 4, posZ);
  techo.material = matGarage;

  const offsets = [
    [-5.5, -5.5], [5.5, -5.5], [-5.5, 5.5], [5.5, 5.5],
  ];
  offsets.forEach(([dx, dz], i) => {
    const pilar = MeshBuilder.CreateBox(`garagePilar_${i}`, { width: 0.4, depth: 0.4, height: 4 }, scene);
    pilar.position.set(posX + dx, 2, posZ + dz);
    pilar.material = matGarage;
  });
}