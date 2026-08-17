import { Scene, ArcRotateCamera, FreeCamera, Vector3, TransformNode } from "@babylonjs/core";

export type ModoCamara = "conducir" | "explorar";

export function setupCameras(scene: Scene, canvas: HTMLCanvasElement, obtenerEntidadActiva: () => TransformNode) {
  const camConducir = new FreeCamera("camConducir", new Vector3(0, 3, -8), scene);

  const camExplorar = new ArcRotateCamera(
    "camExplorar",
    -Math.PI / 2,
    Math.PI / 3,
    10,
    Vector3.Zero(),
    scene
  );
  camExplorar.lowerRadiusLimit = 4;
  camExplorar.upperRadiusLimit = 25;
  camExplorar.wheelPrecision = 30;
  camExplorar.lowerBetaLimit = 0.15;
  camExplorar.upperBetaLimit = Math.PI / 2.1;

  // Reengancha la cámara "conducir" a quien esté activo ahora (auto o
  // personaje), con un offset distinto para cada uno — en vez de crear
  // una tercera cámara.
  function actualizarCamaraSeguimiento(): void {
    const entidad = obtenerEntidadActiva();
    camConducir.parent = entidad;
    const esAuto = entidad.name === "carRoot";
    camConducir.position = esAuto ? new Vector3(0, 3, -8) : new Vector3(0, 1.8, -3.5);
    camConducir.setTarget(esAuto ? new Vector3(0, 1, 0) : new Vector3(0, 1.4, 0));
  }

  actualizarCamaraSeguimiento();

  let modoActual: ModoCamara = "conducir";
  scene.activeCamera = camConducir;
  camConducir.attachControl(canvas, true);

  function alternarModo(): void {
    if (modoActual === "conducir") {
      camExplorar.setTarget(obtenerEntidadActiva().position.clone());
      scene.activeCamera = camExplorar;
      camExplorar.attachControl(canvas, true);
      camConducir.detachControl();
      modoActual = "explorar";
    } else {
      scene.activeCamera = camConducir;
      camConducir.attachControl(canvas, true);
      camExplorar.detachControl();
      modoActual = "conducir";
    }
  }

  return { alternarModo, getModo: () => modoActual, camConducir, camExplorar, actualizarCamaraSeguimiento };
}