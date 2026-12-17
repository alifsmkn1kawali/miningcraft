export class SaveSystem {
  constructor() {
    this.saveKey = "miningcraft_save";
    this.saveTimer = null;
    this.player = null;
    this.world = null;
    this.inventory = null;
  }

  bind(player, world, inventory) {
    this.player = player;
    this.world = world;
    this.inventory = inventory;
  }

  scheduleSave() {
    if (this.saveTimer) clearTimeout(this.saveTimer);
    this.saveTimer = setTimeout(() => this.save(), 2000);
  }

  save() {
    if (!this.player || !this.world || !this.inventory) return;

    const data = {
      position: {
        x: this.player.position.x,
        y: this.player.position.y,
        z: this.player.position.z,
      },
      hotbar: this.inventory.hotbar,
      inventory: this.inventory.inventory,
      selectedSlot: this.inventory.selectedSlot,
      itemCounts: this.inventory.itemCounts,
      modifiedBlocks: this.world.modifiedBlocks,
      timestamp: Date.now(),
    };

    try {
      localStorage.setItem(this.saveKey, JSON.stringify(data));
    } catch (e) {
      console.warn("Gagal menyimpan ke localStorage:", e);
    }
  }

  load() {
    try {
      const raw = localStorage.getItem(this.saveKey);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (e) {
      console.warn("Gagal memuat simpanan:", e);
      return null;
    }
  }

  clear() {
    localStorage.removeItem(this.saveKey);
  }
}
