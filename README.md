# SIGAP — Sistem Informasi Guru & Administrasi Pembelajaran

Aplikasi web untuk SMPN 2 Paringin: jadwal pelajaran anti bentrok, piket, upacara, TTD TPP, tugas tambahan,
guru wali, data murid dan GTK, program ekstrakurikuler, kepanitiaan asesmen dan SPMB. Unduhan PDF, Word, Excel.

Application designed & created by SURIANI, S.Pd.

## Teknologi
HTML, CSS, dan JavaScript tanpa framework dan tanpa proses build saat hosting. Pustaka lokal di `lib/`
(JSZip, jsPDF, jsPDF-AutoTable, SheetJS 0.18.5). PWA: `manifest.json` + `sw.js`. Font Google bersifat opsional.
Tidak membutuhkan backend, database server, akun, atau API key.

## Data
Repositori ini TIDAK memuat data pegawai atau murid. Data disimpan di localStorage browser
(`jadwalSMP_v1`, arsip `jadwalSMP_arsip`). Jangan unggah berkas cadangan `.json` atau versi offline.

Mulai pakai: buka aplikasi → **Reset & Cadangan** → **Pulihkan dari berkas…** → pilih cadangan `.json` Anda.

## Keterbatasan
- Tidak ada login: siapa pun yang memakai perangkat yang sama bisa melihat data.
- Tidak ada sinkronisasi antarperangkat; pindahkan data lewat cadangan `.json`.
- SheetJS 0.18.5 memiliki celah keamanan yang sudah diketahui; impor hanya berkas Excel buatan sendiri/tepercaya.

Panduan lengkap: `deployment/DEPLOYMENT-GUIDE.md`.
