# Changelog v1.1.1 — Firebase TypeScript Build Fix

- Memperbaiki tipe `GradeLevel` pada pemetaan kelas dan anggota di dashboard kelas.
- Menetapkan tipe data keanggotaan kelas siswa secara eksplisit agar properti `classId`, `name`, `gradeLevel`, `joinCode`, dan `joinedAt` terbaca konsisten oleh TypeScript.
- Memetakan dokumen undangan Firestore ke bentuk data bertipe sebelum memfilter `status` undangan.
- Tidak mengubah alur login, struktur Firestore, aturan keamanan, materi pembelajaran, maupun desain antarmuka.
