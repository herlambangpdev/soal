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
];

document.addEventListener('DOMContentLoaded', () => {
    // UI Elements
    const loginSection = document.getElementById('login-section');
    const mainSection = document.getElementById('main-section');
    const loginForm = document.getElementById('login-form');
    const userSelect = document.getElementById('user-select');
    const currentUserName = document.getElementById('current-user-name');
    const logoutBtn = document.getElementById('logout-btn');
    const logoutWarning = document.getElementById('logout-warning');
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
    const usersArray = RAW_USERS.split('\n').map(u => u.trim()).filter(u => u);
    usersArray.forEach(user => {
        const option = document.createElement('option');
        option.value = user;
        option.textContent = user;
        userSelect.appendChild(option);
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

    logoutBtn.addEventListener('click', () => {
        const totalSensek = questionsSensek.length;
        const totalRumtang = questionsRumtang.length;
        if (totalSensek < 10 || totalRumtang < 10) {
            logoutWarning.style.display = 'block';
            logoutWarning.classList.add('shake');
            setTimeout(() => logoutWarning.classList.remove('shake'), 600);
            return;
        }
        currentUser = null;
        localStorage.removeItem('lsp_quiz_user');
        stopBlinkText();
        checkAuth();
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
            logoutWarning.style.display = 'none';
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
