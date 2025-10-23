export function kmToPixels(km, scale = 100) {
  // Converts kilometers to pixels
  return km * scale;
}

export function pixelsToKm(pixels, scale = 100) {
  // Converts pixels to kilometers
  return pixels / scale;
}
