\# Product Requirements Document  

\# Airdrop Nexgen Website



\## 1. Informasi Dokumen



\*\*Nama Produk:\*\* Airdrop Nexgen  

\*\*Jenis Produk:\*\* Website komunitas Web3 + dashboard catatan airdrop  

\*\*Fokus Utama:\*\* Web3, cryptocurrency, airdrop, tools gratis, early alpha, dan dashboard tracking project  

\*\*Target Pengguna:\*\* Pemburu airdrop, member komunitas crypto, pemula Web3, dan user yang aktif mengerjakan testnet/mainnet campaign  

\*\*Status Dokumen:\*\* Draft PRD berdasarkan file JSX existing  

\*\*Versi:\*\* 1.0.0  



\---



\## 2. Ringkasan Produk



Airdrop Nexgen adalah website komunitas Web3 Indonesia yang menggabungkan landing page publik dan dashboard pribadi untuk mencatat aktivitas airdrop.



Website ini bukan hanya landing page biasa. Produk ini dirancang sebagai portal komunitas yang membantu pengguna menemukan peluang airdrop, memahami informasi early alpha, mengakses tools gratis, serta mencatat semua project Web3 yang sedang dikerjakan.



Website memiliki dua bagian utama:



1\. \*\*Landing Page Publik\*\*  

&#x20;  Halaman utama yang dapat diakses semua orang. Berisi informasi komunitas, hero section, social proof, kategori Web3, tools, FAQ, CTA Telegram, dan footer.



2\. \*\*Dashboard Catatan Airdrop\*\*  

&#x20;  Area pribadi untuk user mencatat project airdrop, network, wallet, UID, task, status, deadline, modal/fee, reward estimasi, dan catatan tambahan.



Konsep utama dashboard adalah \*\*local-first storage\*\*, yaitu data disimpan di browser agar tidak hilang saat refresh normal. Untuk versi production, sistem ini dapat dikembangkan menjadi cloud sync menggunakan Supabase atau Firebase agar data user lebih aman dan bisa dipakai lintas device.



\---



\## 3. Visi Produk



Menjadikan Airdrop Nexgen sebagai pusat komunitas Web3 Indonesia yang rapi, modern, informatif, dan bermanfaat untuk pemburu airdrop dari berbagai level.



Website ini harus terlihat profesional, premium, modern, dan tidak terasa seperti template biasa. Desain harus mendukung citra komunitas yang aktif, terpercaya, dan dekat dengan dunia Web3.



\---



\## 4. Misi Produk



Misi utama Airdrop Nexgen:



\- Membantu user menemukan informasi airdrop dan project Web3 lebih cepat.

\- Membantu user mencatat progress garapan agar tidak lupa.

\- Memberikan pengalaman website yang modern, ringan, dan mudah digunakan.

\- Menyediakan dashboard pribadi untuk mencatat data penting setiap project.

\- Menjadi portal komunitas yang menghubungkan user ke Telegram, Linktree, dan kontak resmi.

\- Memberikan tools gratis untuk kebutuhan airdrop, terutama network dan RPC.



\---



\## 5. Masalah yang Ingin Diselesaikan



Banyak pemburu airdrop mengalami masalah berikut:



1\. Lupa project apa saja yang sedang dikerjakan.

2\. Lupa wallet address yang dipakai untuk project tertentu.

3\. Lupa UID, referral code, username, atau email login.

4\. Link task seperti Galxe, Zealy, QuestN, atau campaign page tercecer.

5\. Sulit membedakan project testnet, mainnet, mini app, waitlist, dan retroactive.

6\. Data catatan sering hilang karena hanya disimpan di chat, notepad, atau screenshot.

7\. Banyak network crypto yang harus dicatat manual.

8\. User butuh dashboard yang private agar catatan pribadi tidak dilihat orang lain.

9\. Website komunitas sering hanya landing page biasa dan tidak punya fungsi nyata.



Airdrop Nexgen menyelesaikan masalah ini dengan menyediakan landing page komunitas dan dashboard catatan airdrop dalam satu produk.



\---



\## 6. Target Pengguna



\### 6.1 Pengguna Utama



\- Pemburu airdrop cryptocurrency.

\- Member komunitas Airdrop Nexgen.

\- Pengguna yang aktif mengerjakan testnet dan mainnet campaign.

\- Pemula Web3 yang ingin mencatat project secara rapi.

\- User yang mengikuti task dari Galxe, Zealy, Layer3, Guild, QuestN, dan platform sejenis.

\- User yang mengelola banyak wallet dan banyak project.



\### 6.2 Pengguna Sekunder



\- Admin komunitas crypto.

\- Content creator Web3.

\- Researcher project airdrop.

\- Tim komunitas yang ingin menampilkan project dan tools.



\---



\## 7. Value Proposition



Airdrop Nexgen menawarkan nilai utama:



\- \*\*Satu tempat untuk informasi dan catatan airdrop.\*\*

\- \*\*Dashboard pribadi agar user tidak lupa progress project.\*\*

\- \*\*Tampilan modern Web3 yang profesional.\*\*

\- \*\*Data tetap ada saat refresh normal.\*\*

\- \*\*Dukungan mode gelap dan terang.\*\*

\- \*\*Dukungan bahasa Indonesia dan English.\*\*

\- \*\*Daftar network mainnet dan testnet yang lengkap.\*\*

\- \*\*Export dan import JSON untuk backup manual.\*\*

\- \*\*Akses cepat ke komunitas Telegram dan kontak resmi.\*\*



\---



\## 8. Brand Identity



\### 8.1 Nama Brand



\*\*Airdrop Nexgen\*\*



\### 8.2 Slogan



\*\*Airdrop NexGen sharing crypto opportunities across generations for the future of blockchain.\*\*



\### 8.3 Positioning



Airdrop Nexgen diposisikan sebagai website komunitas Web3 Indonesia yang fokus pada airdrop, crypto alpha, tools gratis, dan dashboard tracking project.



\### 8.4 Karakter Brand



Brand harus terasa:



\- Modern

\- Futuristik

\- Rapi

\- Kredibel

\- Ramah pemula

\- Profesional

\- Web3-oriented

\- Premium tapi tetap mudah digunakan



\---



\## 9. Struktur Produk



Website terdiri dari beberapa bagian utama:



```txt

Airdrop Nexgen Website

├─ Landing Page

├─ Tools Page

├─ Dashboard Catatan Airdrop

├─ Login Gate

├─ Floating Contact

├─ Footer

└─ Mini Game Footer

```



\---



\## 10. Landing Page



Landing page adalah halaman publik yang memperkenalkan komunitas Airdrop Nexgen.



\### 10.1 Tujuan Landing Page



\- Menjelaskan identitas Airdrop Nexgen.

\- Menampilkan fokus komunitas pada Web3, crypto, airdrop, dan alpha.

\- Mengarahkan user untuk join Telegram.

\- Mengarahkan user untuk membuka dashboard catatan airdrop.

\- Menampilkan kredibilitas komunitas melalui social proof.

\- Menjelaskan fitur dan manfaat produk.



\### 10.2 Elemen Landing Page



Landing page harus memiliki:



\- Header / Navbar

\- Logo Airdrop Nexgen

\- Hero section

\- CTA Join Telegram

\- CTA Buka Dashboard Airdrop

\- Social proof counter

\- About section

\- Featured Web3 categories

\- Tools section

\- Network ecosystem section

\- FAQ

\- Footer

\- Floating contact button



\---



\## 11. Header dan Navbar



Header digunakan untuk navigasi utama.



\### 11.1 Menu Navbar



Menu utama:



\- Alpha

\- Tools

\- Dashboard

\- FAQ

\- Join Telegram



\### 11.2 Fitur Header



Header harus mendukung:



\- Mode terang dan gelap

\- Toggle bahasa ID/EN

\- Toggle theme dark/light

\- CTA Join Telegram

\- Navigasi smooth scroll

\- Mobile responsive



\### 11.3 Requirement UI Header



\- Header harus sticky atau mudah diakses.

\- Tidak boleh menutupi konten utama.

\- Tombol harus jelas dan tidak terlalu kecil di mobile.

\- Warna teks harus tetap terbaca di mode gelap.

\- Toggle bahasa harus memiliki animasi geser yang rapi.



\---



\## 12. Hero Section



Hero section adalah bagian pembuka website.



\### 12.1 Konten Hero Bahasa Indonesia



Judul utama:



\*\*Pusat Airdrop Web3 Generasi Berikutnya\*\*



Deskripsi:



\*\*Temukan peluang airdrop, tools gratis, informasi early alpha, dan kelola semua project garapanmu dalam satu website yang modern, ringan, dan rapi.\*\*



Slogan:



\*\*Airdrop NexGen sharing crypto opportunities across generations for the future of blockchain.\*\*



Badge:



\*\*Tanpa biaya • Mobile friendly • Local-first storage\*\*



\### 12.2 Konten Hero Bahasa English



Judul utama:



\*\*Next-Gen Web3 Airdrop Hub\*\*



Deskripsi:



\*\*Discover airdrop opportunities, free tools, early alpha, and manage every project in one modern, fast, and organized website.\*\*



Badge:



\*\*Free access • Mobile friendly • Local-first storage\*\*



\### 12.3 CTA Hero



Hero section harus memiliki dua CTA utama:



1\. \*\*Join Telegram\*\*

2\. \*\*Buka Dashboard Airdrop / Open Airdrop Dashboard\*\*



\### 12.4 Requirement UI Hero



\- Menggunakan gradient biru, cyan, dan violet.

\- Menggunakan glassmorphism card.

\- Memiliki efek glow yang soft.

\- Headline besar, tebal, dan premium.

\- Responsive di desktop dan mobile.

\- Tidak boleh terlalu ramai.

\- Animasi harus halus dan tidak mengganggu performa.



\---



\## 13. Social Proof Section



Social proof digunakan untuk membangun kredibilitas komunitas.



\### 13.1 Metrik yang Ditampilkan



\- Total Project Dikurasi

\- Project Sukses

\- Pengikut Komunitas

\- Pengikut Grup



\### 13.2 Requirement



\- Angka dapat menggunakan counter animation.

\- Card harus memiliki desain glassmorphism.

\- Angka utama menggunakan gradient.

\- Teks tetap terbaca di light mode dan dark mode.

\- Layout responsive: 4 kolom di desktop, 2 kolom/tablet, 1 kolom/mobile jika perlu.



\---



\## 14. About Section



\### 14.1 Judul



\*\*Airdrop Nexgen adalah pusat komunitas crypto Indonesia.\*\*



\### 14.2 Deskripsi



Airdrop Nexgen membantu pemburu airdrop menemukan project Web3 lebih cepat, memahami task lebih jelas, dan menyimpan progress secara terstruktur melalui dashboard pribadi.



\### 14.3 Tujuan About Section



\- Menjelaskan siapa Airdrop Nexgen.

\- Menjelaskan manfaat untuk user.

\- Menjelaskan bahwa website ini bukan hanya landing page, tapi juga memiliki dashboard tracking.



\---



\## 15. Tools Section



Tools section menampilkan fitur dan tools gratis untuk user.



\### 15.1 Judul



\*\*Semua yang Kamu Butuhkan dalam Satu Toolkit\*\*



\### 15.2 Deskripsi



Landing page komunitas + dashboard pencatatan airdrop yang bisa dipakai setiap hari.



\### 15.3 Tools yang Perlu Didukung



\- Dashboard catatan airdrop

\- Network list

\- RPC manager

\- Export JSON

\- Import JSON

\- Filter project

\- Link task manager

\- Status tracking



\---



\## 16. Kategori Web3



Website harus mendukung kategori project Web3 yang lengkap.



\### 16.1 Daftar Kategori



```txt

Testnet

Mainnet

DeFi

GameFi

NFT

SocialFi

DePIN

AI Crypto

Layer 1

Layer 2

Bridge

Wallet

Exchange

DEX

CEX Campaign

Quest Platform

Node

Validator

Restaking

Liquid Staking

Governance

DAO

Mini App

Waitlist

Retroactive

Incentivized Testnet

```



\### 16.2 Requirement



\- Kategori harus bisa digunakan di dashboard.

\- Kategori dapat ditampilkan sebagai chip atau card.

\- Klik kategori dari landing page dapat membuka dashboard dengan filter terkait.

\- Kategori harus mudah dibaca di dark mode.



\---



\## 17. Network Ecosystem



Website harus menyediakan daftar jaringan crypto yang lengkap untuk keperluan pencatatan airdrop.



\### 17.1 Network Utama



```txt

Ethereum

BNB Chain

Polygon

Avalanche

Fantom

Gnosis

Celo

Arbitrum

Optimism

Base

Linea

Scroll

zkSync Era

Mantle

Blast

Mode

Solana

Cosmos Hub

Osmosis

Celestia

Injective

Sei

Neutron

dYdX

Aptos

Sui

Bitcoin

Stacks

Merlin

BounceBit

Near

TON

Algorand

Polkadot

Kusama

Cardano

Tron

EigenLayer

Avail

Dymension

Ronin

Immutable

Xai

```



\### 17.2 Testnet



```txt

Sepolia

Holesky

BSC Testnet

opBNB Testnet

Polygon Amoy

Arbitrum Sepolia

Optimism Sepolia

Base Sepolia

Avalanche Fuji

zkSync Sepolia

Linea Sepolia

Scroll Sepolia

Solana Devnet

Solana Testnet

Cosmos Testnet

Osmosis Testnet

Celestia Testnet

Aptos Testnet

Sui Testnet

Monad Testnet

Berachain Testnet

Sahara AI Testnet

MegaETH Testnet

Custom Network

```



\### 17.3 Requirement Network



\- User bisa memilih network dari dropdown.

\- Dropdown harus terbaca jelas di mode gelap.

\- Harus ada opsi Custom Network.

\- Network populer dapat ditampilkan dengan logo.

\- Network RPC dapat disediakan sebagai tools tambahan.



\---



\## 18. RPC Manager



RPC Manager adalah tools untuk menampilkan RPC mainnet dan testnet.



\### 18.1 Fungsi



\- User memilih network.

\- Website menampilkan RPC mainnet dan testnet jika tersedia.

\- User bisa copy RPC.

\- User bisa menambahkan custom network.

\- User bisa menghapus custom network.



\### 18.2 Requirement



\- Copy RPC harus bekerja di browser.

\- Jika Clipboard API gagal, gunakan fallback copy.

\- Custom network disimpan di localStorage.

\- Maksimal custom network disarankan 5 untuk menjaga UI tetap rapi.

\- Tampilkan pesan jika copy berhasil atau gagal.



\---



\## 19. Dashboard Catatan Airdrop



Dashboard adalah fitur inti produk.



\### 19.1 Tujuan Dashboard



Membantu user mencatat semua project airdrop agar tidak lupa task, wallet, UID, deadline, dan progress.



\### 19.2 Fitur Dashboard



Dashboard harus mendukung:



\- Tambah catatan

\- Edit catatan

\- Hapus catatan

\- Duplikasi catatan

\- Filter catatan

\- Sort catatan

\- Export JSON

\- Import JSON

\- Draft form otomatis

\- Empty state

\- Badge status

\- Badge prioritas

\- Link website project

\- Link task

\- Penyimpanan local-first



\### 19.3 Deskripsi Dashboard



\*\*Tambah, edit, filter, export, dan import catatan project. Data tersimpan di browser dan tetap ada saat refresh normal.\*\*



\---



\## 20. Field Form Catatan Airdrop



Form dashboard harus memiliki field berikut:



```txt

Nama Project

Website Project

Kategori

Jenis Project

Network

Status

Wallet Address

Email Login

Username

UID / Referral Code

Task Harian

Link Task

Modal / Fee

Reward Estimasi

Tanggal Mulai

Deadline

Prioritas

Tag

Catatan Tambahan

```



\### 20.1 Detail Field



\#### Nama Project



Digunakan untuk mencatat nama project airdrop.



\#### Website Project



Berisi URL website resmi project.



\#### Kategori



Menggunakan daftar kategori Web3 seperti DeFi, GameFi, NFT, AI Crypto, Testnet, Mainnet, dan lainnya.



\#### Jenis Project



Contoh:



```txt

Testnet

Mainnet

Waitlist

Mini App

Retroactive

Incentivized Testnet

```



\#### Network



Berisi jaringan crypto yang digunakan project.



\#### Status



Berisi progress project.



\#### Wallet Address



Alamat wallet yang digunakan untuk project tersebut.



\#### Email Login



Email yang dipakai untuk login ke project.



\#### Username



Username akun project, Discord, Telegram, X/Twitter, atau platform lain.



\#### UID / Referral Code



ID user, kode referral, atau kode invite.



\#### Task Harian



Catatan task seperti daily check-in, claim faucet, swap testnet, bridge, mint NFT, atau join campaign.



\#### Link Task



URL menuju task, misalnya Galxe, Zealy, Layer3, QuestN, atau website project.



\#### Modal / Fee



Biaya yang digunakan, misalnya gas fee, bridge fee, atau modal on-chain.



\#### Reward Estimasi



Estimasi reward atau status reward, misalnya TBA, token, NFT, point, XP, atau allocation.



\#### Tanggal Mulai



Tanggal user mulai mengerjakan project.



\#### Deadline



Batas waktu campaign atau task.



\#### Prioritas



Prioritas project.



\#### Tag



Tag bebas seperti Early, Alpha, Hot, Partner, Testnet, Potential, dan lainnya.



\#### Catatan Tambahan



Catatan bebas untuk informasi penting lain.



\---



\## 21. Status Project



Status yang wajib tersedia:



```txt

Belum Mulai

Sedang Dikerjakan

Menunggu Update

Selesai

Eligible

Tidak Eligible

Claimed

Gagal

Diarsipkan

```



\### 21.1 Warna Status



Rekomendasi warna:



```txt

Belum Mulai       = Slate / abu-abu

Sedang Dikerjakan = Biru

Menunggu Update   = Amber / kuning

Selesai           = Emerald / hijau

Eligible          = Violet

Tidak Eligible    = Merah

Claimed           = Hijau

Gagal             = Rose / merah tua

Diarsipkan        = Zinc / abu gelap

```



\### 21.2 Requirement Status



\- Status tampil sebagai badge.

\- Warna badge harus jelas di light mode dan dark mode.

\- Status dapat digunakan sebagai filter.

\- Status dapat digunakan untuk melihat progress user.



\---



\## 22. Prioritas Project



Prioritas yang tersedia:



```txt

Low

Medium

High

```



\### 22.1 Requirement Prioritas



\- Prioritas harus tampil jelas di card catatan.

\- User bisa filter atau sort berdasarkan prioritas.

\- Project High priority dapat diberi visual lebih menonjol.



\---



\## 23. Filter dan Search Dashboard



Dashboard harus memiliki filter yang memudahkan user menemukan catatan.



\### 23.1 Search



Placeholder:



\*\*Cari project, network, UID, tag...\*\*



Search harus mencari berdasarkan:



\- Nama project

\- Network

\- UID

\- Tag

\- Username

\- Website

\- Catatan



\### 23.2 Filter



Filter utama:



```txt

Semua Status

Semua Network

Semua Kategori

```



\### 23.3 Sorting



Rekomendasi sorting:



```txt

Terbaru

Terlama

Deadline Terdekat

Prioritas Tertinggi

Nama A-Z

Status Progress

```



\---



\## 24. Empty State



Jika belum ada catatan, dashboard harus menampilkan empty state.



\### 24.1 Copy Empty State



\*\*Belum ada catatan airdrop.\*\*



\*\*Mulai catat project pertama kamu agar tidak lupa task, wallet, UID, dan progress garapan.\*\*



\### 24.2 CTA Empty State



Tombol:



\*\*Tambah Catatan\*\*



\---



\## 25. Export dan Import JSON



Dashboard harus mendukung backup manual dengan export dan import JSON.



\### 25.1 Export JSON



Fungsi:



\- Mengunduh semua catatan user ke file `.json`.

\- File bisa digunakan untuk backup.

\- File dapat diimport kembali jika data hilang.



\### 25.2 Import JSON



Fungsi:



\- User upload file `.json`.

\- Sistem membaca data.

\- Data dimasukkan ke dashboard.



\### 25.3 Requirement Keamanan Import



\- Validasi bahwa file berisi array.

\- Abaikan data rusak.

\- Tampilkan error jika format salah.

\- Jangan langsung menimpa data tanpa peringatan jika ada data lama.

\- Untuk versi lanjut, sediakan pilihan merge atau replace.



\---



\## 26. Local-First Storage



Dashboard menggunakan konsep local-first.



\### 26.1 Fungsi



Data disimpan di browser agar tetap ada saat refresh normal.



\### 26.2 Data yang Disimpan



\- Catatan airdrop

\- Draft form

\- Theme

\- Bahasa

\- Filter terakhir

\- Data login lokal

\- Custom network



\### 26.3 Requirement



\- Data tidak hilang saat refresh normal.

\- Data dipisahkan berdasarkan user/email.

\- Gunakan key storage yang aman dan rapi.

\- Jangan menyimpan password mentah.

\- Jangan mengklaim 100% aman jika hanya menggunakan localStorage.



\### 26.4 Catatan Penting



LocalStorage bukan database production. Data bisa hilang jika:



\- Browser cache dibersihkan.

\- User menggunakan incognito mode.

\- Device rusak.

\- Browser reset.

\- User pindah device.



Untuk production, perlu cloud sync menggunakan Supabase atau Firebase.



\---



\## 27. Login dan Private Dashboard



Dashboard harus terasa private agar catatan airdrop user tidak mudah dilihat orang lain.



\### 27.1 Login Saat Ini



Sistem existing mendukung:



\- Firebase Authentication

\- Google provider

\- Demo local login

\- Auth user disimpan di localStorage

\- Data dashboard dipisahkan berdasarkan email/user key



\### 27.2 Login Gate



Jika user belum login, saat membuka dashboard akan muncul modal:



\*\*Private Dashboard Access\*\*



Modal harus menjelaskan:



\- Dashboard bersifat pribadi.

\- Login digunakan untuk memisahkan catatan.

\- Demo local hanya untuk testing.

\- Firebase config harus dipasang dan Google provider harus aktif agar login Google asli aktif.



\### 27.3 Requirement Login Google



\- Gunakan Firebase Authentication dengan Google provider.

\- Firebase config tidak boleh hardcode langsung di komponen untuk production.

\- Simpan Firebase config di environment variable `VITE_FIREBASE_*`.

\- Domain production harus dimasukkan ke Authorized domains di Firebase Authentication.

\- Jika Firebase/Google provider belum dikonfigurasi, tampilkan pesan jelas.



\### 27.4 Requirement Production



Untuk keamanan yang lebih benar, gunakan:



```txt

Supabase Auth atau Firebase Auth

Database per user

Row Level Security / Security Rules

Cloud sync

Session management

Logout

```



\### 27.5 Catatan Keamanan



Login local/demo hanya cocok untuk testing. Untuk website publik dan private sungguhan, wajib menggunakan auth backend.



\---



\## 28. Mode Bahasa ID/EN



Website harus mendukung dua bahasa:



```txt

Indonesia

English

```



\### 28.1 Requirement Bahasa



\- Toggle bahasa tersedia di header.

\- Perubahan bahasa langsung terlihat tanpa reload.

\- Pilihan bahasa disimpan di localStorage.

\- Semua teks penting harus diterjemahkan.

\- Project name dan catatan user tidak perlu diterjemahkan otomatis.



\### 28.2 Area yang Harus Mendukung Terjemahan



\- Navbar

\- Hero section

\- CTA

\- Social proof label

\- About section

\- Tools section

\- Dashboard title

\- Dashboard description

\- Form label

\- Placeholder

\- Empty state

\- Button

\- FAQ

\- Footer



\---



\## 29. Dark Mode dan Light Mode



Website harus mendukung mode terang dan gelap.



\### 29.1 Light Mode



Style light mode:



```txt

Background: putih / biru muda lembut

Text utama: slate/black

Accent: blue, cyan, violet

Card: white glass

Border: blue transparent

```



\### 29.2 Dark Mode



Style dark mode:



```txt

Background: navy gelap / dark Web3

Text utama: putih

Text secondary: slate muda

Accent: cyan, blue, violet

Card: dark glass

Border: cyan transparent

```



\### 29.3 Requirement Dark Mode



\- Teks tidak boleh hilang.

\- Select dropdown harus terbaca.

\- Option dropdown harus kontras.

\- Card tidak boleh terlalu gelap.

\- CTA tetap menonjol.

\- Input dan textarea tetap mudah dibaca.

\- Badge status tetap jelas.



\---



\## 30. UI/UX Design System



\### 30.1 Style Visual



Gunakan gaya:



\- Modern Web3

\- Clean

\- Glassmorphism

\- Soft glow

\- Gradient blue/cyan/violet

\- Rounded card

\- Premium spacing

\- Smooth animation



\### 30.2 Warna Utama



```txt

Blue: #2563EB

Cyan: #06B6D4

Violet: #7C3AED

Dark Navy: #050816

White: #FFFFFF

Slate Text: #0F172A

Muted Text: #64748B

```



\### 30.3 Font



Rekomendasi font:



```txt

Plus Jakarta Sans

Inter

Manrope

Space Grotesk untuk headline

Sora untuk headline alternatif

```



\### 30.4 Button



Button utama:



\- Gradient blue → cyan → violet

\- Border radius besar

\- Shadow soft

\- Hover naik sedikit

\- Teks tebal

\- Mobile friendly



\### 30.5 Card



Card utama:



\- Glass background

\- Border transparan

\- Backdrop blur

\- Shadow soft

\- Border radius besar

\- Hover smooth



\---



\## 31. Floating Contact



Website harus memiliki floating contact button.



\### 31.1 Link Floating Contact



```txt

Telegram: https://t.me/airdropnexgenid

Discussion: https://t.me/airdropnexgendiscussion

Linktree: https://linktr.ee/airdropnexgenid

WhatsApp: https://wa.me/6282136099727

```



\### 31.2 Requirement



\- Tombol floating tidak mengganggu konten.

\- Bisa expand/collapse.

\- Mobile friendly.

\- Icon dan label jelas.

\- Klik membuka link di tab baru jika sesuai.

\- Desain mengikuti style website.



\---



\## 32. Footer



Footer berisi:



\- Brand Airdrop Nexgen

\- Deskripsi komunitas

\- Link penting

\- CTA komunitas

\- Disclaimer

\- Mini game opsional



\### 32.1 Footer Description



\*\*Website komunitas Web3 Indonesia untuk informasi airdrop, tools gratis, early alpha, dan dashboard catatan project.\*\*



\### 32.2 Disclaimer



Website harus menampilkan disclaimer:



```txt

Konten di Airdrop Nexgen bukan financial advice. Selalu lakukan riset sendiri sebelum mengikuti project crypto atau melakukan transaksi on-chain.

```



\---



\## 33. Mini Game Footer



Website dapat memiliki mini game T-Rex di footer sebagai elemen unik.



\### 33.1 Fungsi



\- User bisa bermain game kecil.

\- Game menggunakan canvas.

\- User bisa lompat dengan klik atau tombol Space.

\- Menampilkan score.



\### 33.2 Requirement



\- Tidak mengganggu performa.

\- Tidak membuat footer berat di mobile.

\- Bisa dinonaktifkan jika performa buruk.

\- Tidak boleh mengganggu akses link footer.



\---



\## 34. Performance Requirement



Website harus:



\- Cepat dibuka.

\- Ringan di mobile.

\- Tidak terlalu banyak animasi berat.

\- Tidak lag saat scroll.

\- Form dashboard tetap responsif.

\- Import/export tidak membuat UI freeze untuk data kecil sampai sedang.



\### 34.1 Target



```txt

Mobile friendly

Responsive semua ukuran layar

Tidak ada syntax error

Tidak ada infinite loading

Tidak ada teks hilang di dark mode

Tidak ada layout terpotong

```



\---



\## 35. Accessibility Requirement



Website harus memperhatikan aksesibilitas:



\- Tombol memiliki label jelas.

\- Warna teks kontras.

\- Input memiliki label.

\- Modal bisa ditutup.

\- Navigasi keyboard dasar berjalan.

\- Focus state terlihat.

\- Icon dekoratif menggunakan aria-hidden jika perlu.



\---



\## 36. SEO Requirement



Landing page harus mendukung SEO dasar.



\### 36.1 Meta



Rekomendasi meta title:



```txt

Airdrop Nexgen — Web3 Airdrop Hub \& Crypto Community

```



Meta description:



```txt

Airdrop Nexgen adalah komunitas Web3 Indonesia untuk informasi airdrop, tools gratis, early alpha, dan dashboard catatan project crypto.

```



\### 36.2 Keyword



```txt

airdrop crypto

airdrop Indonesia

web3 community

testnet airdrop

crypto alpha

airdrop dashboard

Airdrop Nexgen

```



\---



\## 37. Tech Stack Existing



Berdasarkan file JSX existing, teknologi yang digunakan:



```txt

React

JSX

Tailwind CSS utility classes

LocalStorage

Google Identity Services

Canvas API

Browser File API

Clipboard API

```



\---



\## 38. Tech Stack Rekomendasi Production



Untuk pengembangan lebih profesional, gunakan:



```txt

Next.js

React

TypeScript

Tailwind CSS

Framer Motion

Zustand

React Hook Form

Zod

IndexedDB

Supabase Auth

Supabase Database

Vercel

```



\### 38.1 Alasan



\- Next.js bagus untuk routing dan SEO.

\- TypeScript mengurangi bug.

\- Tailwind cocok untuk UI cepat dan konsisten.

\- Supabase cocok untuk auth dan database user.

\- IndexedDB lebih cocok untuk data lokal besar dibanding localStorage.

\- Vercel mudah untuk deploy.



\---



\## 39. Struktur Folder Rekomendasi



Jika file JSX ingin dirapikan, gunakan struktur berikut:



```txt

src/

├─ App.jsx

├─ components/

│  ├─ Header.jsx

│  ├─ Logo.jsx

│  ├─ LandingPage.jsx

│  ├─ HeroSection.jsx

│  ├─ SocialProof.jsx

│  ├─ ToolsSection.jsx

│  ├─ NetworkSection.jsx

│  ├─ DashboardPage.jsx

│  ├─ NoteForm.jsx

│  ├─ NoteCard.jsx

│  ├─ GoogleLoginGate.jsx

│  ├─ FloatingContact.jsx

│  ├─ Footer.jsx

│  └─ FooterTrexGame.jsx

├─ data/

│  ├─ links.js

│  ├─ networks.js

│  ├─ categories.js

│  ├─ statuses.js

│  └─ translations.js

├─ hooks/

│  ├─ useLocalState.js

│  ├─ useGoogleAuth.js

│  └─ useDashboardNotes.js

├─ utils/

│  ├─ storage.js

│  ├─ clipboard.js

│  ├─ id.js

│  └─ validation.js

└─ styles/

&#x20;  └─ globals.css

```



\---



\## 40. Roadmap Pengembangan



\### Phase 1 — Stabilkan Website Existing



Fokus:



\- Pecah file besar menjadi komponen kecil.

\- Perbaiki bug dark mode.

\- Pastikan dropdown network terbaca.

\- Pastikan login modal tidak error.

\- Pastikan export/import berjalan.

\- Pastikan tidak ada syntax error.

\- Pastikan responsive mobile.



\### Phase 2 — Dashboard Lebih Rapi



Fokus:



\- Tambah sorting.

\- Tambah filter lanjutan.

\- Tambah archive/restore.

\- Tambah duplicate note.

\- Tambah bulk action.

\- Tambah view mode grid/list.

\- Tambah reminder deadline.



\### Phase 3 — Auth Production



Fokus:



\- Pasang Google OAuth asli.

\- Integrasi Supabase/Firebase.

\- Simpan data per user.

\- Aktifkan RLS/security rules.

\- Tambah cloud sync.

\- Tambah logout yang jelas.



\### Phase 4 — Data Safety



Fokus:



\- Gunakan IndexedDB.

\- Tambah backup otomatis.

\- Tambah restore backup.

\- Tambah warning jika data belum tersimpan.

\- Tambah sync status.

\- Tambah export/import yang lebih aman.



\### Phase 5 — Community Features



Fokus:



\- Announcement project.

\- Alpha feed.

\- Tools directory.

\- Airdrop calendar.

\- Community leaderboard.

\- AI assistant / Nexgen AI Agent.

\- Project recommendation.



\---



\## 41. Acceptance Criteria



Website dianggap berhasil jika:



\- Landing page tampil modern dan profesional.

\- Semua tombol utama bisa diklik.

\- Dashboard bisa dibuka setelah login/demo login.

\- User bisa tambah, edit, hapus, dan filter catatan.

\- Data tidak hilang setelah refresh normal.

\- Export JSON berhasil.

\- Import JSON berhasil.

\- Dark mode tidak membuat teks hilang.

\- Dropdown network terlihat jelas.

\- Bahasa ID/EN berjalan.

\- Floating contact berfungsi.

\- Website responsive di mobile dan desktop.

\- Tidak ada syntax error di console.

\- Tidak ada layout terpotong.

\- Tidak ada loading loop.



\---



\## 42. Risiko Produk



\### 42.1 Risiko LocalStorage



LocalStorage tidak cocok untuk keamanan production penuh. Data bisa hilang jika browser dibersihkan.



\### 42.2 Risiko Login Demo



Login demo hanya cocok untuk testing. Jangan dianggap sebagai sistem login aman.



\### 42.3 Risiko File Terlalu Besar



Jika semua kode tetap dalam satu file JSX, maintenance akan sulit. Perlu refactor ke komponen kecil.



\### 42.4 Risiko Import JSON



Import JSON perlu validasi agar data rusak tidak masuk ke dashboard.



\### 42.5 Risiko Performa



Animasi berlebihan dan mini game footer bisa mempengaruhi performa mobile jika tidak dioptimasi.



\---



\## 43. Rekomendasi Untuk Codex



Gunakan instruksi berikut saat meminta Codex mengerjakan project:



```txt

Baca PRD.md dan file JSX existing.



Tugas:

1\. Jangan hapus fitur lama tanpa alasan.

2\. Rapikan struktur website menjadi komponen kecil.

3\. Pastikan dashboard catatan airdrop tetap berjalan.

4\. Pastikan data tidak hilang setelah refresh normal.

5\. Perbaiki dark mode agar semua teks dan dropdown terlihat.

6\. Perbaiki login modal agar aman dan tidak syntax error.

7\. Pastikan semua tombol utama bisa diklik.

8\. Pastikan website responsive.

9\. Jalankan pengecekan syntax/build jika tersedia.

10\. Jelaskan file apa saja yang diubah.

```



\---



\## 44. Kesimpulan



Airdrop Nexgen adalah website komunitas Web3 Indonesia yang menggabungkan landing page publik dan dashboard pribadi untuk catatan airdrop.



Produk ini memiliki potensi lebih besar dari landing page biasa karena sudah memiliki fitur nyata untuk user, yaitu dashboard tracking project.



Fitur utama:



```txt

Landing page komunitas

Dashboard catatan airdrop

Local-first storage

Login gate

Google login support

Demo local login

Mode gelap dan terang

Bahasa Indonesia dan English

Network list lengkap

RPC manager

Export/import JSON

Floating contact

Footer mini game

```



Target final produk adalah menjadi portal komunitas Web3 yang modern, rapi, private, dan berguna untuk pemburu airdrop Indonesia.

