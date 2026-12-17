export class Inventory {
  constructor() {
    this.hotbar = new Array(9).fill(null); // block names
    this.inventory = new Array(36).fill(null); // block names
    this.selectedSlot = 0;
    this.itemCounts = {}; // block name -> count

    // Default starter items
    this.addItem("Rumput", 10);
    this.addItem("Tanah", 10);
    this.addItem("Batu", 10);
  }

  addItem(name, count) {
    this.itemCounts[name] = (this.itemCounts[name] || 0) + count;
    if (!this.hotbar.includes(name) && this.hotbar.indexOf(null) !== -1) {
      this.hotbar[this.hotbar.indexOf(null)] = name;
    }
  }

  removeItem(name, count) {
    this.itemCounts[name] = Math.max(0, (this.itemCounts[name] || 0) - count);
    if (this.itemCounts[name] === 0) {
      const idx = this.hotbar.indexOf(name);
      if (idx !== -1) this.hotbar[idx] = null;
    }
  }

  hasItem(name, count) {
    return (this.itemCounts[name] || 0) >= count;
  }

  getSelectedBlock() {
    return this.hotbar[this.selectedSlot] || null;
  }

  updateUI() {
    // Update hotbar slots
    for (let i = 0; i < 9; i++) {
      const slot = document.getElementById(`slot-${i}`);
      const name = this.hotbar[i];
      slot.classList.toggle("active", i === this.selectedSlot);
      if (name) {
        const count = this.itemCounts[name] || 0;
        slot.textContent = count > 1 ? count : "";
        slot.style.background = `rgba(255, 255, 255, 0.2)`;
      } else {
        slot.textContent = i + 1;
        slot.style.background = "rgba(255, 255, 255, 0.05)";
      }
    }

    // Update inventory grid
    const grid = document.getElementById("inv-grid");
    grid.innerHTML = "";
    for (let i = 0; i < 36; i++) {
      const div = document.createElement("div");
      div.className = "inv-slot";
      div.textContent = "";
      grid.appendChild(div);
    }
  }
}
