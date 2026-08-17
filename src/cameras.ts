import { Scene, ArcRotateCamera, FreeCamera, Vector3, TransformNode } from "@babylonjs/core";

export type ModoCamara = "conducir" | "explorar";

// Arma las dos cámaras y devuelve una función para alternar entre ellas.
export function setupCameras(scene: Scene, canvas: HTMLCanvasElement, carRoot: TransformNode) {
  // --- Cámara conducir: detrás y arriba del auto, lo sigue por ser su hija ---
  const camConducir = new FreeCamera("camConducir", new Vector3(0, 3, -8), scene);
  camConducir.parent = carRoot;
  camConducir.setTarget(new Vector3(0, 1, 0));

  // --- Cámara explorar: orbita alrededor de un punto fijo (donde esté el auto al activarla) ---
  const camExplorar = new ArcRotateCamera(
    "camExplorar",
    -Math.PI / 2,   // alpha: ángulo horizontal inicial
    Math.PI / 3,    // beta: ángulo vertical inicial (evita quedar mirando desde el piso)
    10,             // radio: distancia inicial
    Vector3.Zero(),
    scene
  );
  camExplorar.lowerRadiusLimit = 4;   // no dejar acercarse tanto que se meta dentro del auto
  camExplorar.upperRadiusLimit = 25;  // ni alejarse tanto que se pierda
  camExplorar.wheelPrecision = 30;    // sensibilidad del zoom con scroll/pellizco
  camExplorar.wheelPrecision = 30;
camExplorar.lowerBetaLimit = 0.15;              // no dejar mirar desde abajo del suelo
camExplorar.upperBetaLimit = Math.PI / 2.1;     // no dejar llegar a vista totalmente cenital/plana

  let modoActual: ModoCamara = "conducir";
  scene.activeCamera = camConducir;
  camConducir.attachControl(canvas, true);

  function alternarModo(): void {
    if (modoActual === "conducir") {
      camExplorar.setTarget(carRoot.position.clone());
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

    return { alternarModo, getModo: () => modoActual, camConducir, camExplorar };
}