# Aset — MiningCraft

**Peringatan:** Jangan gunakan tekstur, suara, atau nama resmi Minecraft. Semua aset harus dibuat sendiri, hasil kolaborasi, atau berlisensi CC0 / MIT / domain public.

---

## Tekstur Blok (Disarankan 16×16 atau 32×32 px)

| Blok | File (saran) | Keterangan |
|------|--------------|------------|
| Rumput | `assets/textures/grass.png` | Atas hijau, sisi coklat muda |
| Tanah | `assets/textures/dirt.png` | Coklat tutta |
| Batu | `assets/textures/stone.png` | Abu-abu dengan titik gelap |
| Kayu | `assets/textures/wood.png` | Coklat kayu |
| Daun | `assets/textures/leaves.png` | Hijau daun (bisa transparan sedikit) |
| Pasir | `assets/textures/sand.png` | Kuning pasir |

Untuk Fase 1, cukup 4–5 jenis blok. Tekstur bisa digambar dengan Aseprite, Paint.NET, Photoshop, atau editor online gratis (seperti Pixilart).

## Suara
| Suara | File (saran) | Digunakan untuk |
|-------|--------------|-----------------|
| Langkah | `assets/sounds/step.mp3` | Pemain berjalan |
| Tambang | `assets/sounds/break.mp3` | Blok dihancurkan |
| Pasang | `assets/sounds/place.mp3` | Blok dipasang |
| Buka inventory | `assets/sounds/ui.mp3` | Tombol E ditekan |

Format audio: `.mp3` atau `.wav`, pendek (< 1 detik untuk efek, loop untuk langkah jika perlu).

## Font
- Gunakan font bawaan browser (sans-serif) untuk UI inventory dan layar awal agar tidak perlu memuat file font eksternal.

## Sumber Aset Gratis (Jika Perlu Referensi)
- [Kenney.nl](https://kenney.nl/assets) — aset game gratis, banyak blok dan UI
- [OpenGameArt.org](https://opengameart.org/) — tekstur dan suara berlisensi bebas
- [Freesound.org](https://freesound.org/) — efek suara Creative Commons

## Catatan
Semua file aset harus disimpan di folder `/assets` dan dimuat saat game diinisialisasi (tidak dimuat satu per satu saat blok dipasang untuk menghindari lag).
