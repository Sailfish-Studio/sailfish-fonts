// Vite asset queries: `?url` resolves to the emitted asset URL, `?inline` resolves
// to an inlined data URI. Declared here so `tsc` can type-check the imports while
// Vite (and Vitest) resolve them at build time.
declare module '*.woff2?url' {
  const url: string;
  export default url;
}

declare module '*.woff2?inline' {
  const dataUri: string;
  export default dataUri;
}
