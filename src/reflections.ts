import { Scene, Mesh, AbstractMesh, MirrorTexture, Plane, StandardMaterial, Color3 } from "@babylonjs/core";

// Convierte el suelo en un plano reflectante tipo "asfalto mojado": refleja
// los edificios y sus ventanas encendidas. Es el truco de mayor impacto
// visual por menor esfuerzo para una escena de atardecer/noche — el ojo
// lo nota de inmediato, sin necesitar texturas ni modelos nuevos.
export function setupReflectiveGround(scene: Scene, suelo: Mesh, mallasAReflejar: AbstractMesh[]): void {  const mirror = new MirrorTexture("mirrorSuelo", { ratio: 0.5 }, scene, true);
  mirror.mirrorPlane = new Plane(0, -1, 0, 0); // el suelo está en y = 0
  mirror.level = 0.15; // intensidad del reflejo — sutil pero notorio, no como espejo perfecto
  mirror.renderList = mallasAReflejar;

  const mat = suelo.material as StandardMaterial;
  mat.diffuseColor = new Color3(0.15, 0.15, 0.17); // más oscuro, para que el reflejo resalte encima
  mat.reflectionTexture = mirror;
}