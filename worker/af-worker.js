/* worker/af-worker.js split into 2 small parts for audit (maximum-split pilot; behaviour unchanged).
   The parts, in original order: af-worker-01.js, af-worker-02.js. This file only re-exports them. */
export * from "./af-worker-01.js";
export * from "./af-worker-02.js";
export { default } from "./af-worker-01.js";
