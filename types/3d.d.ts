// types/3d.d.ts

// Dichiarazione moduli per file 3D
declare module '*.gltf' {
  const content: string;
  export default content;
}

declare module '*.glb' {
  const content: string;
  export default content;
}

declare module '*.hdr' {
  const content: string;
  export default content;
}

declare module '*.exr' {
  const content: string;
  export default content;
}

// Types per shader files
declare module '*.glsl' {
  const content: string;
  export default content;
}

declare module '*.vert' {
  const content: string;
  export default content;
}

declare module '*.frag' {
  const content: string;
  export default content;
}