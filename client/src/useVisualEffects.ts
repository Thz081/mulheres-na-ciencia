import { useReducedMotion } from "./useReducedMotion";

let webGL: boolean | undefined;

function supportsWebGL() {
  if (webGL === undefined) {
    const context = document.createElement("canvas").getContext("webgl2");
    webGL = context !== null;
    context?.getExtension("WEBGL_lose_context")?.loseContext();
  }
  return webGL;
}

export function useVisualEffects() {
  const reduced = useReducedMotion();
  return !reduced && supportsWebGL();
}
