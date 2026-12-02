# Audio patch — Arabic Learning City v1.1.1

- Menyatukan pembacaan Arab dari pemutar narasi dan kamus dalam satu pengendali SpeechSynthesis.
- Memperbarui pembacaan daftar voice saat browser memuat suara secara asinkron.
- Menambahkan pemanggilan `resume()` sebelum `speak()` untuk membantu browser yang menahan antrean suara.
- Mencegah dua komponen audio berbicara bersamaan dan mencegah cleanup satu komponen membatalkan audio komponen lain.
- Menambahkan halaman `/tes-suara-bahasa-arab.html` untuk memisahkan pemeriksaan output audio perangkat dari pemeriksaan Arabic text-to-speech.

Catatan batasan: aplikasi masih memakai suara bawaan browser/perangkat. Patch ini memperbaiki pengelolaan pemutaran, tetapi tidak menyertakan rekaman MP3 dan tidak memasang paket suara Arab pada Windows, Android, atau iOS. Untuk suara yang konsisten di semua perangkat, dibutuhkan aset audio rekaman atau layanan text-to-speech terkelola.
