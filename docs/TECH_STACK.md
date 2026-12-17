# Teknologi — MiningCraft

## Bahasa & Bahasa Markup
- **HTML5** — struktur halaman dan canvas
- **CSS3** — styling UI (crosshair, hotbar, inventory, layar awal)
- **JavaScript (ES6+)** — logika game utama, tidak ada framework frontend (React/Vue dll.) untuk menjaga ringan

## Library Utama
| Library | Fungsi | Versi (saran) |
|---------|--------|---------------|
| [Three.js](https://threejs.org/) | Rendering 3D WebGL, kamera, scene, objek 3D | r158+ (terbaru stabil) |
| [Three.js Examples](https://github.com/mrdoob/three.js/tree/master/examples) | `PointerLockControls` untuk kamera FPS | Sama dengan Three.js |

## Cara Memasang Three.js
Disarankan lewat CDN untuk prototipe cepat (tidak perlu build step):

```html
<script type="importmap">
{
  "imports": {
    "three": "https://unpkg.com/three@0.160.0/build/three.module.js",
    "three/addons/": "https://unpkg.com/three@0.160.0/examples/jsm/"
  }
</script>
```

Untuk produksi nanti, bisa dipindah ke npm + bundler (Vite) kalau diperlukan.

## Arsitektur Rendering (Penting untuk Performa)
- **InstancedMesh**: satu mesh per jenis blok per chunk, bukan satu `Mesh` per blok. Ini menghindari ribuan draw call.
- **Chunk System**: dunia dibagi ke dalam chunk (contoh 16×16×16 atau 8×8×8). Hanya render chunk dalam radius sekitar pemain.
- **Raycaster**: digunakan untuk mendeteksi blok yang ditunjuk pemain (untuk tambang/pasang).
- **Frustum Culling**: Three.js sudah menangani secara otomatis, tapi kita masih harus membuang chunk terlalu jauh dari memori.

## Kontrol Input
- Keyboard: `keydown`/`keyup` untuk WASD, Spasi, Shift, tombol angka 1–9, `E` untuk inventory
- Mouse: `Pointer Lock API` untuk putar kamera tanpa kursor keluar dari layar
- Klik kiri/kanan: deteksi blok via `Raycaster` dari posisi kamera ke arah pandang

## Penyimpanan Data
- **`localStorage`**: menyimpan game sebagai JSON (posisi pemain, inventory, blok yang diubah)
- Ukuran data harus dibatasi agar tidak melebihi kuota localStorage (biasanya ~5–10 MB)

## Struktur Folder
```
miningcraft/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── main.js          # Inisialisasi game loop
│   ├── player.js        # Gerakan, kamera, fisika sederhana
│   ├── input.js         # Keyboard dan mouse handler
│   ├── world.js         # Manajemen chunk dan dunia
│   ├── chunk.js         # Generate dan render satu chunk
│   ├── blocks.js        # Definisi jenis blok dan tekstur
│   ├── inventory.js     # Hotbar dan inventory UI/logic
│   ├── crafting.js      # (Fase 2) sistem crafting
│   ├── save.js          # Simpan/muat ke localStorage
│   └── utils.js         # Fungsi bantu (math, noise, dll.)
├── assets/
│   ├── textures/
│   │   ├── grass.png
│   │   ├── dirt.png
│   │   ├── stone.png
│   │   ├── wood.png
│   │   └── leaves.png
│   └── sounds/
│       ├── step.mp3
│       ├── break.mp3
│       └── place.mp3
└── docs/
    ├── GDD.md
    ├── TECH_STACK.md
    ├── ROADMAP.md
    ├── CONTROLS.md
    └── ASSETS.md
```

## Catatan
- Hindari library fisika berat (Cannon.js, Ammo.js) di Fase 1. Fisika pemain (gravitasi, collisi kubus sederhana) cukup ditulis sendiri untuk mengurangi dependensi.
- Jika butuh build step di masa depan, Vite adalah pilihan yang ringan dan cocok untuk Three.js.
