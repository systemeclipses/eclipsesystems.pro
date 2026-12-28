// Views into the existing 640 × 1138 outfit images. Each product keeps the
// garment actually worn by its model; no alternate product photo is invented.
const garmentViews = {
  1: ["150 185 330 355", "185 525 315 535", "215 1040 310 90"],
  2: ["155 210 350 400", "195 590 290 465", "195 1035 305 95"],
  3: ["135 190 360 410", "195 530 275 550", "230 1050 230 80"],
  4: ["125 180 375 400", "195 535 285 550", "230 1055 210 75"],
  5: ["120 180 400 405", "140 545 335 535", "140 1050 300 80"],
  6: ["125 190 380 390", "165 535 330 545", "145 1050 330 80"],
} as const;

export function runwayProductView(sku: string, imageUrl: string): string | null {
  const match = /^RUNWAY-([1-6])-([0-2])$/.exec(sku);
  if (!match || imageUrl !== `/storefront/runway/model-${match[1]}.webp`) return null;
  return garmentViews[Number(match[1]) as keyof typeof garmentViews][Number(match[2])];
}
