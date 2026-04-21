// Update the view according to the given State.
// All dependencies on SVG and HTML are isolated to this file.
export { updateView };

import { State, Viewport, Block, Tetromino, Cube } from "./types";
import { attr } from "./util";

function updateView(onFinish: () => void) {
  return function (s: State): void {
    /** Create canvas elements */
    const svg = document.querySelector("#svgCanvas") as SVGGraphicsElement &
        HTMLElement,
      preview = document.querySelector("#svgPreview") as SVGGraphicsElement &
        HTMLElement,
      gameover = document.querySelector("#gameOver") as SVGGraphicsElement &
        HTMLElement,
      container = document.querySelector("#main") as HTMLElement;

    /** Initialize canvas */
    svg.setAttribute("height", `${Viewport.CANVAS_HEIGHT}`);
    svg.setAttribute("width", `${Viewport.CANVAS_WIDTH}`);
    preview.setAttribute("height", `${Viewport.PREVIEW_HEIGHT}`);
    preview.setAttribute("width", `${Viewport.PREVIEW_WIDTH}`);

    /** Text fields */
    const levelText = document.querySelector("#levelText") as HTMLElement,
      scoreText = document.querySelector("#scoreText") as HTMLElement,
      highScoreText = document.querySelector("#highScoreText") as HTMLElement;
        
    (function setText() {
      levelText.innerHTML = `${s.level}`;
      scoreText.innerHTML = `${s.score}`;
      highScoreText.innerHTML = `${s.highscore}`;
    })();

    /** Rendering (side effects) */

    /**
     * Displays a SVG element on the canvas. Brings to foreground.
     * @param elem SVG element to display
     */
    const show = (elem: SVGGraphicsElement) => {
      elem.setAttribute("visibility", "visible");
      elem.parentNode!.appendChild(elem);
    };

    /**
     * Hides a SVG element on the canvas.
     * @param elem SVG element to hide
     */
    const hide = (elem: SVGGraphicsElement) =>
      elem.setAttribute("visibility", "hidden");

    /**
     * Creates an SVG element with the given properties.
     *
     * See https://developer.mozilla.org/en-US/docs/Web/SVG/Element for valid
     * element names and properties.
     *
     * @param namespace Namespace of the SVG element
     * @param name SVGElement name
     * @param props Properties to set on the SVG element
     * @returns SVG element
     */
    const createSvgElement = (
      namespace: string | null,
      name: string,
      props: Record<string, string> = {}
    ) => {
      const elem = document.createElementNS(namespace, name) as SVGElement;
      Object.entries(props).forEach(([k, v]) => elem.setAttribute(k, v));
      return elem;
    };

    /**
     * Update the body view by create a new body view
     *
     * See https://developer.mozilla.org/en-US/docs/Web/SVG/Element for valid
     * element names and properties.
     *
     * @param rootSVG HTMLElement
     * @param t Tetromino
     */
    const updateBodyView = (rootSVG: HTMLElement) => (t: Tetromino) => {
      function createBodyView() {
        const v = createSvgElement(rootSVG.namespaceURI, "g");
        t.cubes.forEach(_ => {
          const cubeSVG = createSvgElement(v.namespaceURI, "rect");
          v.appendChild(cubeSVG);
        });
        attr(v, { id: t.id + s.tetriminoes.length, fill: t.fill });
        rootSVG.appendChild(v);

        return v;
      }
      
      const v = document.getElementById(t.id + s.tetriminoes.length) || createBodyView();
      Array.from(v.children).forEach((cubeSVG, i) =>
        attr(cubeSVG, { x: t.cubes[i].x, y: t.cubes[i].y, height: t.cubes[i].height, width: t.cubes[i].width })
      );
    };

    updateBodyView(svg)(s.current);

    if (s.gameEnd) {
      show(gameover);
    } else {
      hide(gameover);
    }
  };
}
