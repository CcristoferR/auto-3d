import { Scene, TransformNode } from "@babylonjs/core";

// Controla el auto (carRoot) según las teclas presionadas.
// Sin física: solo matemática simple de velocidad + rotación, tipo arcade.
export function setupCarControls(scene: Scene, carRoot: TransformNode): void {
  const teclas: Record<string, boolean> = {};

  window.addEventListener("keydown", (e) => { teclas[e.key.toLowerCase()] = true; });
  window.addEventListener("keyup", (e) => { teclas[e.key.toLowerCase()] = false; });

  const velocidadMax = 0.15;     // qué tan rápido avanza por frame, a máxima velocidad
  const aceleracion = 0.005;     // qué tan rápido llega a la velocidad máxima
  const friccion = 0.003;        // qué tan rápido frena solo al soltar teclas
  const velocidadGiro = 0.03;    // qué tan rápido rota

  let velocidadActual = 0;

  scene.onBeforeRenderObservable.add(() => {
    // Adelante / atrás: sube o baja la velocidad actual, con límites.
    if (teclas["w"] || teclas["arrowup"]) {
      velocidadActual = Math.min(velocidadActual + aceleracion, velocidadMax);
    } else if (teclas["s"] || teclas["arrowdown"]) {
      velocidadActual = Math.max(velocidadActual - aceleracion, -velocidadMax / 2); // reversa más lenta
    } else {
      // Sin tecla presionada: frena solo, acercándose a 0.
      if (velocidadActual > 0) velocidadActual = Math.max(velocidadActual - friccion, 0);
      else if (velocidadActual < 0) velocidadActual = Math.min(velocidadActual + friccion, 0);
    }

    // Girar: solo tiene sentido si el auto se está moviendo (como en la vida real).
    if (Math.abs(velocidadActual) > 0.001) {
      if (teclas["a"] || teclas["arrowleft"]) carRoot.rotation.y -= velocidadGiro;
      if (teclas["d"] || teclas["arrowright"]) carRoot.rotation.y += velocidadGiro;
    }

    // Mover el auto hacia donde está mirando (trigonometría básica).
    carRoot.position.x += Math.sin(carRoot.rotation.y) * velocidadActual;
    carRoot.position.z += Math.cos(carRoot.rotation.y) * velocidadActual;
  });
}