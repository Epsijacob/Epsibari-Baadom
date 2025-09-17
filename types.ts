
export interface UploadedImage {
  base64: string;
  mimeType: string;
  previewUrl: string;
}

export interface GeneratedResult {
  image: string | null;
  text: string | null;
}
