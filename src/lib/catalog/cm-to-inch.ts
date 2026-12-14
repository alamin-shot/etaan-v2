const CM_PER_INCH = 2.54;

// Centimetres → inches, to the nearest half inch (how a tape measure is read).
export function cmToInch(cm: number) {
  return Math.round((cm / CM_PER_INCH) * 2) / 2;
}
