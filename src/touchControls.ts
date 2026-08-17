// Traduce toques en los botones a las mismas teclas que ya escucha carControls.ts,
// simulando eventos de teclado. Así no duplicamos la lógica de movimiento.
export function setupTouchControls(): void {
  const mapeo: Record<string, string> = {
    btnAdelante: "w",
    btnAtras: "s",
    btnIzq: "a",
    btnDer: "d",
  };

  Object.entries(mapeo).forEach(([idBoton, tecla]) => {
    const boton = document.getElementById(idBoton);
    if (!boton) return;

    const presionar = (e: Event) => {
      e.preventDefault();
      window.dispatchEvent(new KeyboardEvent("keydown", { key: tecla }));
    };
    const soltar = (e: Event) => {
      e.preventDefault();
      window.dispatchEvent(new KeyboardEvent("keyup", { key: tecla }));
    };

    boton.addEventListener("touchstart", presionar);
    boton.addEventListener("touchend", soltar);
    boton.addEventListener("touchcancel", soltar);

    boton.addEventListener("mousedown", presionar);
    boton.addEventListener("mouseup", soltar);
    boton.addEventListener("mouseleave", soltar);
  });
}