export const PYODIDE_VERSION = "314.0.8";
export const PYODIDE_INDEX_URL = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;

/** The two big downloads, with their uncompressed sizes (used for the progress bar). */
export const PYODIDE_FILES = [
  { name: "pyodide.asm.wasm", bytes: 9_597_892 },
  { name: "python_stdlib.zip", bytes: 2_545_550 },
];

/** Runs longer than this are stopped (infinite-loop guard). */
export const RUN_TIMEOUT_MS = 5000;

/** Most output lines shown for one run. */
export const MAX_OUTPUT_LINES = 2000;
