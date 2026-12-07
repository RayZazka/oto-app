# OTO Capsule Studio

Lemari digital dan penata gaya pribadi. Satu kode web (folder `www/`) dipakai untuk dua hasil:

- **PWA**: bisa dipasang dari Chrome dan jalan offline.
- **Aplikasi Android**: dibungkus Capacitor, menghasilkan APK.

Semua aset (Tailwind, ikon Lucide, font) sudah lokal, jadi tidak butuh internet saat dipakai.

## Struktur

```
www/            kode aplikasi (index.html, app.js, app.css hasil build, sw.js, manifest)
src/input.css   sumber CSS (Tailwind + gaya khusus)
assets/         ikon dan splash sumber untuk Android
android/        proyek Android Studio (dibuat Capacitor)
.github/        workflow build APK dan deploy PWA
```

Edit `www/index.html` dan `www/app.js` untuk mengubah isi aplikasi. Edit `src/input.css` atau `tailwind.config.js` untuk gaya.

## Persiapan lokal

Butuh Node.js 22 atau lebih baru (Capacitor 8).

```
npm install
npm run build        # menyalin font/ikon dan membuat www/app.css
npm run serve        # coba di http://localhost:8080
```

## Cara 1: build APK otomatis lewat GitHub (tanpa Android Studio)

1. Buat repositori GitHub, lalu unggah seluruh isi folder ini ke cabang `main`.
2. Buka tab **Actions**, jalankan **Build Android APK** (juga otomatis setiap push).
3. Setelah selesai, unduh `oto-capsule-studio-debug-apk` dari bagian Artifacts, ekstrak, lalu pasang `app-debug.apk` di ponsel (izinkan "pasang dari sumber tidak dikenal").

APK ini bertanda tangan debug. Cukup untuk dipakai pribadi dan diuji, tetapi tidak bisa diunggah ke Google Play.

## Cara 2: build di komputer dengan Android Studio

```
npm run android:sync
npm run android:open
```

Di Android Studio pilih **Build > Build APK(s)**, atau jalankan di emulator/ponsel lewat tombol Run.

## Rilis ke Google Play

1. Buat keystore (simpan baik-baik, jangan masuk Git):
   `keytool -genkey -v -keystore oto-release.jks -alias oto -keyalg RSA -keysize 2048 -validity 10000`
2. Di Android Studio: **Build > Generate Signed Bundle / APK > Android App Bundle**, pilih keystore tadi.
3. Unggah file `.aab` ke Google Play Console. Perlu akun developer (biaya sekali bayar 25 USD).
4. Ganti `appId` di `capacitor.config.json` (`com.oto.capsulestudio`) dengan ID milik Anda **sebelum** rilis pertama. ID tidak bisa diubah setelah terbit.
5. Naikkan `versionCode` dan `versionName` di `android/app/build.gradle` setiap rilis.

## PWA lewat GitHub Pages

Aktifkan **Settings > Pages > Source: GitHub Actions**, lalu jalankan workflow **Deploy PWA to GitHub Pages**. Buka alamatnya di Chrome Android dan pilih "Tambahkan ke layar utama".

## Catatan penting

- Data lemari dan look tersimpan di penyimpanan lokal aplikasi (localStorage). Menghapus data aplikasi atau mencopot pemasangan akan menghapusnya. Ekspor/cadangan belum ada, jadi ini langkah pengembangan berikutnya yang paling berguna.
- PWA dan aplikasi Android punya penyimpanan terpisah. Data tidak berpindah di antara keduanya.
- Setelah mengubah file di `www/`, jalankan `npm run android:sync` agar perubahan masuk ke proyek Android. Untuk PWA, naikkan `CACHE_VERSION` di `www/sw.js` agar pengguna menerima versi baru.
- Memperbarui Capacitor: versi 9 butuh Node 24. Proyek ini memakai versi 8 supaya jalan di Node 22.
