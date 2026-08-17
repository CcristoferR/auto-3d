import { Scene, WebXRDefaultExperience, TransformNode, Vector3 } from "@babylonjs/core";

// Configura el modo WebXR inmersivo. El botón de "Entrar en VR" lo agrega
// Babylon automáticamente, y solo aparece si el navegador detecta un visor.
export async function setupWebXR(scene: Scene, floorMeshes: any[], carRoot: TransformNode): Promise<WebXRDefaultExperience> {
  const xr = await scene.createDefaultXRExperienceAsync({
    floorMeshes: floorMeshes, // mallas sobre las que se puede "pisar/teletransportar"
  });

  // Al entrar en VR, ubicamos al usuario dentro del auto, mirando hacia adelante,
  // en vez de dejarlo aparecer flotando en cualquier parte del mundo.
  xr.baseExperience.onStateChangedObservable.add((estado) => {
    if (estado === 2 /* WebXRState.IN_XR */) {
      const posicionEnAuto = carRoot.position.add(new Vector3(0, 1.4, 0));
      xr.baseExperience.camera.position = posicionEnAuto;
    }
  });

  return xr;
}