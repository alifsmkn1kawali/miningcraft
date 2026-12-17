const BLOCKS = {
  GRASS:  { id: 1, name: "Rumput",   color: 0x4ade80, transparent: false },
  DIRT:   { id: 2, name: "Tanah",    color: 0x8B4513, transparent: false },
  STONE:  { id: 3, name: "Batu",     color: 0x808080, transparent: false },
  WOOD:   { id: 4, name: "Kayu",     color: 0x8B4513, transparent: false },
  LEAVES: { id: 5, name: "Daun",     color: 0x228B22, transparent: true },
  SAND:   { id: 6, name: "Pasir",    color: 0xF4A460, transparent: false },
};

const HOTBAR_ORDER = ["GRASS", "DIRT", "STONE", "WOOD", "LEAVES", "SAND"];

function getBlockType(id) {
  for (const key in BLOCKS) {
    if (BLOCKS[key].id === id) return BLOCKS[key];
  }
  return null;
}

function getBlockByName(name) {
  return BLOCKS[name] || null;
}

export { BLOCKS, HOTBAR_ORDER, getBlockType, getBlockByName };
