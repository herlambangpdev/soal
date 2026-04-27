const RAW_USERS = `Muhammad Ridha - BPS Provinsi Aceh
Jimmy Saputra Sebayang - BPS Provinsi Sumatera Utara
Sconda Novriadi - BPS Provinsi Sumatera Barat
Benny Firmansyah - BPS Provinsi Sumatera Barat
Amalia Noviani - BPS Provinsi Sumatera Barat
Erlindo Erwin - BPS Provinsi Riau
Muhammad Zulky Al Amri - BPS Provinsi Jambi
Sabit Huraira - BPS Provinsi Sumatera Selatan
Rey Ronald Purba - BPS Provinsi Bengkulu
Hesti Ayuningtiyas - BPS Provinsi Lampung
Jamik Safitri - BPS Provinsi Kepulauan Bangka Belitung
Hari Partakoesoema - BPS Provinsi Kepulauan Riau
Marwan Wahyudin - BPS Provinsi DKI Jakarta
Selamet Haryoko - BPS Provinsi DKI Jakarta
Adi Wijaya - BPS Provinsi DKI Jakarta
Urip Kurniawan - BPS Provinsi DKI Jakarta
Handoko - BPS Provinsi DKI Jakarta
Naufal Rasyid - BPS Provinsi DKI Jakarta
Raden Anita Kusumawardani - BPS Provinsi Jawa Barat
Marisa Kusuma Putri - BPS Provinsi Jawa Barat
Meryanti Sri Wulandari - BPS Provinsi Jawa Tengah
Muhamad Fuad Hasan - BPS Provinsi D.I Yogyakarta
Amin Sani Kertiyasa - BPS Provinsi Jawa Timur
Sukma Direja - BPS Provinsi Banten
Ketut Darma Putra - BPS Provinsi Bali
Isna Zuriatina - BPS Provinsi Nusa Tenggara Barat
Zaragoza I.P.Sedeh - BPS Provinsi Nusa Tenggara Timur
Risky - BPS Provinsi Kalimantan Barat
Desti Isna Purwani - BPS Provinsi Kalimantan Tengah
Wahdania Rosyada - BPS Provinsi Kalimantan Selatan
Nurliana - BPS Provinsi Kalimantan Selatan
Deppi Andam Dewi - BPS Provinsi Kalimantan Timur
Chairunnisa Julfadlina - BPS Provinsi Kalimantan Utara
Sih Kawuri Sejati - BPS Provinsi Sulawesi Utara
Nurul Solikha Nofiani - BPS Provinsi Sulawesi Tengah
Luthfi MS - BPS Provinsi Sulawesi Selatan
Vianey Weda Rahesti - BPS Provinsi Sulawesi Tenggara
Fida Yus Faizah - BPS Provinsi Gorontalo
Medya Herliati - BPS Provinsi Sulawesi Barat
Pudji Irianingsih - BPS Provinsi Maluku
Abd. Halim Tuasikal - BPS Provinsi Maluku
Gani Gunawan - BPS Provinsi Maluku Utara
Rahmadian Muttaqin - BPS Provinsi Papua Barat
Eriyanto Adhi Setyawan - BPS Provinsi Papua
Suci Helga Papuani Simbiak - BPS Provinsi Papua
Clara Arsinta SST - Biro Perencanaan dan Kerja Sama
Isaura Paradise - Biro Perencanaan dan Kerja Sama
Iin Husjakarsih - Direktorat Metodologi Statistik dan Sains Data
Yulianti Bani Adji - Direktorat Sistem Informasi Statistik
Ndaru Nuswantari - Direktorat Sistem Informasi Statistik
Suherman - Direktorat Statistik Distribusi
Leonardo Alexius Simamora - Direktorat Statistik Harga
M. Qadarian Bahagia - Direktorat Statistik Industri
Neny Aditina - Direktorat Statistik Kependudukan dan Ketenagakerjaan
Hardianto - Direktorat Statistik Kesejahteraan Rakyat
Tri Windiarto - Direktorat Statistik Ketahanan Sosial
Wahyu Sunyoto Jati - Direktorat Statistik Jasa
Achmad Dahlan - Direktorat Statistik Sumber Daya Mineral dan Konstruksi
Nialita Rahmadhani - Direktorat Statistik Sumber Daya Hayati
Sari Novianti - Biro Sumber Daya Manusia
Martina Nurma Dewi - Pusat Pendidikan dan Pelatihan
Salsabila Khotibatunnisa - Pusat Pendidikan dan Pelatihan
Nurlatifah - Pusat Pendidikan dan Pelatihan
Herlambang Permadi - Pusat Pendidikan dan Pelatihan
Nurina Paramitasari - Pusat Pendidikan dan Pelatihan
Lasma - Pusat Pendidikan dan Pelatihan
Wahyu Hardi Puspiaji - Pusat Pendidikan dan Pelatihan
Ardya Reyhan Yafie - Pusat Pendidikan dan Pelatihan
Valentina A. Simbolon - Pusat Pendidikan dan Pelatihan`;

// ====== BLINK MESSAGES ======
const BLINK_MESSAGES = [
    { text: "🔥 Semangat kak! Satu soalmu sangat berarti untuk Sensus 2026! 🚀", color: "#ef4444" },
    { text: "☕ Kopi dulu, senyum dulu, baru bikin soal! 😆", color: "#f97316" },
    { text: "✨ Jangan bikin soal yang terlalu susah ya, kasihan pesertanya nanti nangis 🥺", color: "#8b5cf6" },
    { text: "💪 Fokus dan teliti! BPS KEREN! 🌟", color: "#2563eb" },
    { text: "📝 Kontribusimu hari ini adalah jejak kebaikan untuk BPS 🌻", color: "#059669" },
    { text: "😎 Cie yang lagi mikir keras cari jebakan buat soal... jangan kejam-kejam ya! 🙃", color: "#dc2626" },
    { text: "💡 'Soal yang baik lahir dari hati yang damai' 😌 (adminnya ngarang sih) 🤣", color: "#7c3aed" },
    { text: "🎁 Ada doa dari admin buat yang nyumbang soal paling banyak hari ini! 🙏", color: "#d97706" },
    { text: "🚀 Gaskeun! Tunjukin kalau BPS dari provinsimu rajin-rajin semua! 🏆", color: "#0284c7" },
    { text: "🎤 Jalan-jalan ke kota Blitar... Kalau BPS-nya pada pintar, Bangsa makmur sejahtera menanti! 🇮🇩", color: "#16a34a" },
    { text: "🍎 Wahai kontributor yang kutunggu, Bikin soalnya yang gampang ya! 😂", color: "#b45309" },
    { text: "🦅 Ayo kerjain lagi! Target 20 soal harus tercapai! 🏃‍♂️", color: "#be185d" },
    { text: "🍉 Ayo selesaikan target 20 soalnya! Kamu pasti bisa! 😤", color: "#9f1239" },
    { text: "🐟 Bikin soal itu amanat! Kalau pusing minum cokelat! 🚀", color: "#1d4ed8" },
    { text: "💻 Error itu wajar, yang nggak wajar itu belum nyumbang 20 soal! Gaskeun! 🧐", color: "#7e22ce" },
    // 50 PANTUN TAMBAHAN
    { text: "🍲 Makan soto dicampur bakmi, semangat terus Sensus Ekonomi! 📊", color: "#ef4444" },
    { text: "🥭 Jalan-jalan ke kota Jambi, mampir sebentar beli manggis. Ayo semangat Sensus Ekonomi, biar data makin presisi! 🌟", color: "#f97316" },
    { text: "👕 Beli baju warnanya biru, belinya di pasar pagi. Sensus Ekonomi ilmu yang baru, BPS selalu di hati! 💙", color: "#8b5cf6" },
    { text: "🍳 Masak nasi jadi kerak, ditambah telur dan lalapan. BPS kerja serentak, Sensus Ekonomi jadi harapan! 🚀", color: "#2563eb" },
    { text: "🍅 Pergi ke pasar beli tomat, pulangnya beli pepaya. Wahai pejuang data yang hebat, Sensus Ekonomi pasti jaya! 💪", color: "#059669" },
    { text: "🍘 Makan kerupuk bunyinya kress, minum es teh sehabis gerimis. Bikin soal jangan sampai stres, biar hasilnya tetap eksotis! 😆", color: "#dc2626" },
    { text: "🌴 Pohon kelapa tumbuh di tepi, daunnya melambai ke lautan. Mari sukseskan Sensus Ekonomi, untuk kemajuan masa depan! 🌅", color: "#7c3aed" },
    { text: "🌹 Bunga mawar bunga melati, harum semerbak di pagi hari. Sensus Ekonomi lekat di hati, demi data yang akurat pasti! 🌺", color: "#d97706" },
    { text: "☕ Pagi-pagi minum jamu, badannya sehat pikiran cerdas. BPS itu andalanmu, soal Sensus harus yang berkelas! 😎", color: "#0284c7" },
    { text: "🛠️ Ke toko besi beli kawat, untuk memagar kebun kelapa. Kalau pikiran lagi penat, ngopi dulu jangan lupa! ☕", color: "#16a34a" },
    { text: "🍢 Beli sate di Madura, bumbunya kacang gurih rasanya. BPS mencatat negara, Sensus Ekonomi kuncinya! 🔑", color: "#b45309" },
    { text: "🛶 Jalan-jalan ke Samarinda, lihat sungai yang begitu lebar. Pejuang data tidak pernah reda, soal-soal terus tersebar! 🌊", color: "#be185d" },
    { text: "🐈 Anak kucing lari ke taman, ngejar kupu-kupu warna-warni. BPS tempatnya orang idaman, sukseskan terus Sensus Ekonomi! 🦋", color: "#9f1239" },
    { text: "👟 Beli sepatu mereknya Bata, dipakai lari ke tengah lapangan. Sensus Ekonomi kumpulan data, untuk bangsa berkemajuan! 🏃", color: "#1d4ed8" },
    { text: "🕊️ Burung merpati terbang tinggi, hinggap sebentar di atas dahan. Soal Sensus terus dibagi, sebagai wujud pengabdian! 🌍", color: "#7e22ce" },
    { text: "🥭 Makan mangga manis rasanya, dipetik langsung dari kebun. BPS hebat kinerjanya, data ekonomi siap disusun! 📊", color: "#ef4444" },
    { text: "🐟 Ikan lele ikan tenggiri, dimasak bumbu kuning menggoda. Bikin soal sambil ngopi, biar idenya makin menyala! 🔥", color: "#f97316" },
    { text: "☀️ Pagi hari cuaca cerah, embun menetes di pucuk daun. BPS kerja tak kenal lelah, Sensus Ekonomi mari bangun! 🌿", color: "#8b5cf6" },
    { text: "🚂 Ke Surabaya naik kereta, lewat stasiun Gubeng yang megah. Jangan pernah bosan bikin data, Sensus Ekonomi bawa berkah! 🎁", color: "#2563eb" },
    { text: "🪁 Main layangan di lapangan luas, ditiup angin terbang melayang. BPS kerjanya sangat cerdas, Sensus Ekonomi selalu gemilang! ✨", color: "#059669" },
    { text: "🍈 Buah nangka buah durian, rasanya manis aromanya wangi. Sensus Ekonomi butuh keahlian, BPS selalu siap mendampingi! 🤝", color: "#dc2626" },
    { text: "🍇 Beli duku di pasar Minggu, dapatnya banyak harganya murah. Jangan pernah merasa ragu, Sensus Ekonomi pasti terarah! 🎯", color: "#7c3aed" },
    { text: "⛵ Berlayar perahu di tengah lautan, diterjang ombak angin menderu. BPS selalu jadi panutan, hadirkan data yang selalu baru! 🌊", color: "#d97706" },
    { text: "🍲 Makan bubur pakai kecap, ditambah kerupuk makin gurih. Sensus Ekonomi makin mantap, kerja keras tidak akan letih! 💪", color: "#0284c7" },
    { text: "🌸 Bunga anggrek mekar merona, ditanam di pot warna warni. BPS memang luar biasa, sukseskan terus Sensus Ekonomi! 🏆", color: "#16a34a" },
    { text: "🌧️ Jalan-jalan ke kota hujan, makan asinan Bogor rasanya pas. BPS selalu jadi rujukan, Sensus Ekonomi jelas berkelas! 📈", color: "#b45309" },
    { text: "🦌 Ke kebun raya lihat rusa, rusanya jinak lucu sekali. BPS pahlawan data bangsa, Sensus Ekonomi harga mati! 🇮🇩", color: "#be185d" },
    { text: "🦅 Burung gagak burung kenari, terbang bebas di angkasa raya. Sensus Ekonomi kebanggaan negeri, BPS pasti makin berjaya! 🌟", color: "#9f1239" },
    { text: "🐟 Masak ikan pari bumbu pedas, dimakan sama nasi hangat. Bikin soal harus yang cerdas, Sensus Ekonomi penuh semangat! 🔥", color: "#1d4ed8" },
    { text: "🌾 Pak tani pergi ke sawah, menanam padi di pagi hari. BPS kerja bawa berkah, Sensus Ekonomi bangun negeri! 🏙️", color: "#7e22ce" },
    { text: "🎭 Jalan-jalan ke pulau Bali, lihat tari kecak memukau hati. Sensus Ekonomi jadi bukti, BPS kerja penuh dedikasi! ❤️", color: "#ef4444" },
    { text: "🔵 Main kelereng di halaman, kelerengnya bulat warna biru. BPS teman sepanjang zaman, Sensus Ekonomi selalu seru! 🎉", color: "#f97316" },
    { text: "🥞 Beli kue pukis di pasar malam, dimakan hangat enak rasanya. Sensus Ekonomi beri pencerahan, untuk ekonomi yang sejahtera! 💡", color: "#8b5cf6" },
    { text: "🌳 Pohon beringin daunnya lebat, tempat berteduh di kala siang. Orang BPS memang hebat, Sensus Ekonomi makin gemilang! 🌟", color: "#2563eb" },
    { text: "🍢 Makan sate padang pedas gila, minumnya es teler segar terasa. Sensus Ekonomi buat negara, BPS pantang putus asa! 🇮🇩", color: "#059669" },
    { text: "🕊️ Ke pasar burung beli merpati, merpatinya jinak suka menari. Sensus Ekonomi satukan hati, BPS pilar data negeri! 🏛️", color: "#dc2626" },
    { text: "🚲 Sepeda ontel beroda dua, dikayuh kakek ke tengah kota. BPS selalu siap sedia, Sensus Ekonomi kaya data! 📊", color: "#7c3aed" },
    { text: "🌼 Bunga kemboja putih bersih, jatuh di atas rumput hijau. BPS kerja tanpa pamrih, Sensus Ekonomi hilangkan galau! 😌", color: "#d97706" },
    { text: "👗 Beli batik di Beringharjo, coraknya indah harganya murah. Sensus Ekonomi makin jago, BPS bawa data yang cerah! ☀️", color: "#0284c7" },
    { text: "🥟 Makan pempek Palembang sedap, cukanya pedas bikin ketagihan. Sensus Ekonomi data lengkap, BPS selalu jadi pilihan! 🥇", color: "#16a34a" },
    { text: "🏛️ Jalan-jalan ke Borobudur, candinya megah penuh sejarah. Sensus Ekonomi tidak pernah tidur, BPS kerja pantang menyerah! 💪", color: "#b45309" },
    { text: "🦅 Terbang tinggi burung rajawali, menukik tajam mencari mangsa. Sensus Ekonomi bukti peduli, BPS bangun data untuk bangsa! 🇮🇩", color: "#be185d" },
    { text: "🍜 Makan bakso pakai urat, kuahnya panas pedas nendang. Sensus Ekonomi data akurat, BPS bikin ekonomi berkembang! 📈", color: "#9f1239" },
    { text: "🎻 Main biola gesek perlahan, suaranya merdu menyayat hati. Sensus Ekonomi beri perubahan, BPS kerja dengan teliti! 🔍", color: "#1d4ed8" },
    { text: "⛵ Perahu phinisi dari Sulawesi, berlayar jauh ke ujung dunia. Sensus Ekonomi penuh prestasi, BPS maju jaya selamanya! 🌎", color: "#7e22ce" },
    { text: "🌺 Bunga teratai mekar di kolam, warnanya merah cantik rupawan. Sensus Ekonomi bawa salam, BPS pahlawan pembangunan! 🦸‍♂️", color: "#ef4444" },
    { text: "🍚 Jalan-jalan ke Bukittinggi, makan nasi kapau enak nian. Sensus Ekonomi selalu di hati, BPS beri kepastian! ✅", color: "#f97316" },
    { text: "🍰 Ke Medan beli bika Ambon, rasanya manis legit di lidah. Sensus Ekonomi anti bocor, BPS data selalu indah! 💎", color: "#8b5cf6" },
    { text: "🎆 Lihat kembang api tahun baru, warnanya indah di langit kelam. Sensus Ekonomi semangat baru, BPS terdepan sepanjang zaman! 🚀", color: "#2563eb" },
    { text: "🥜 Makan ketoprak di pinggir jalan, bumbunya kacang kental menggoda. Sensus Ekonomi jadi andalan, BPS karya nyata tanpa jeda! 🏆", color: "#059669" }
];

document.addEventListener('DOMContentLoaded', () => {
    // UI Elements
    const loginSection = document.getElementById('login-section');
    const mainSection = document.getElementById('main-section');
    const loginForm = document.getElementById('login-form');
    const userSelect = document.getElementById('user-select');
    const currentUserName = document.getElementById('current-user-name');
    const logoutBtn = document.getElementById('logout-btn');
    const runningTextBanner = document.getElementById('running-text-banner');
    const blinkTextEl = document.getElementById('blink-text');

    let questionsSensek = [];
    let questionsRumtang = [];
    let currentUser = localStorage.getItem('lsp_quiz_user') || null;

    // ====== BLINK TEXT LOGIC ======
    let blinkMsgIndex = 0;
    let blinkVisible = true;
    let blinkInterval = null;

    function showNextMessage() {
        const msg = BLINK_MESSAGES[blinkMsgIndex % BLINK_MESSAGES.length];
        blinkTextEl.textContent = msg.text;
        blinkTextEl.style.color = 'white';
        blinkTextEl.style.opacity = '1';

        // Teks tampil selama 3 detik, lalu kedip sebentar sebelum ganti pesan
        blinkInterval = setTimeout(() => {
            // Kedip mati
            blinkTextEl.style.opacity = '0';
            // Setelah 400ms (gelap sebentar), ganti pesan dan tampilkan lagi
            blinkInterval = setTimeout(() => {
                blinkMsgIndex++;
                showNextMessage();
            }, 400);
        }, 3000);
    }

    function startBlinkText() {
        if (!blinkTextEl) return;
        blinkMsgIndex = 0;
        showNextMessage();
    }

    function stopBlinkText() {
        if (blinkInterval) {
            clearInterval(blinkInterval);
            blinkInterval = null;
        }
    }

    // ====== POPULATE USERS ======
    async function populateUsers() {
        let progressData = {};
        try {
            const response = await fetch('api.php?action=progress');
            const result = await response.json();
            if (result.status === 'success') {
                progressData = result.data;
            }
        } catch (e) {
            console.error("Gagal mengambil progress", e);
        }

        const usersArray = RAW_USERS.split('\n').map(u => u.trim()).filter(u => u);
        usersArray.forEach(user => {
            const option = document.createElement('option');
            option.value = user;
            
            const p = progressData[user] || { sensus_ekonomi: 0, rumah_tangga: 0, avg_quality: 0 };
            const totalSE = p.sensus_ekonomi || 0;
            const totalRT = p.rumah_tangga || 0;
            const qlt = p.avg_quality || 0;
            const qltStr = (totalSE + totalRT > 0) ? ` | Kualitas: ${qlt}%` : '';
            
            if (totalSE >= 10 && totalRT >= 10) {
                // Hijau: udah komplit 10 soal se dan ruta
                option.style.backgroundColor = '#dcfce7';
                option.style.color = '#166534';
                option.textContent = `🟢 ${user} (SE: ${totalSE}, RT: ${totalRT})${qltStr}`;
            } else if (totalSE > 0 || totalRT > 0) {
                // Oranye: udah mulai tapi blm selesai
                option.style.backgroundColor = '#ffedd5';
                option.style.color = '#9a3412';
                option.textContent = `🟠 ${user} (SE: ${totalSE}, RT: ${totalRT})${qltStr}`;
            } else {
                // Merah: belum sama sekali
                option.style.backgroundColor = '#fee2e2';
                option.style.color = '#991b1b';
                option.textContent = `🔴 ${user} (Belum mulai)`;
            }
            
            userSelect.appendChild(option);
        });
    }

    populateUsers();

    // Setup Quality Link visibility
    userSelect.addEventListener('change', (e) => {
        const qContainer = document.getElementById('quality-link-container');
        const qLink = document.getElementById('quality-link');
        const selected = e.target.value;
        if (selected) {
            qLink.href = `kualitas.php?user=${encodeURIComponent(selected)}`;
            qContainer.style.display = 'block';
        } else {
            qContainer.style.display = 'none';
        }
    });

    // ====== AUTH LOGIC ======
    function checkAuth() {
        if (currentUser) {
            loginSection.style.display = 'none';
            mainSection.style.display = 'block';
            if (runningTextBanner) runningTextBanner.style.display = 'flex';
            currentUserName.textContent = currentUser;
            startBlinkText();
            fetchAllQuestions();
        } else {
            loginSection.style.display = 'block';
            mainSection.style.display = 'none';
            if (runningTextBanner) runningTextBanner.style.display = 'none';
            stopBlinkText();
        }
    }

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const selected = userSelect.value;
        if (!selected) return;
        currentUser = selected;
        localStorage.setItem('lsp_quiz_user', currentUser);
        checkAuth();
    });

    // ====== LOGOUT CUSTOM MODAL ======
    const logoutModal = document.getElementById('logout-modal');
    const logoutModalText = document.getElementById('logout-modal-text');
    const logoutCancelBtn = document.getElementById('logout-cancel-btn');
    const logoutConfirmBtn = document.getElementById('logout-confirm-btn');

    const FUNNY_LOGOUT_MESSAGES = [
        "Yakin mau pergi? Kalau rindu balik ke aku lagi ya.. 🥺",
        "Udah capek ya bikin soalnya? Istirahat dulu gih, nanti lanjut lagi! ☕",
        "Yah kok keluar... Nanti aku kangen lho! 😭",
        "Beneran mau udahan? Padahal aku masih pengen nemenin kamu ngetik soal. 💻",
        "Keluar sekarang? Awas nanti kepikiran soal yang belum selesai! 👻"
    ];

    logoutBtn.addEventListener('click', () => {
        const randomMsg = FUNNY_LOGOUT_MESSAGES[Math.floor(Math.random() * FUNNY_LOGOUT_MESSAGES.length)];
        logoutModalText.textContent = randomMsg;
        logoutModal.classList.add('active');
    });

    logoutCancelBtn.addEventListener('click', () => {
        logoutModal.classList.remove('active');
    });

    logoutConfirmBtn.addEventListener('click', () => {
        logoutModal.classList.remove('active');
        currentUser = null;
        localStorage.removeItem('lsp_quiz_user');
        stopBlinkText();
        checkAuth();
    });

    // Close modal when clicking outside
    logoutModal.addEventListener('click', (e) => {
        if (e.target === logoutModal) logoutModal.classList.remove('active');
    });

    checkAuth();

    // ====== FETCH ALL ======
    async function fetchAllQuestions() {
        if (!currentUser) return;
        await Promise.all([
            fetchQuestions('sensus_ekonomi'),
            fetchQuestions('rumah_tangga')
        ]);
    }

    async function fetchQuestions(type) {
        try {
            const response = await fetch(`api.php?user=${encodeURIComponent(currentUser)}&type=${encodeURIComponent(type)}`);
            const result = await response.json();
            if (result.status === 'success') {
                if (type === 'sensus_ekonomi') {
                    questionsSensek = result.data;
                    renderQuestions('sensus_ekonomi');
                } else {
                    questionsRumtang = result.data;
                    renderQuestions('rumah_tangga');
                }
            } else {
                console.error("Gagal mengambil data:", result.message);
            }
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    }

    // ====== PROGRESS UPDATE ======
    function updateProgress() {
        const countSensek = questionsSensek.length;
        const countRumtang = questionsRumtang.length;
        const total = countSensek + countRumtang;
        const percent = Math.min((total / 20) * 100, 100);

        document.getElementById('count-sensek').textContent = countSensek;
        document.getElementById('count-rumtang').textContent = countRumtang;
        document.getElementById('total-count-label').textContent = `${total} / 20 soal`;
        document.getElementById('progress-bar-fill').style.width = percent + '%';

        // Badge warna
        const bdgSensek = document.getElementById('badge-sensek');
        const bdgRumtang = document.getElementById('badge-rumtang');
        bdgSensek.textContent = `${countSensek}/10`;
        bdgRumtang.textContent = `${countRumtang}/10`;
        bdgSensek.classList.toggle('done', countSensek >= 10);
        bdgRumtang.classList.toggle('done', countRumtang >= 10);

        // Gaya progress bar
        const bar = document.getElementById('progress-bar-fill');
        if (total >= 20) {
            bar.classList.add('complete');
        } else {
            bar.classList.remove('complete');
        }
    }

    // ====== FORM HANDLERS ======
    function setupForm(formId, type) {
        const form = document.getElementById(formId);
        const radioName = type === 'sensus_ekonomi' ? 'correct-sensek' : 'correct-rumtang';
        const optionRows = form.querySelectorAll('.option-row');
        const radioInputs = form.querySelectorAll(`input[name="${radioName}"]`);

        radioInputs.forEach(radio => {
            radio.addEventListener('change', (e) => {
                optionRows.forEach(row => row.classList.remove('is-correct'));
                if (e.target.checked) {
                    e.target.closest('.option-row').classList.add('is-correct');
                }
            });
        });

        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            const textareaId = type === 'sensus_ekonomi' ? 'question-text-sensek' : 'question-text-rumtang';
            const questionText = document.getElementById(textareaId).value.trim();
            const optionInputs = form.querySelectorAll('.option-input');
            const correctRadio = form.querySelector(`input[name="${radioName}"]:checked`);

            if (!questionText) return;
            if (!correctRadio) { alert('Pilih salah satu jawaban yang benar!'); return; }
            const options = Array.from(optionInputs).map(i => i.value.trim());
            if (options.some(o => o === '')) return;


            const newQuestion = {
                contributor: currentUser,
                question: questionText,
                options: options,
                correctAnswer: correctRadio.value,
                type: type
            };

            const submitBtn = form.querySelector('button[type="submit"]');
            const originalHTML = submitBtn.innerHTML;
            submitBtn.innerHTML = 'Menyimpan...';
            submitBtn.disabled = true;

            try {
                const response = await fetch('api.php', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(newQuestion)
                });
                const result = await response.json();

                if (result.status === 'success') {
                    newQuestion.id = result.id;
                    if (type === 'sensus_ekonomi') {
                        questionsSensek.unshift(newQuestion);
                        renderQuestions('sensus_ekonomi');
                    } else {
                        questionsRumtang.unshift(newQuestion);
                        renderQuestions('rumah_tangga');
                    }
                    form.reset();
                    optionRows.forEach(row => row.classList.remove('is-correct'));
                    document.getElementById(textareaId).focus();
                } else {
                    alert("Gagal menyimpan ke database: " + result.message);
                }
            } catch (error) {
                console.error("Error saving:", error);
                alert("Terjadi kesalahan sistem saat menyimpan.");
            } finally {
                submitBtn.innerHTML = originalHTML;
                submitBtn.disabled = false;
            }
        });
    }

    setupForm('question-form-sensek', 'sensus_ekonomi');
    setupForm('question-form-rumtang', 'rumah_tangga');

    // ====== RENDER QUESTIONS ======
    function renderQuestions(type) {
        const isSensek = type === 'sensus_ekonomi';
        const questions = isSensek ? questionsSensek : questionsRumtang;
        const listId = isSensek ? 'questions-list-sensek' : 'questions-list-rumtang';
        const countId = isSensek ? 'question-count-sensek' : 'question-count-rumtang';
        const exportBtnId = isSensek ? 'export-btn-sensek' : 'export-btn-rumtang';
        const badgeClass = isSensek ? 'sensek' : 'rumtang';

        const questionsList = document.getElementById(listId);
        const questionCount = document.getElementById(countId);
        const exportBtn = document.getElementById(exportBtnId);

        questionCount.textContent = questions.length;

        if (questions.length === 0) {
            questionsList.innerHTML = `
                <div class="empty-state">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="12" y1="18" x2="12" y2="12"></line><line x1="9" y1="15" x2="15" y2="15"></line></svg>
                    <p>Belum ada soal.<br>Mulai buat soal pertamamu!</p>
                </div>
            `;
            exportBtn.style.display = 'none';
        } else {
            questionsList.innerHTML = '';
            questions.forEach((q, index) => {
                const qElement = document.createElement('div');
                qElement.className = `question-item ${badgeClass}-item`;

                let optionsHTML = '';
                q.options.forEach((opt, optIndex) => {
                    const optionLetter = String.fromCharCode(97 + optIndex);
                    const isCorrect = q.correctAnswer === optionLetter;
                    optionsHTML += `<div class="q-option ${isCorrect ? 'correct' : ''}">${optionLetter.toUpperCase()}. ${opt}</div>`;
                });

                const contributorName = q.contributor || "Anonim";
                qElement.innerHTML = `
                    <div class="q-header">
                        <div style="flex-grow: 1; padding-right: 10px;">
                            <div class="q-meta">
                                <span class="q-badge ${badgeClass}-badge-mini">Soal #${questions.length - index}</span>
                                <span class="q-sender">Oleh: ${contributorName.split(' - ')[0]}</span>
                            </div>
                            <h3 class="q-text">${q.question}</h3>
                        </div>
                        <div class="q-actions">
                            <button class="q-edit" data-id="${q.id}" data-type="${type}" title="Edit Soal">
                                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                            </button>
                            <button class="q-delete" data-id="${q.id}" data-type="${type}" title="Hapus Soal">
                                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                            </button>
                        </div>
                    </div>
                    <div class="q-options">${optionsHTML}</div>
                `;
                questionsList.appendChild(qElement);
            });

            questionsList.querySelectorAll('.q-delete').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const id = parseInt(e.currentTarget.getAttribute('data-id'));
                    const qType = e.currentTarget.getAttribute('data-type');
                    deleteQuestion(id, qType, e.currentTarget);
                });
            });

            questionsList.querySelectorAll('.q-edit').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const id = parseInt(e.currentTarget.getAttribute('data-id'));
                    const qType = e.currentTarget.getAttribute('data-type');
                    const allQs = qType === 'sensus_ekonomi' ? questionsSensek : questionsRumtang;
                    const qData = allQs.find(q => q.id === id);
                    if (qData) openEditModal(qData);
                });
            });

            exportBtn.style.display = 'block';
        }

        updateProgress();
    }

    // ====== DELETE ======
    async function deleteQuestion(id, type, btnElement) {
        if (!confirm('Apakah Anda yakin ingin menghapus soal ini?')) return;
        btnElement.disabled = true;
        btnElement.style.opacity = '0.5';

        try {
            const response = await fetch(`api.php?id=${id}`, { method: 'DELETE' });
            const result = await response.json();

            if (result.status === 'success') {
                if (type === 'sensus_ekonomi') {
                    questionsSensek = questionsSensek.filter(q => q.id !== id);
                    renderQuestions('sensus_ekonomi');
                } else {
                    questionsRumtang = questionsRumtang.filter(q => q.id !== id);
                    renderQuestions('rumah_tangga');
                }
            } else {
                alert("Gagal menghapus dari database: " + result.message);
                btnElement.disabled = false;
                btnElement.style.opacity = '1';
            }
        } catch (error) {
            console.error("Error deleting:", error);
            alert("Terjadi kesalahan sistem.");
            btnElement.disabled = false;
            btnElement.style.opacity = '1';
        }
    }

    // ====== EDIT MODAL ======
    const editModal = document.getElementById('edit-modal');
    const editForm = document.getElementById('edit-form');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalCancelBtn = document.getElementById('modal-cancel-btn');
    const editRows = ['a','b','c','d'].map(l => document.getElementById(`edit-row-${l}`));

    // Radio highlight on edit form
    document.querySelectorAll('input[name="edit-correct"]').forEach(radio => {
        radio.addEventListener('change', (e) => {
            editRows.forEach(r => r.classList.remove('is-correct'));
            if (e.target.checked) {
                e.target.closest('.option-row').classList.add('is-correct');
            }
        });
    });

    function openEditModal(q) {
        document.getElementById('edit-question-id').value = q.id;
        document.getElementById('edit-question-type').value = q.type;
        document.getElementById('edit-question-text').value = q.question;
        ['a','b','c','d'].forEach((letter, i) => {
            document.getElementById(`edit-opt-${letter}`).value = q.options[i] || '';
        });
        // Set correct radio & highlight row
        editRows.forEach(r => r.classList.remove('is-correct'));
        const radios = document.querySelectorAll('input[name="edit-correct"]');
        radios.forEach(r => {
            r.checked = r.value === q.correctAnswer;
            if (r.checked) r.closest('.option-row').classList.add('is-correct');
        });
        editModal.classList.add('active');
        document.getElementById('edit-question-text').focus();
    }

    function closeEditModal() {
        editModal.classList.remove('active');
        editForm.reset();
        editRows.forEach(r => r.classList.remove('is-correct'));
    }

    modalCloseBtn.addEventListener('click', closeEditModal);
    modalCancelBtn.addEventListener('click', closeEditModal);
    editModal.addEventListener('click', (e) => { if (e.target === editModal) closeEditModal(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeEditModal(); });

    editForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const id = parseInt(document.getElementById('edit-question-id').value);
        const type = document.getElementById('edit-question-type').value;
        const questionText = document.getElementById('edit-question-text').value.trim();
        const options = ['a','b','c','d'].map(l => document.getElementById(`edit-opt-${l}`).value.trim());
        const correctRadio = document.querySelector('input[name="edit-correct"]:checked');

        if (!questionText || options.some(o => o === '') || !correctRadio) return;

        const saveBtn = document.getElementById('modal-save-btn');
        const originalHTML = saveBtn.innerHTML;
        saveBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg> Menyimpan...';
        saveBtn.disabled = true;

        try {
            const response = await fetch(`api.php?id=${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ question: questionText, options, correctAnswer: correctRadio.value, type })
            });
            const result = await response.json();

            if (result.status === 'success') {
                const updated = { question: questionText, options, correctAnswer: correctRadio.value };
                if (type === 'sensus_ekonomi') {
                    const idx = questionsSensek.findIndex(q => q.id === id);
                    if (idx > -1) questionsSensek[idx] = { ...questionsSensek[idx], ...updated };
                    renderQuestions('sensus_ekonomi');
                } else {
                    const idx = questionsRumtang.findIndex(q => q.id === id);
                    if (idx > -1) questionsRumtang[idx] = { ...questionsRumtang[idx], ...updated };
                    renderQuestions('rumah_tangga');
                }
                closeEditModal();
            } else {
                alert("Gagal menyimpan perubahan: " + result.message);
            }
        } catch (error) {
            console.error("Error editing:", error);
            alert("Terjadi kesalahan sistem saat menyimpan.");
        } finally {
            saveBtn.innerHTML = originalHTML;
            saveBtn.disabled = false;
        }
    });

    // ====== EXPORT ======
    document.getElementById('export-btn-sensek').addEventListener('click', () => exportJSON(questionsSensek, 'bank_soal_sensus_ekonomi'));
    document.getElementById('export-btn-rumtang').addEventListener('click', () => exportJSON(questionsRumtang, 'bank_soal_rumah_tangga'));

    function exportJSON(questions, filename) {
        const cleanQuestions = questions.map(q => ({
            contributor: q.contributor,
            question: q.question,
            options: q.options,
            correctAnswer: q.correctAnswer,
            type: q.type
        }));
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(cleanQuestions, null, 2));
        const a = document.createElement('a');
        a.setAttribute("href", dataStr);
        a.setAttribute("download", `${filename}.json`);
        document.body.appendChild(a);
        a.click();
        a.remove();
    }
});
