# Roadmap Pengembangan — MiningCraft

**Target Fase 1 (MVP): 1 Minggu**  
Setelah itu: iterasi berdasarkan hasil playtest.

---

## Fase 1 — MVP Playable (Hari 1–7)

| Hari | Target | Keluaran (Deliverable) |
|------|--------|------------------------|
| **Hari 1** | Setup proyek, scene Three.js, kamera first-person, gerak WASD dasar | Bisa berjalan di kosong, tombol Escape untuk keluar |
| **Hari 2** | Tambah satu jenis blok (rumput), InstancedMesh, hancur/pasang blok via klik | Bisa tambang dan pasang blok di dunia kosong |
| **Hari 3** | Generate dunia sederhana (tanah datar + bukit kecil), beberapa jenis blok | Dunia muncul otomatis saat memulai |
| **Hari 4** | Hotbar 9 slot, pilih blok dengan angka 1–9, highlight blok yang diarahkan | UI hotbar tampil, blok aktif berubah |
| **Hari 5** | Inventory 36 slot (tombol E), simpan/muat ke localStorage | Progres tersimpan setelah refresh |
| **Hari 6** | Polish: crosshair, suara langkah/tambang/pasang, perbaikan bug crash | Game terasa nyaman diputar |
| **Hari 7** | Playtest akhir, perbaikan bug kritis, siap diputar oleh teman | **MVP siap dipakai** |

---

## Fase 2 — Gameplay Lebih Dalam (Minggu 2–3)

- Crafting resep sederhana (kotak kerja)
- Pohon yang bisa ditebang dan kayu yang diproses
- Banyak jenis blok (batu bata, kaca, berlian, dll.)
- Sistem cahaya sederhana (hari/malam)
- Tambahan biome (hutan, gurun, gunung)

---

## Fase 3 — Konten & Fitur Lanjutan (Minggu 4+)

- Mobs sederhana (domba, zombie)
- Multiplayer (WebSocket / WebRTC)
- Redstone dasar
- Air dan lava

---

## Catatan
Jadwal di atas asumsi pengembangan sendiri, berkala, setelah sekolah/kerja. Jika ada hari yang terlewat, geser ke hari berikutnya — jangan buru-buru sampai bagian inti (gerak + tambang/pasang) masih bermasalah.
