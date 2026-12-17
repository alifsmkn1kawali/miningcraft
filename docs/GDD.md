# Game Design Document — MiningCraft (Browser Clone)

**Versi:** 0.1.0 (MVP / Fase 1)  
**Tanggal:** 17 Desember 2026  
**Platform:** Browser web (Chrome, Firefox, Edge) — Desktop prioritas  
**Engine:** Three.js + Vanilla JavaScript (HTML/CSS)  
**Mode:** Single player  

---

## 1. Ringkasan Singkat

MiningCraft adalah game voxel sandbox di browser yang terinspirasi Minecraft. Pemain berada dalam view first-person, bisa menjelajahi dunia blok secara acak, menambang (hancurkan) blok, memasang blok baru, mengelola inventory, dan menyimpan progres ke browser (localStorage).

Target Fase 1 (1 minggu): versi sudah bisa dimainkan, asik, dan stabil untuk single player. Fitur lanjutan (crafting lengkap, mob, multiplayer, redstone) ditunda ke fase berikutnya.

---

## 2. Konsep Inti

| Elemen | Deskripsi |
|--------|-----------|
| **Perspektif** | First-person (FPS), kamera di posisi mata pemain |
| **Dunia** | Terrain blok-blok kubus yang dihasilkan secara prosedural sederhana |
| **Interaksi utama** | Klik kiri = hancur blok / tambang; Klik kanan = pasang blok |
| **Gerakan** | WASD berjalan, Spasi lompat, Shift sprint/tilang, Mouse lihat sekeliling |
| **Inventory** | Tekan `E` untuk buka/buka inventory, drag item antar slot |
| **Penyimpanan** | Simpan posisi pemain dan blok yang diubah ke `localStorage` |

---

## 3. Mekanika Gameplay

### 3.1 Gerakan Pemain
- Gerak depan/belakang/kiri/kanan dengan `W`, `A`, `S`, `D`
- Lompat dengan `Spasi` (hanya ketika menyentuh tanah)
- Sprint dengan `Shift` (kecepatan 1.5x, jika stamina tersedia)
- Mouse look: mengunci pointer (Pointer Lock API), gerak mouse putar kamera
- Tab atau Esc untuk keluar dari Pointer Lock

### 3.2 Blok & Dunia
- Blok tersedia (Fase 1): Rumput, Tanah, Batu, Kayu, Daun, Pasir
- Pemain bisa melihat blok yang sedang diarahkan (highlight outline)
- Hancur blok: klik kiri, blok hilang dan masuk inventory (jika slot kosong)
- Pasang blok: klik kanan pada sisi blok yang ditempati, pilih blok dari hotbar
- Gravitasi berlaku hanya untuk pemain, bukan blok (blok tetap mengapung saat dipasang)

### 3.3 Inventory & Hotbar
- Hotbar: 9 slot di bawah layar, tombol `1`–`9` untuk pilih blok aktif
- Inventory penuh: 36 slot (6 baris × 6 kolom), buka dengan `E`
- Jika inventory penuh, blok yang ditambang tidak bisa diambil (tetap hilang dari dunia)

### 3.4 Simpan & Muat
- Simpan otomatis setiap 30 detik dan saat menutup tab (`beforeunload`)
- Data yang disimpan: posisi pemain, rotasi, isi inventory, blok yang diubah dalam radius chunk aktif
- Muat ulang saat memulai game kembali

---

## 4. Kontrol

Lihat file terpisah: `docs/CONTROLS.md`

---

## 5. Teknis Singkat

Detail lengkap: `docs/TECH_STACK.md`

- Rendering: Three.js WebGLRenderer
- Render blok banyak: `InstancedMesh` per jenis blok per chunk (performan)
- Deteksi klik blok: `THREE.Raycaster`
- Kamera kontrol: `PointerLockControls` (dari Three.js examples)
- Terrain: noise sederhana / heightmap random untuk bukit dan dataran rendah
- Simpan: `localStorage` (JSON)

---

## 6. Aset (Tekstur & Suara)

Detail: `docs/ASSETS.md`

- Tekstur blok: 16×16 atau 32×32 pixel, gaya voxel (bukan aset resmi Minecraft)
- Suara: langkah, tambang, pasang blok, buka inventory (format .mp3/.wav, lisensi bebas)
- Font: sans-serif bawa browser untuk UI inventory

---

## 7. Scope: Fase 1 (MVP) vs Fase Lanjutan

### ✅ Fase 1 — 1 Minggu (Target Utama)
- Dunia blok dengan terrain sederhana
- Pemain berjalan, lompat, lihat sekeliling (first-person)
- Hancur dan pasang blok
- Hotbar 9 slot dan inventory 36 slot
- Simpan/muat progres ke localStorage
- UI minimal (crosshair, hotbar, inventory)

### ⏸️ Fase 2 (Setelah MVP)
- Crafting resep sederhana (kotak kerja 2×2 dan 3×3)
- Pohon yang dapat ditebang, kayu yang bisa diolah
- Sistem cahaya sederhana (hari/malam)
- Banyak jenis blok dan biom

### ❌ Tidak ada di Fase 1
- Mobs / monster / hewan
- Multiplayer
- Redstone / mekanisme kompleks
- Air dan lava yang mengalir
- Enchanting, potion, Nether, End

---

## 8. Kriteria Sukses MVP (1 Minggu)
1. Pemain dapat membuka game di browser, berjalan di dunia blok, dan menambang/pasang setidaknya 50 blok tanpa crash.
2. Progres tersimpan saat merefresh halaman.
3. Kontrol responsif (60 FPS pada laptop menengah dengan layar 1080p).
4. UI inventory dapat dibuka dan item dapat dipindahkan antar slot.

---

## 9. Risiko & Mitigasi

| Risiko | Mitigasi |
|--------|----------|
| Lag saat banyak blok | Pakai `InstancedMesh`, render hanya chunk di sekitar pemain |
| Mouse tidak kunci (Pointer Lock) | Tambahkan tombol "Klik untuk main" di layar awal |
| Simpan data terlalu besar | Batasi simpan hanya chunk dalam radius 4 chunk dari pemain |
| Tekstur mencurigai hak cipta | Buat tekstur sendiri atau gunakan aset CC0 / buatan sendiri |

---

## 10. Catatan Pengembangan
- Semua file kode ada di folder `/js`
- Dokumentasi teknis ada di folder `/docs`
- Jangan memakai aset resmi Minecraft (nama, logo, tekstur asli, suara asli)
