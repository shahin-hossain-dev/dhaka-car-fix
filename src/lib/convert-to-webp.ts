const MAX_DIMENSION = 1600;
const TARGET_BYTES = 30 * 1024; // aim for ~20-30KB output
const QUALITY_STEPS = [0.75, 0.6, 0.5, 0.4, 0.32];

/**
 * Client-only: downscales (max 1600px on the longest side) and re-encodes an
 * image as WebP via a canvas, stepping quality down until the result fits
 * TARGET_BYTES (or the lowest quality step is reached). A 1MB photo typically
 * comes out around 20-30KB.
 */
export function convertToWebP(file: File): Promise<Blob> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith("image/")) {
      return reject("Not an image file");
    }

    const img = new Image();
    const reader = new FileReader();

    reader.onload = () => (img.src = reader.result as string);
    reader.onerror = () => reject("File read error");
    img.onerror = () => reject("Invalid image file");

    img.onload = () => {
      const scale = Math.min(1, MAX_DIMENSION / Math.max(img.naturalWidth, img.naturalHeight));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.naturalWidth * scale);
      canvas.height = Math.round(img.naturalHeight * scale);

      canvas.getContext("2d")!.drawImage(img, 0, 0, canvas.width, canvas.height);

      const tryQuality = (step: number) => {
        canvas.toBlob(
          (blob) => {
            if (!blob) return reject("WebP conversion failed");
            const isLastStep = step === QUALITY_STEPS.length - 1;
            if (blob.size <= TARGET_BYTES || isLastStep) {
              resolve(blob);
            } else {
              tryQuality(step + 1);
            }
          },
          "image/webp",
          QUALITY_STEPS[step],
        );
      };

      tryQuality(0);
    };

    reader.readAsDataURL(file);
  });
}
