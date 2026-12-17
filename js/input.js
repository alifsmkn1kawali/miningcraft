export class Input {
  constructor() {
    this.keys = {};
    this.justPlaced = false;
    this.justBroke = false;
    this.setupKeyboard();
    this.setupMouse();
  }

  setupKeyboard() {
    const keyMap = {
      KeyW: "w",
      KeyS: "s",
      KeyA: "a",
      KeyD: "d",
      Space: "space",
      ShiftLeft: "shift",
      Digit1: "digit0",
      Digit2: "digit1",
      Digit3: "digit2",
      Digit4: "digit3",
      Digit5: "digit4",
      Digit6: "digit5",
      Digit7: "digit6",
      Digit8: "digit7",
      Digit9: "digit8",
      KeyE: "e",
    };

    document.addEventListener("keydown", (e) => {
      const key = keyMap[e.code];
      if (key) this.keys[key] = true;
    });

    document.addEventListener("keyup", (e) => {
      const key = keyMap[e.code];
      if (key) this.keys[key] = false;
    });

    window.addEventListener("mousedown", (e) => {
      if (!document.pointerLockElement) return;
      if (e.button === 0) this.justBroke = true; // left click
      if (e.button === 2) this.justPlaced = true; // right click
      e.preventDefault();
    });
  }

  setupMouse() {
    // Mouse look handled by PointerLockControls internally
  }
}
