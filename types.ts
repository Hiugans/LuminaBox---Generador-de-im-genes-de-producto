export interface GenerationState {
  isLoading: boolean;
  error: string | null;
  generatedImage: string | null;
}

export interface ImageDimensions {
  width: number;
  height: number;
}
