/**
 * Mock data for aquarium features - localhost only, no backend
 */

export const MOCK_TANK_STATE = {
  filterOn: true,
  scumLevel: 0,
  waterLevel: 1,
};

export const MOCK_FISH = [
  {
    id: "orange-1",
    type: "clownfish",
    color: "#FF8A65",
    position: { x: 0.3, y: -0.2, z: 0.1 },
    region: "bottom-right",
  },
  {
    id: "blue-1",
    type: "bluefish",
    color: "#1E3A5F",
    finColor: "#FFD700",
    position: { x: 0, y: 0, z: 0 },
    region: "center",
  },
];

export const MOCK_PEBBLES = [
  { id: "p1", x: -0.4, z: -0.4, scale: 0.08 },
  { id: "p2", x: -0.2, z: -0.45, scale: 0.06 },
  { id: "p3", x: 0, z: -0.42, scale: 0.07 },
  { id: "p4", x: 0.25, z: -0.4, scale: 0.05 },
  { id: "p5", x: 0.4, z: -0.38, scale: 0.09 },
];

export const MOCK_PLANT = {
  position: { x: 0.35, y: -0.35, z: 0.15 },
  swayAmount: 0.02,
};
