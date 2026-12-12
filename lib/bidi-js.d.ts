declare module "bidi-js" {
  type Embedding = {
    levels: Uint8Array;
    paragraphs: { start: number; end: number; level: number }[];
  };
  export default function bidiFactory(): {
    getEmbeddingLevels(
      text: string,
      explicitDirection?: "ltr" | "rtl",
    ): Embedding;
    getReorderedIndices(
      text: string,
      embedding: Embedding,
      start?: number,
      end?: number,
    ): number[];
    getMirroredCharacter(character: string): string | null;
  };
}
