// types/react-three.d.ts

import { Object3DNode } from '@react-three/fiber';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';

// Estendi i JSX elements di R3F se necessario
declare module '@react-three/fiber' {
  interface ThreeElements {
    orbitControls: Object3DNode<OrbitControls, typeof OrbitControls>;
  }
}

// Types utili per il progetto
export type Vec3 = [number, number, number];
export type Vec2 = [number, number];

// Type per i punti interattivi
export interface HotspotData {
  id: string;
  position: Vec3;
  label: string;
  description?: string;
  onClick?: () => void;
}

// Type per configurazione scena
export interface SceneConfig {
  camera?: {
    position?: Vec3;
    fov?: number;
    near?: number;
    far?: number;
  };
  controls?: {
    enableDamping?: boolean;
    dampingFactor?: number;
    minDistance?: number;
    maxDistance?: number;
  };
}