export interface OrbitParams {
  forwardAmp: number;  // Amplitude of forward precession (0-100)
  backwardAmp: number; // Amplitude of backward precession (0-100)
  speed: number;       // Animation speed multiplier
  showVectors: boolean;
  showComponents: boolean; // Whether to show individual circles
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}
