import { Scene, MeshBuilder, StandardMaterial, Color3, Mesh } from "@babylonjs/core";

export function createWorld(scene: Scene): Mesh[] {
  const suelo = MeshBuilder.CreateGround("suelo", { width: 100, height: 100 }, scene);
  const matSuelo = new StandardMaterial("matSuelo", scene);
  matSuelo.diffuseColor = new Color3(0.3, 0.3, 0.3);
  suelo.material = matSuelo;

  const matEdificio = new StandardMaterial("matEdificio", scene);
  matEdificio.diffuseColor = new Color3(0.6, 0.55, 0.5);

  for (let i = 0; i < 5; i++) {
    const alturaAleatoria = 4 + Math.random() * 6;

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

  const pisoGarage = crearGarage(scene);

  // Se devuelven las mallas "pisables" para que WebXR sepa dónde puede
  // moverse el usuario en modo inmersivo.
  return [suelo, pisoGarage];
}

function crearGarage(scene: Scene): Mesh {
  const posX = 30;
  const posZ = 0;

  const matGarage = new StandardMaterial("matGarage", scene);
  matGarage.diffuseColor = new Color3(0.45, 0.4, 0.35);

  const piso = MeshBuilder.CreateBox("garagePiso", { width: 12, depth: 12, height: 0.2 }, scene);
  piso.position.set(posX, 0.1, posZ);
  piso.material = matGarage;

  const techo = MeshBuilder.CreateBox("garageTecho", { width: 12, depth: 12, height: 0.3 }, scene);
  techo.position.set(posX, 4, posZ);
  techo.material = matGarage;

  const offsets = [[-5.5, -5.5], [5.5, -5.5], [-5.5, 5.5], [5.5, 5.5]];
  offsets.forEach(([dx, dz], i) => {
    const pilar = MeshBuilder.CreateBox(`garagePilar_${i}`, { width: 0.4, depth: 0.4, height: 4 }, scene);
    pilar.position.set(posX + dx, 2, posZ + dz);
    pilar.material = matGarage;
  });

  return piso;
}