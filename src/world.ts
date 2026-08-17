import { Scene, MeshBuilder, StandardMaterial, Color3, Mesh } from "@babylonjs/core";

export interface MundoResult {
  floorMeshes: Mesh[];
  obstaculos: Mesh[];
}

const PALETA_EDIFICIOS = [
  new Color3(0.62, 0.56, 0.5),
  new Color3(0.55, 0.42, 0.38),
  new Color3(0.68, 0.6, 0.48),
  new Color3(0.45, 0.45, 0.5),
  new Color3(0.58, 0.5, 0.55),
];

export function createWorld(scene: Scene): MundoResult {
  const suelo = MeshBuilder.CreateGround("suelo", { width: 120, height: 120 }, scene);
  const matSuelo = new StandardMaterial("matSuelo", scene);
  matSuelo.diffuseColor = new Color3(0.28, 0.28, 0.3);
  suelo.material = matSuelo;
  suelo.receiveShadows = true;

  crearMarcasDeCalle(scene);

  const obstaculos: Mesh[] = [];
  const numEdificios = 7;

  for (let i = 0; i < numEdificios; i++) {
    const alturaAleatoria = 5 + Math.random() * 9;
    const z = i * 7 - (numEdificios * 7) / 2;

    const edificioIzq = crearEdificio(scene, `edificio_izq_${i}`, -10, z, alturaAleatoria);
    agregarVentanas(scene, edificioIzq, 1, alturaAleatoria);
    obstaculos.push(edificioIzq);

    const edificioDer = crearEdificio(scene, `edificio_der_${i}`, 10, z, alturaAleatoria);
    agregarVentanas(scene, edificioDer, -1, alturaAleatoria);
    obstaculos.push(edificioDer);
  }

  const { pisoGarage, pilares } = crearGarage(scene);
  obstaculos.push(...pilares);

  return { floorMeshes: [suelo, pisoGarage], obstaculos };
}

function crearEdificio(scene: Scene, nombre: string, x: number, z: number, altura: number): Mesh {
  const edificio = MeshBuilder.CreateBox(nombre, { width: 4, depth: 4, height: altura }, scene);
  edificio.position.set(x, altura / 2, z);

  const mat = new StandardMaterial(`mat_${nombre}`, scene);
  mat.diffuseColor = PALETA_EDIFICIOS[Math.floor(Math.random() * PALETA_EDIFICIOS.length)];
  edificio.material = mat;

  return edificio;
}

// Ventanas con variación: algunas apagadas, algunas encendidas con distinto
// brillo — simula un edificio "vivido" en vez de todas las luces iguales.
function agregarVentanas(scene: Scene, edificio: Mesh, ladoX: number, altura: number): void {
  const filas = Math.max(2, Math.floor(altura / 1.6));
  const columnas = 2;

  for (let f = 0; f < filas; f++) {
    for (let c = 0; c < columnas; c++) {
      const ventana = MeshBuilder.CreateBox(`ventana_${edificio.name}_${f}_${c}`, {
        width: 0.5, height: 0.7, depth: 0.05,
      }, scene);
      ventana.parent = edificio;
      ventana.position.set(ladoX * 2.02, -altura / 2 + 1.2 + f * 1.6, (c - 0.5) * 1.6);

      const matVentana = new StandardMaterial(`matVentana_${edificio.name}_${f}_${c}`, scene);
      const encendida = Math.random() > 0.35; // ~65% de las ventanas encendidas

      if (encendida) {
        const brillo = 0.5 + Math.random() * 0.5; // intensidad variable entre ventanas
        matVentana.diffuseColor = new Color3(0.2, 0.18, 0.1);
        matVentana.emissiveColor = new Color3(1 * brillo, 0.85 * brillo, 0.5 * brillo);
      } else {
        matVentana.diffuseColor = new Color3(0.05, 0.05, 0.07); // ventana apagada, oscura
      }

      ventana.material = matVentana;
    }
  }
}

function crearMarcasDeCalle(scene: Scene): void {
  const matVereda = new StandardMaterial("matVereda", scene);
  matVereda.diffuseColor = new Color3(0.55, 0.55, 0.52);

  [-6.5, 6.5].forEach((x, i) => {
    const vereda = MeshBuilder.CreateBox(`vereda_${i}`, { width: 2.5, depth: 110, height: 0.15 }, scene);
    vereda.position.set(x, 0.08, 0);
    vereda.material = matVereda;
    vereda.receiveShadows = true;
  });

  const matLinea = new StandardMaterial("matLinea", scene);
  matLinea.diffuseColor = new Color3(0.9, 0.85, 0.6);

  for (let z = -50; z <= 50; z += 4) {
    const linea = MeshBuilder.CreateBox(`linea_${z}`, { width: 0.15, depth: 1.6, height: 0.02 }, scene);
    linea.position.set(0, 0.02, z);
    linea.material = matLinea;
  }
}

function crearGarage(scene: Scene): { pisoGarage: Mesh; pilares: Mesh[] } {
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

  const pilares: Mesh[] = [];
  const offsets: [number, number][] = [[-5.5, -5.5], [5.5, -5.5], [-5.5, 5.5], [5.5, 5.5]];
  offsets.forEach(([dx, dz], i) => {
    const pilar = MeshBuilder.CreateBox(`garagePilar_${i}`, { width: 0.4, depth: 0.4, height: 4 }, scene);
    pilar.position.set(posX + dx, 2, posZ + dz);
    pilar.material = matGarage;
    pilares.push(pilar);
  });

  return { pisoGarage: piso, pilares };
}