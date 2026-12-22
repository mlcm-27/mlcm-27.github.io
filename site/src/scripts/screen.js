// Both the canvas and static prints use diagonal rows of variable-radius dots.
export function dotRadius(tone) {
  return .808 * Math.sqrt(tone) + .36 * tone ** 6
}

// Pixel spacing between adjacent rows in the printed PNG masks.
export const printStep = 4
