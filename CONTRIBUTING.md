# Kontribusi

Terima kasih sudah mau membantu. Repo ini kecil dan dirawat satu orang, jadi
kontribusi yang fokus dan teruji paling mudah diterima.

## Yang paling dibutuhkan

- Perbaikan aksesibilitas (kontras, fokus keyboard, label pembaca layar).
- Perbaikan tampilan dan kegunaan di HP.
- Kejelasan dokumentasi, terutama `README.md` dan `kit/SKILL.md`.
- Laporan bug yang bisa direproduksi.

## Cara berkontribusi

1. Buka issue dulu untuk perubahan besar, supaya arahnya disepakati sebelum
   kamu menulis kode.
2. Fork repo, buat branch dari `main`.
3. Jaga perubahan tetap kecil dan satu topik per pull request.
4. Uji halaman yang kamu ubah di lebar HP (sekitar 390px) dan desktop,
   pastikan tidak ada overflow horizontal dan tidak ada error konsol.
5. Tulis pesan commit yang menjelaskan *kenapa*, bukan hanya *apa*.

## Batasan

- Jangan mengubah halaman privat (`chat.html`, `papan.html`, `gabung.html`)
  dengan cara yang melemahkan gerbang token/persetujuan pemilik.
- Jangan sertakan token, kata sandi, kredensial, atau data pribadi dalam
  issue, commit, maupun pull request.
- Klaim faktual di situs dan halaman proof harus tetap jujur dan tersamar:
  jangan menambah angka atau nama program yang tidak bisa diverifikasi.
- Celah keamanan dilaporkan lewat jalur di [SECURITY.md](SECURITY.md),
  bukan issue publik.

## Gaya

Bahasa antarmuka dan dokumentasi: Bahasa Indonesia polos. Teks minimal,
ikon dulu, motion halus. Tanpa dependensi baru bila bisa dihindari; CLI kit
tetap Python 3 stdlib saja.
