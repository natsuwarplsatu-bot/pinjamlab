# PinjamLab

PinjamLab merupakan aplikasi berbasis web untuk peminjaman ruang dan laboratorium. Aplikasi ini dibuat untuk memudahkan pengguna melihat daftar ruang, mengajukan peminjaman, melihat jadwal penggunaan ruang, serta memeriksa status pengajuan. Admin dapat mengelola permohonan peminjaman dan data ruang melalui halaman administrasi.

## Informasi Aplikasi

| Keterangan | Informasi |
|---|---|
| Nama aplikasi | PinjamLab |
| Framework | Next.js 16 |
| Bahasa pemrograman | TypeScript |
| Database | Supabase (PostgreSQL) |
| Styling | Tailwind CSS |
| Repository GitHub | https://github.com/natsuwarplsatu-bot/pinjamlab |
| Deployment | Vercel |
| URL aplikasi | https://pinjamlab-kappa.vercel.app/ |

## 1. Cara Menjalankan Aplikasi di Laptop

### Persyaratan

Sebelum menjalankan aplikasi, pastikan sudah memasang:
- Node.js
- npm
- Git
- Akun dan project Supabase

### Langkah instalasi

**1. Clone repository**

```bash
git clone https://github.com/natsuwarplsatu-bot/pinjamlab.git
cd pinjamlab
```

**2. Install dependencies**

```bash
npm install
```

**3. Konfigurasi environment variables**

Buat file `.env.local` pada folder utama proyek.

Tambahkan nama variabel lingkungan berikut:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
SUPABASE_URL=
SUPABASE_SECRET_KEY=
ADMIN_PASSWORD=
```

Keterangan:

| Variabel | Fungsi |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | URL project Supabase untuk client. |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Publishable key untuk akses client. |
| `SUPABASE_URL` | URL project Supabase untuk server. |
| `SUPABASE_SECRET_KEY` | Secret key untuk operasi database dari server. |
| `ADMIN_PASSWORD` | Password untuk login admin. |

Nilai variabel diisi sesuai konfigurasi project Supabase dan password admin.

**Penting:** File `.env.local` tidak boleh diunggah ke GitHub. Secret key dan password admin harus dirahasiakan dan hanya digunakan pada sisi server.

**4. Menyiapkan database**

Buka SQL Editor pada project Supabase, kemudian jalankan isi file `database.sql` untuk menyiapkan tabel, constraint, kebijakan RLS, dan data awal.

Jalankan SQL tersebut pada database yang sesuai untuk pembuatan struktur awal. Pastikan tidak ada data penting yang akan tertimpa sebelum menjalankannya.

**5. Menjalankan aplikasi**

```bash
npm run dev
```

Buka browser dan akses:

```text
http://localhost:3000
```

### Perintah pemeriksaan

Untuk memeriksa kualitas kode dan hasil build:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## 2. Daftar Halaman dan Fungsinya

| Halaman | Fungsi |
|---|---|
| `/` | Menampilkan halaman utama dan daftar ruang. |
| `/ruang` | Menampilkan ruang aktif dan filter berdasarkan jenis ruang. |
| `/ruang/[id]` | Menampilkan detail ruang dan jadwal peminjaman yang telah disetujui. |
| `/pinjam` | Menyediakan formulir pengajuan peminjaman ruang. |
| `/peminjaman` | Menampilkan jadwal peminjaman yang sudah disetujui. |
| `/cek` | Memeriksa status pengajuan menggunakan ID dan nama peminjam. |
| `/login` | Menyediakan halaman login admin. |
| `/admin` | Mengelola pengajuan melalui fitur persetujuan dan penolakan. |
| `/admin/ruang` | Mengelola data ruang, termasuk menambah, mengaktifkan, menonaktifkan, dan menghapus ruang. |

## 3. Aturan Bisnis dan Lapisan Penerapan

### A. Aturan data ruang

- Nama ruang wajib diisi dengan panjang 3–40 karakter.
- Nama ruang tidak boleh duplikat.
- Jenis ruang hanya boleh `lab`, `kelas`, atau `aula`.
- Kapasitas harus lebih dari 0.
- Lokasi wajib diisi.
- Hanya ruang aktif yang dapat diajukan untuk peminjaman.
- Ruang yang memiliki riwayat peminjaman tidak dapat dihapus.

### B. Aturan pengajuan peminjaman

- Nama peminjam wajib diisi dengan panjang 3–40 karakter.
- Keperluan wajib diisi dengan panjang 5–120 karakter.
- Jumlah orang harus lebih dari 0.
- Jumlah orang tidak boleh melebihi kapasitas ruang.
- Tanggal peminjaman dimulai dari hari ini sampai maksimal 60 hari ke depan.
- Peminjaman hanya diperbolehkan pada hari Senin sampai Jumat.
- Jam peminjaman antara pukul 07.00–17.00 WIB.
- Jam selesai harus lebih besar daripada jam mulai.
- Durasi peminjaman maksimal 3 jam.
- Ruang harus berstatus aktif.
- Jadwal yang bertabrakan dengan peminjaman berstatus disetujui tidak dapat diajukan.
- Jadwal yang bersebelahan diperbolehkan.
- Pengajuan baru memiliki status `menunggu`.

### C. Aturan pengelolaan oleh admin

- Halaman admin hanya dapat diakses setelah login.
- Admin dapat menyetujui atau menolak pengajuan.
- Penolakan wajib menyertakan alasan minimal 5 karakter.
- Pengajuan yang sudah diproses tidak dapat diproses kembali.
- Admin tidak dapat menyetujui pengajuan yang bertabrakan dengan jadwal yang sudah disetujui.
- Alasan penolakan dapat dilihat peminjam melalui halaman cek status.

### D. Lapisan penerapan aturan

| Lapisan | Aturan yang diterapkan |
|---|---|
| Client | Validasi awal formulir, batas karakter input, dan pesan kepada pengguna. |
| Server | Validasi pengajuan, tanggal, hari, jam, durasi, kapasitas, status ruang, autentikasi admin, dan pemeriksaan jadwal bentrok. |
| Database | Constraint panjang teks, jenis ruang, kapasitas, jumlah orang, status, waktu valid, foreign key, dan pencegahan jadwal bentrok pada peminjaman yang disetujui. |

Database menggunakan exclusion constraint PostgreSQL untuk mencegah dua peminjaman berstatus disetujui pada ruang dan waktu yang saling bertabrakan. Pemeriksaan database tetap berlaku ketika beberapa permintaan diproses secara bersamaan.

## 4. Keamanan Aplikasi

### A. Penggunaan Supabase Key

Aplikasi menggunakan dua jenis key:

**Publishable Key**
- Digunakan pada Supabase client.
- Digunakan untuk akses publik yang diizinkan oleh kebijakan RLS.

**Secret Key**
- Digunakan hanya pada sisi server melalui `lib/supabase_server.ts`.
- Digunakan untuk operasi database yang membutuhkan hak akses server.
- Tidak boleh digunakan pada komponen client atau dikirim ke browser.

### B. Row Level Security (RLS)

RLS diaktifkan pada tabel `ruang` dan `peminjaman`.

| Tabel | Hak akses publik |
|---|---|
| `ruang` | Pengguna anonim dan terautentikasi hanya memiliki akses SELECT melalui policy publik. |
| `peminjaman` | Tidak memberikan akses langsung kepada role anon dan authenticated. |

Operasi pengelolaan data dilakukan melalui server menggunakan Supabase Secret Key.

### C. Keamanan Admin

- Admin login melalui halaman `/login`.
- Password admin diperiksa di sisi server.
- Halaman administrasi dilindungi dengan pemeriksaan sesi.
- Pengguna yang belum login tidak dapat mengakses fitur administrasi.
- Admin dapat logout untuk mengakhiri sesi.

### D. Perlindungan Environment Variables

File `.env.local` tidak disimpan dalam repository GitHub. Variabel rahasia disimpan pada konfigurasi environment di Vercel atau file lokal yang tidak diunggah ke repository.

## 5. Masalah yang Ditemui dan Penyelesaiannya

### Masalah: Jadwal peminjaman bertabrakan

**Gejala:**

Dua pengajuan peminjaman pada ruang dan tanggal yang sama dapat memiliki waktu yang saling bertumpang tindih.

**Penyebab:**

Pemeriksaan bentrok yang hanya dilakukan melalui formulir atau server belum cukup untuk menjamin konsistensi apabila beberapa permintaan diproses hampir bersamaan.

**Penyelesaian:**

Menambahkan exclusion constraint pada database PostgreSQL yang hanya berlaku untuk peminjaman berstatus disetujui. Server juga melakukan pemeriksaan jadwal sebelum menerima pengajuan dan sebelum admin menyetujui permohonan.

Dengan demikian, database ikut memastikan tidak ada dua jadwal disetujui yang saling bertabrakan. Jadwal yang bersebelahan tetap diperbolehkan.

## 6. Pengujian Aplikasi

Pengujian dilakukan pada fitur-fitur berikut:

- Halaman utama dan daftar ruang.
- Filter jenis ruang dan detail ruang.
- Pengajuan peminjaman dan validasi formulir.
- Pemeriksaan tanggal, jam, durasi, dan kapasitas.
- Pemeriksaan jadwal bentrok.
- Pengecekan status dan alasan penolakan.
- Tampilan jadwal peminjaman yang disetujui.
- Login, logout, dan perlindungan halaman admin.
- Persetujuan dan penolakan pengajuan.
- Pengelolaan data ruang.

Pemeriksaan kode dilakukan menggunakan:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## 7. Deployment

Aplikasi PinjamLab telah dipublikasikan menggunakan Vercel.

**Alamat aplikasi:**

https://pinjamlab-kappa.vercel.app/

Environment variables untuk koneksi Supabase dan autentikasi admin dikonfigurasi melalui pengaturan project Vercel.

## 8. Repository GitHub

Source code aplikasi dapat dilihat melalui repository berikut:

https://github.com/natsuwarplsatu-bot/pinjamlab

## 9. Struktur Folder Proyek

```text
pinjamlab/
├── app/
│   ├── admin/
│   │   └── ruang/
│   ├── api/
│   │   ├── pinjam/
│   │   └── ruang/
│   ├── cek/
│   ├── login/
│   ├── peminjaman/
│   ├── pinjam/
│   └── ruang/
│       └── [id]/
├── components/
├── data/
├── lib/
├── public/
├── database.sql
├── package.json
├── package-lock.json
└── README.md
```

# Password Admin
admin123