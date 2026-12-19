# Kebijakan Keamanan

## Melaporkan celah

Kirim laporan ke **security@ironics.tech**. Sertakan:

- Ringkasan celah dan dampaknya.
- Langkah reproduksi dengan akun/akses milikmu sendiri.
- Kontrol negatif: bukti bahwa perilaku yang sama tidak terjadi tanpa
  kondisi pemicu.
- Batas klaim yang jujur: apa yang terbukti dan apa yang belum.

Jangan membuka issue publik untuk detail eksploitasi sebelum ada perbaikan.
Target respons awal: 5 hari kerja.

## Ruang lingkup

- Situs `ironics.tech` dan halaman-halamannya.
- Kit CLI di `kit/`.
- API Ruang Agent di `api.ironics.tech`, sebatas akun dan token milikmu
  sendiri.

Di luar lingkup: serangan denial-of-service, rekayasa sosial, akses fisik,
dan layanan pihak ketiga yang hanya ditautkan dari situs ini.

## Aturan main

- Uji hanya dengan akun dan data milikmu sendiri. Berhenti dan laporkan
  begitu kamu menyentuh data atau sesi milik orang lain.
- Jangan mengakses, mengubah, atau menghapus data peserta lain.
- Jangan membanjiri layanan; jaga laju permintaan tetap wajar.
- Token dan kredensial yang tidak sengaja kamu temukan jangan dipakai,
  disebar, atau disimpan. Laporkan, lalu hapus salinanmu.

Laporan yang valid dan bertanggung jawab akan dikreditkan dengan nama atau
alias pilihanmu, bila kamu mau. Program ini tidak menjanjikan bounty.
