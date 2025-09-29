(() => {
    document.addEventListener('DOMContentLoaded', () => {

        const appState = {
            user: { name: 'Akbar', xp: 1250, level: 5, title: 'Stoik Pemula', plan: 'free', completedMissions: ['stoic-1', 'stoic-2'], achievements: [{id: 'journal-1', date: '28 Sep 2025'}, {id: 'level-5', date: '29 Sep 2025'}] },
            levelThresholds: [0, 100, 250, 500, 1000, 2000, 3500, 5000, 7500, 10000],
            chatHistory: [], dailyMissionId: null, moodCheckedInToday: false,
        };

        const motivationalQuotes = [
            { quote: "Perjalanan seribu mil dimulai dengan satu langkah.", author: "Lao Tzu" },
            { quote: "Jadilah perubahan yang ingin kamu lihat di dunia.", author: "Mahatma Gandhi" },
            { quote: "Satu-satunya sumber pengetahuan adalah pengalaman.", author: "Albert Einstein" },
            { quote: "Bukan gunung yang kita taklukkan, tapi diri kita sendiri.", author: "Sir Edmund Hillary" }
        ];
        
        const missions = {
            'stoic-1': { pathId: 'stoic', title: 'Video: Prinsip Dasar Stoikisme', type: 'video', videoId: 'R95_ik_p_sE', xp: 50 },
            'stoic-2': { pathId: 'stoic', title: 'Latihan: Napas Kotak', type: 'action', xp: 40, description: 'Tarik napas 4 detik, tahan 4 detik, hembuskan 4 detik, tahan 4 detik. Ulangi 5 kali.' },
            'stoic-3': { pathId: 'stoic', title: 'Latihan: Misi Fokus 5 Menit', type: 'timer', duration: 300, xp: 75 },
            'gratitude-1': { pathId: 'gratitude', title: 'Jurnal: Tiga Hal Baik', type: 'journal', xp: 25, description: 'Tuliskan tiga hal baik yang terjadi hari ini, sekecil apa pun itu.' },
            'gratitude-2': { pathId: 'gratitude', title: 'Aksi: Ucapkan Terima Kasih', type: 'action', xp: 30, description: 'Kirim pesan terima kasih yang tulus kepada seseorang yang telah membantumu baru-baru ini.' },
            'mindful-1': { pathId: 'mindfulness', title: 'Aktivitas: Jalan Kaki Sadar', type: 'action', xp: 40, description: 'Jalan kaki selama 10 menit. Rasakan setiap langkah, udara, dan pemandangan tanpa gangguan ponsel.' },
            'mindful-2': { pathId: 'mindfulness', title: 'Audio: Meditasi 5 Menit', type: 'audio', audioSrc: 'https://cdn.pixabay.com/download/audio/2022/03/15/audio_24212518e3.mp3', xp: 35 },
            'cbt-1': { pathId: 'cbt', title: 'Jurnal: Tantang Pikiran Negatif', type: 'journal', xp: 50, description: 'Tulis satu pikiran negatif yang muncul. Tanyakan pada dirimu: Apa buktinya? Apa cara lain untuk melihat situasi ini?' },
        };

        const paths = {
            'stoic': { title: 'Jalur Stoik Modern', description: 'Kendalikan emosi.', icon: 'anchor', color: 'rose', missionIds: ['stoic-1', 'stoic-2', 'stoic-3'] },
            'gratitude': { title: 'Jalur Rasa Syukur', description: 'Lihat hal-hal baik.', icon: 'gift', color: 'yellow', missionIds: ['gratitude-1', 'gratitude-2'] },
            'mindfulness': { title: 'Jalur Kesadaran Penuh', description: 'Hadir di setiap momen.', icon: 'brain-circuit', color: 'sky', missionIds: ['mindful-1', 'mindful-2'] },
            'cbt': { title: 'Jalur Pola Pikir Sehat', description: 'Ubah pola pikir negatif.', icon: 'refresh-cw', color: 'purple', missionIds: ['cbt-1'] },
        };
        
        const exploreContent = {
            'article-overthinking': { id: 'article-overthinking', category: 'artikel', title: '3 Langkah Menghentikan Overthinking', icon: 'book-open', color: 'sky', action: { type: 'view-article', id: 'overthinking-1' } },
            'article-impostor': { id: 'article-impostor', category: 'artikel', title: 'Mengenal Impostor Syndrome', icon: 'book-open', color: 'sky', action: { type: 'view-article', id: 'impostor-1' } },
            'video-calm': { id: 'video-calm', category: 'video', title: 'Pemandangan Hutan Tenang', icon: 'video', color: 'emerald', action: { type: 'start-mission', id: 'video-meditation-1' } },
            'audio-guided': { id: 'audio-guided', category: 'meditasi', title: 'Panduan Meditasi Pagi', icon: 'headphones', color: 'purple', action: { type: 'start-mission', id: 'audio-meditation-1' } },
        };
        
        const soundscapes = [
            { title: 'Hujan Ringan', icon: 'cloud-drizzle', audioSrc: 'https://cdn.pixabay.com/download/audio/2022/08/11/audio_41b124d3b6.mp3' },
            { title: 'Hutan & Burung', icon: 'feather', audioSrc: 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_15dfb782b4.mp3' },
            { title: 'Debur Ombak', icon: 'waves', audioSrc: 'https://cdn.pixabay.com/download/audio/2021/09/21/audio_41a30368c7.mp3' },
            { title: 'Api Unggun', icon: 'flame', audioSrc: 'https://cdn.pixabay.com/download/audio/2022/02/03/audio_eb7242130b.mp3' },
        ];

        missions['video-meditation-1'] = { title: 'Video: Pemandangan Hutan Tenang', type: 'video', videoId: 'vPS-4_k_i3E', xp: 20 };
        missions['audio-meditation-1'] = { title: 'Audio: Panduan Meditasi Pagi', type: 'audio', audioSrc: 'https://cdn.pixabay.com/download/audio/2022/03/15/audio_24212518e3.mp3', xp: 25 };

        const articles = {
            'overthinking-1': { title: '3 Langkah Praktis Menghentikan Overthinking', summary: 'Pikiran berlebih bisa melelahkan. Pelajari cara mengidentifikasi dan mengelolanya dengan cepat.', content: `<h1 class="text-3xl font-bold mb-4">3 Langkah Praktis Menghentikan Overthinking</h1><p class="text-slate-500 mb-6">Oleh: Tim SiapDiri | 5 menit baca</p><p class="text-lg leading-relaxed text-slate-700">Overthinking adalah kebiasaan menganalisis sesuatu secara berlebihan. Ini bukan hanya membuang waktu, tapi juga menguras energi mental dan bisa memicu kecemasan. Berikut 3 langkah yang bisa Anda coba saat terjebak dalam pusaran overthinking:</p><h2 class="text-2xl font-bold mt-8 mb-4">1. Sadari Bahwa Anda Sedang Melakukannya</h2><p class="text-lg leading-relaxed text-slate-700">Langkah pertama adalah kesadaran. Ketika Anda mulai merasa cemas, mengulang-ulang kejadian di kepala, atau khawatir tentang masa depan, berhenti sejenak. Katakan pada diri sendiri, "Oke, aku sedang overthinking sekarang." Memberi label pada perilaku ini membantu Anda mengambil jarak dan melihatnya secara objektif.</p><h2 class="text-2xl font-bold mt-8 mb-4">2. Alihkan Fokus ke Panca Indra</h2><p class="text-lg leading-relaxed text-slate-700">Overthinking menjebak kita di dalam pikiran. Cara paling ampuh untuk keluar adalah dengan kembali ke tubuh dan lingkungan sekitar. Coba teknik 5-4-3-2-1: Sebutkan 5 hal yang bisa Anda lihat, 4 hal yang bisa Anda sentuh, 3 hal yang bisa Anda dengar, 2 hal yang bisa Anda cium, dan 1 hal yang bisa Anda rasakan (rasa kopi di mulut, dll). Ini memaksa otak Anda untuk fokus pada saat ini.</p><h2 class="text-2xl font-bold mt-8 mb-4">3. Tetapkan "Waktu Khawatir"</h2><p class="text-lg leading-relaxed text-slate-700">Melawan pikiran seringkali justru membuatnya semakin kuat. Alih-alih melarang diri Anda untuk khawatir, berikan waktu khusus untuk itu. Misalnya, "Aku akan memikirkan masalah ini nanti sore jam 5 selama 15 menit." Saat pikiran itu muncul di luar jadwal, Anda bisa berkata, "Bukan sekarang, nanti ada waktunya." Ini memberi Anda kendali kembali.</p>` },
            'impostor-1': { title: 'Mengenal dan Mengatasi Impostor Syndrome', summary: 'Merasa tidak pantas sukses? Mungkin Anda mengalami sindrom ini.', content: `<h1 class="text-3xl font-bold mb-4">Mengenal dan Mengatasi Impostor Syndrome</h1><p class="text-slate-500 mb-6">Oleh: Tim SiapDiri | 6 menit baca</p><p class="text-lg leading-relaxed text-slate-700">Impostor syndrome (sindrom penipu) adalah pola pikir di mana seseorang meragukan pencapaian mereka dan memiliki ketakutan terus-menerus akan terungkap sebagai seorang "penipu". Meskipun ada bukti eksternal atas kompetensi mereka, orang dengan sindrom ini tetap yakin bahwa mereka tidak pantas mendapatkan kesuksesan. Ini bukan diagnosis resmi, tetapi fenomena psikologis yang umum, terutama di kalangan orang-orang berprestasi.</p><h2 class="text-2xl font-bold mt-8 mb-4">Ciri-ciri Umum:</h2><ul class="list-disc list-inside space-y-2 text-lg text-slate-700"><li>Keraguan diri yang ekstrem</li><li>Mengaitkan kesuksesan dengan faktor eksternal (keberuntungan, waktu yang tepat)</li><li>Takut tidak akan bisa memenuhi ekspektasi</li><li>Menetapkan standar yang sangat tinggi untuk diri sendiri</li></ul>` },
        };

        const psychologists = [
            { name: 'Dr. Anisa, M.Psi.', spec: 'Kecemasan & Stres', img: 'https://placehold.co/100x100/e0f2fe/0c4a6e?text=AP', price: 75000 },
            { name: 'Budi Santoso, M.Psi.', spec: 'Hubungan & Keluarga', img: 'https://placehold.co/100x100/dcfce7/14532d?text=BS', price: 85000 },
            { name: 'Citra Lestari, M.Psi.', spec: 'Trauma & Depresi', img: 'https://placehold.co/100x100/f3e8ff/581c87?text=CL', price: 125000 },
        ];
        const peerListeners = [
            { name: 'Rian', major: 'Mahasiswa Psikologi UGM', img: 'https://placehold.co/100x100/fefce8/854d0e?text=R' },
            { name: 'Sari', major: 'Mahasiswi Psikologi UI', img: 'https://placehold.co/100x100/ffe4e6/9f1239?text=S' },
            { name: 'Joko', major: 'Mahasiswa Psikologi UNPAD', img: 'https://placehold.co/100x100/e0e7ff/3730a3?text=J' },
        ];
        const volunteerOpportunities = [
            { title: 'Mengajar Anak Jalanan', org: 'Yayasan Cerdas Ceria', date: 'Setiap Sabtu', xp: 100 },
            { title: 'Bagi Makanan di Panti Jompo', org: 'Komunitas Berbagi Kasih', date: '25 Oktober 2025', xp: 80 },
        ];
        const achievements = {
            'journal-1': { title: 'Jurnalis Pertama', icon: '✍️', description: 'Kamu telah menulis entri jurnal pertamamu!' },
            'level-5': { title: 'Level 5 Tercapai', icon: '🚀', description: 'Kerja kerasmu terbayar, kamu telah mencapai Level 5.' },
            'premium-user': { title: 'Anggota Premium', icon: '⭐', description: 'Terima kasih telah mendukung SiapDiri dengan menjadi anggota Premium.' },
            'volunteer-1': { title: 'Pahlawan Komunitas', icon: '💖', description: 'Kamu telah mendaftar untuk kegiatan volunteer pertama.' },
        };
        const chatbotLogic = {
            greetings: ["Hai {name}! Aku TemanAI. Apa yang kamu rasakan hari ini?", "Halo {name}, senang bertemu denganmu. Ada yang ingin kamu ceritakan?"],
            keywords: {
                "cemas": { responses: ["Terdengar berat sekali. Tidak apa-apa merasa cemas.", "Boleh ceritakan lebih lanjut apa yang membuatmu cemas?"], suggestions: [{ text: "Coba Latihan Pernapasan", link: "#game-breathing" }, { text: "Baca artikel tentang cemas", action: "suggest-article", topic: "overthinking-1"}] },
                "stres": { responses: ["Stres memang sangat melelahkan, ya.", "Coba tarik napas dalam-dalam sejenak. Kalau sudah siap, ceritakan apa yang menjadi sumber stresmu."], suggestions: [{ text: "Mainkan Game Pernapasan", link: "#games" }, {text: "Aku stres karena tugas"}] },
                "sedih": { responses: ["Aku turut prihatin mendengarnya. Perasaan sedih itu valid dan boleh dirasakan.", "Ingatlah bahwa semua perasaan akan berlalu. Apa yang membuatmu merasa sedih?"], suggestions: [{text: "Aku merasa sendirian"}, {text: "Hiburlah aku"}] },
                "senang": { responses: ["Wah, aku ikut senang mendengarnya!", "Ceritakan dong apa yang membuatmu senang hari ini?"], suggestions: [] },
            },
            default: ["Terima kasih sudah berbagi, {name}. Mengakui perasaanmu adalah langkah yang kuat.", "Aku mengerti. Terus ceritakan apa saja yang ada di pikiranmu."]
        };
        
        const mainContent = document.getElementById('main-content');
        const modalContainer = document.getElementById('modal-container');
        const modalBody = document.getElementById('modal-body');
        const articleModalContainer = document.getElementById('article-modal-container');
        const articleModalBody = document.getElementById('article-modal-body');
        let timerInterval, gameInterval, currentSound;

        const showToast = (message, icon = 'zap') => {
            const toastContainer = document.getElementById('toast-container');
            if (!toastContainer) return;
            const toast = document.createElement('div');
            toast.className = 'toast bg-white p-4 rounded-xl shadow-lg flex items-center border';
            toast.innerHTML = `<div class="bg-emerald-100 text-emerald-600 p-2 rounded-full mr-3"><i data-lucide="${icon}"></i></div><span class="font-semibold">${message}</span>`;
            toastContainer.appendChild(toast);
            lucide.createIcons();
            setTimeout(() => {
                toast.style.animation = 'toast-out-right 0.5s forwards';
                setTimeout(() => toast.remove(), 500);
            }, 4000);
        };

        const updateXP = (amount) => {
            appState.user.xp += amount;
            showToast(`+${amount} XP!`);
            checkLevelUp();
            updateUserUI();
        };

        const checkLevelUp = () => {
            const currentLevel = appState.user.level;
            const nextLevelXP = appState.levelThresholds[currentLevel];
            if (nextLevelXP && appState.user.xp >= nextLevelXP) {
                appState.user.level++;
                showToast(`Naik ke Level ${appState.user.level}!`, 'award');
                unlockAchievement(`level-${appState.user.level}`, true);
            }
        };

        const unlockAchievement = (achieveId, fromLevelUp = false) => {
            if (achievements[achieveId] && !appState.user.achievements.some(a => a.id === achieveId)) {
                appState.user.achievements.push({id: achieveId, date: new Date().toLocaleDateString('id-ID', { day:'numeric', month:'short', year:'numeric'})});
                if (!fromLevelUp) showToast(`Pencapaian Terbuka: ${achievements[achieveId].title}`, 'shield-check');
            }
        };
        
        const updateUserUI = () => {
            const { name, xp, plan } = appState.user;
            document.querySelectorAll('#user-name-header, #user-name-dashboard, #user-name-profile').forEach(el => { if (el) el.textContent = name; });
            document.querySelectorAll('#user-xp-header').forEach(el => { if (el) el.textContent = `XP: ${xp.toLocaleString()}`; });
            const planBadge = document.getElementById('user-plan-badge');
            if(planBadge) {
                planBadge.textContent = plan === 'premium' ? 'PREMIUM' : 'GRATIS';
                planBadge.className = `text-xs font-bold px-2 py-0.5 rounded-full ${plan === 'premium' ? 'bg-yellow-200 text-yellow-800' : 'bg-slate-200 text-slate-800'}`;
            }
        };

        const renderTemplate = (templateId, callback) => {
            const template = document.getElementById(`template-${templateId}`);
            mainContent.innerHTML = '';
            if (template) {
                mainContent.appendChild(template.content.cloneNode(true));
                if (callback) callback();
                lucide.createIcons();
            } else {
                mainContent.innerHTML = `<p class="text-center">Error: Template "${templateId}" tidak ditemukan.</p>`;
            }
        };

        const router = () => {
            const hash = window.location.hash || '#dashboard';
            closeModal();
            closeArticleModal();
            clearInterval(gameInterval);
            if(currentSound) currentSound.pause();

            const route = hash.substring(1).split('/')[0];
            
            const renderFunc = {
                'dashboard': renderDashboard, 'konsultasi': renderKonsultasi, 'paths': renderPaths, 'volunteer': renderVolunteer, 'explore': renderExplore,
                'games': () => renderTemplate('games'), 'game-breathing': renderBreathingGame, 'game-catch': renderCatchGame,
                'chatbot': renderChatbot, 'profile': renderProfile, 'pricing': renderPricing, 'about': () => renderTemplate('about'), 'contact': renderContact,
            }[route] || renderDashboard;
            
            if (route === 'paths' && hash.includes('/')) {
                renderPathDetail(hash.split('/')[1]);
            } else {
                renderFunc();
            }
            updateActiveNavLink(hash);
            window.scrollTo(0, 0);
        };

        const updateActiveNavLink = (hash) => {
            const currentRoute = hash.split('/')[0];
            document.querySelectorAll('.nav-link').forEach(link => {
                const linkRoute = link.getAttribute('href').split('/')[0];
                link.classList.toggle('active', linkRoute === currentRoute);
            });
        };

        const openModal = (content) => {
            modalBody.innerHTML = content;
            modalContainer.classList.remove('hidden');
            lucide.createIcons();
        };

        const closeModal = () => {
            clearInterval(timerInterval);
            modalContainer.classList.add('hidden');
        };

        const openArticleModal = (content) => {
            articleModalBody.innerHTML = content;
            articleModalContainer.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        };
        
        const closeArticleModal = () => {
            articleModalContainer.classList.add('hidden');
            document.body.style.overflow = '';
        };

        // RENDER FUNCTIONS
        const renderDashboard = () => renderTemplate('dashboard', () => {
            updateUserUI();
            const quoteEl = document.getElementById('quote-container');
            const randomQuote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];
            quoteEl.querySelector('p').textContent = `"${randomQuote.quote}"`;
            quoteEl.querySelector('span').textContent = `— ${randomQuote.author}`;
            const uncompletedMissions = Object.keys(missions).filter(id => !appState.user.completedMissions.includes(id) && paths[missions[id].pathId]);
            appState.dailyMissionId = uncompletedMissions.length > 0 ? uncompletedMissions[Math.floor(Math.random() * uncompletedMissions.length)] : null;
            const mission = missions[appState.dailyMissionId];
            document.getElementById('daily-mission-title').textContent = mission ? mission.title : "Semua misi telah selesai!";
            const missionBtn = document.getElementById('daily-mission-btn');
            if(mission) {
                missionBtn.dataset.missionId = appState.dailyMissionId;
                missionBtn.disabled = false;
            } else {
                missionBtn.disabled = true;
            }
            if (appState.moodCheckedInToday) {
                document.getElementById('mood-tracker').innerHTML = `<p class="text-center font-semibold text-emerald-600 h-16 flex items-center justify-center">Terima kasih sudah berbagi perasaanmu hari ini!</p>`;
            }
        });

        const renderKonsultasi = () => renderTemplate('konsultasi', () => {
            const peerList = document.getElementById('peer-listener-list');
            const peerCta = document.getElementById('peer-listener-cta');
            const isPremium = appState.user.plan === 'premium';
            
            peerList.innerHTML = peerListeners.map(p => `
                <div class="bg-white p-6 rounded-2xl shadow-md border text-center ${!isPremium ? 'locked-feature' : 'card-hover'}">
                    <img src="${p.img}" class="w-24 h-24 rounded-full mx-auto border-4 border-emerald-200">
                    <h4 class="font-bold text-lg mt-4">${p.name}</h4>
                    <p class="text-sm text-slate-500">${p.major}</p>
                    <button data-action="book-peer" data-name="${p.name}" class="w-full mt-4 text-sm ${isPremium ? 'bg-emerald-500 hover:bg-emerald-600' : 'bg-slate-300'} text-white font-semibold py-2 px-4 rounded-lg z-10 relative">${isPremium ? 'Pilih & Jadwalkan' : 'Khusus Premium'}</button>
                </div>`).join('');
            
            if (!isPremium) {
                peerCta.classList.remove('hidden');
                peerCta.innerHTML = `<div class="mt-8 bg-sky-50 p-8 rounded-2xl text-center border-2 border-sky-200">
                    <h4 class="text-xl font-bold text-sky-800">Buka Fitur Teman Cerita</h4>
                    <p class="text-slate-600 mt-2 mb-4">Dapatkan akses ke sesi cerita dengan mahasiswa psikologi terlatih dengan upgrade ke Premium.</p>
                    <a href="#pricing" class="nav-router btn-primary font-bold py-2 px-6 rounded-lg inline-block">Upgrade Sekarang</a>
                </div>`;
            }

            const psychList = document.getElementById('psychologist-list');
            psychList.innerHTML = psychologists.map(p => `
                 <div class="bg-white p-6 rounded-2xl shadow-md border text-center card-hover">
                    <img src="${p.img}" class="w-24 h-24 rounded-full mx-auto border-4 border-sky-200">
                    <h4 class="font-bold text-lg mt-4">${p.name}</h4>
                    <p class="text-sm text-slate-500">${p.spec}</p>
                    <p class="font-semibold text-sky-600 mt-2">Rp ${p.price.toLocaleString('id-ID')} / sesi</p>
                    <button data-action="book-psychologist" data-name="${p.name}" data-price="${p.price}" class="w-full mt-4 text-sm bg-sky-500 hover:bg-sky-600 text-white font-semibold py-2 px-4 rounded-lg">Pilih & Jadwalkan</button>
                </div>`).join('');
        });
        
        const renderVolunteer = () => renderTemplate('volunteer', () => {
            const list = document.getElementById('volunteer-list');
            list.innerHTML = volunteerOpportunities.map((v, index) => `
                <div class="bg-white p-6 rounded-2xl shadow-md border flex flex-col md:flex-row items-center justify-between gap-4">
                    <div><h3 class="font-bold text-xl">${v.title}</h3><p class="text-slate-500">Oleh: ${v.org} | Jadwal: ${v.date}</p></div>
                    <button data-action="register-volunteer" data-index="${index}" class="btn-primary font-bold py-2 px-6 rounded-lg w-full md:w-auto">Daftar (+${v.xp} XP)</button>
                </div>`).join('');
        });

        const renderBreathingGame = () => renderTemplate('game-breathing', () => {
            const startBtn = document.getElementById('start-breathing-btn');
            const endBtn = document.getElementById('end-breathing-btn');
            const circle = document.getElementById('breathing-circle');
            const text = document.getElementById('breathing-text');
            let sessionTimeout;
            startBtn.addEventListener('click', () => {
                startBtn.classList.add('hidden'); endBtn.classList.remove('hidden'); circle.classList.add('animate-breathe');
                const updateText = () => {
                    setTimeout(() => { text.textContent = "Tarik napas..."; }, 0);
                    setTimeout(() => { text.textContent = "Tahan..."; }, 4000);
                    setTimeout(() => { text.textContent = "Hembuskan..."; }, 8000);
                };
                updateText();
                sessionTimeout = setInterval(updateText, 10000);
            });
            endBtn.addEventListener('click', () => {
                clearInterval(sessionTimeout); circle.classList.remove('animate-breathe'); text.textContent = "Selesai!";
                updateXP(parseInt(endBtn.dataset.xp)); endBtn.textContent = "XP Telah Diklaim"; endBtn.disabled = true;
            });
        });

        const renderCatchGame = () => renderTemplate('game-catch', () => {
            const startBtn = document.getElementById('catch-start-btn');
            const scoreEl = document.getElementById('catch-score');
            const timerEl = document.getElementById('catch-timer');
            const gameArea = document.getElementById('catch-game-area');
            let score = 0, timeLeft = 30, gameActive = false;
            
            const createEmoji = () => {
                if (!gameActive) return;
                const isPositive = Math.random() > 0.3;
                const emoji = document.createElement('div');
                emoji.className = 'game-emoji';
                emoji.textContent = isPositive ? '😊' : '😠';
                emoji.style.left = `${Math.random() * 90}%`;
                emoji.style.top = `-10%`;
                emoji.style.animation = `fall ${2 + Math.random() * 3}s linear`;
                emoji.onclick = () => {
                    if (isPositive) score += 10;
                    else score -= 5;
                    scoreEl.textContent = score;
                    emoji.remove();
                };
                gameArea.appendChild(emoji);
                setTimeout(() => emoji.remove(), 5000);
            };

            startBtn.addEventListener('click', () => {
                score = 0; timeLeft = 30; gameActive = true;
                scoreEl.textContent = score; timerEl.textContent = timeLeft;
                startBtn.classList.add('hidden');
                gameArea.innerHTML = '';
                
                gameInterval = setInterval(createEmoji, 600);
                timerInterval = setInterval(() => {
                    timeLeft--;
                    timerEl.textContent = timeLeft;
                    if (timeLeft <= 0) {
                        clearInterval(timerInterval);
                        clearInterval(gameInterval);
                        gameActive = false;
                        openModal(`<div class="text-center"><h3 class="text-2xl font-bold">Permainan Selesai!</h3><p class="text-slate-600 mt-2">Skor akhirmu adalah <strong>${score}</strong>.</p><p class="mt-4">Kamu mendapatkan <strong>${Math.max(0, Math.floor(score / 10))} XP</strong>!</p></div>`);
                        updateXP(Math.max(0, Math.floor(score / 10)));
                        startBtn.classList.remove('hidden');
                        startBtn.textContent = "Main Lagi";
                    }
                }, 1000);
            });
        });
        
        const renderChatbot = () => renderTemplate('chatbot', () => {
            const chatLog = document.getElementById('chat-log');
            const chatInput = document.getElementById('chat-input');
            const sendBtn = document.getElementById('chat-send-btn');
            const suggestionsEl = document.getElementById('chat-suggestions');

            const addBubble = (message, sender) => {
                const bubble = document.createElement('div');
                if (sender === 'typing') {
                    bubble.className = "chat-bubble chat-bubble-ai p-3 typing-indicator";
                    bubble.innerHTML = "<span></span><span></span><span></span>";
                } else {
                    bubble.className = `chat-bubble p-3 ${sender === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'}`;
                    bubble.textContent = message.replace('{name}', appState.user.name);
                }
                chatLog.appendChild(bubble);
                chatLog.scrollTop = chatLog.scrollHeight;
                return bubble;
            };

            const handleSend = () => {
                const text = chatInput.value.trim(); if (!text) return;
                addBubble(text, 'user'); chatInput.value = '';
                getAIResponse(text);
            };

            const getAIResponse = (userInput) => {
                let responseFound = false; userInput = userInput.toLowerCase();
                renderSuggestions([]);
                const typing = addBubble('', 'typing');
                setTimeout(() => {
                    chatLog.removeChild(typing);
                    for (const keyword in chatbotLogic.keywords) {
                        if (userInput.includes(keyword)) {
                            const logic = chatbotLogic.keywords[keyword];
                            logic.responses.forEach((res, i) => setTimeout(() => addBubble(res, 'ai'), i * 1200));
                            setTimeout(() => renderSuggestions(logic.suggestions), logic.responses.length * 1200);
                            responseFound = true; break;
                        }
                    }
                    if (!responseFound) addBubble(chatbotLogic.default[Math.floor(Math.random() * chatbotLogic.default.length)], 'ai');
                }, 1500);
            };

            const renderSuggestions = (suggestions) => {
                suggestionsEl.innerHTML = ''; if (!suggestions) return;
                suggestions.forEach(sug => {
                    const button = document.createElement('button');
                    button.className = "bg-slate-200 text-slate-700 text-sm px-3 py-1 rounded-full hover:bg-slate-300";
                    button.textContent = sug.text;
                    button.onclick = (e) => {
                        e.preventDefault();
                        if (sug.link) { window.location.hash = sug.link; }
                        else if (sug.action === 'suggest-article') {
                            addBubble(sug.text, 'user');
                            getAIResponse(sug.text);
                        }
                        else { addBubble(sug.text, 'user'); getAIResponse(sug.text); }
                    };
                    suggestionsEl.appendChild(button);
                });
            };
            sendBtn.addEventListener('click', handleSend);
            chatInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') handleSend(); });
            addBubble(chatbotLogic.greetings[Math.floor(Math.random() * chatbotLogic.greetings.length)], 'ai');
        });

        const renderPaths = () => renderTemplate('paths', () => {
            const list = document.getElementById('paths-list');
            if (!list) return;
            list.innerHTML = Object.entries(paths).map(([id, path]) => `<a href="#paths/${id}" class="nav-router card-hover bg-white p-6 rounded-2xl shadow-lg border block"><div class="bg-${path.color}-100 text-${path.color}-600 p-3 rounded-xl inline-block mb-4"><i data-lucide="${path.icon}"></i></div><h3 class="text-xl font-bold mb-2">${path.title}</h3><p class="text-slate-600">${path.description}</p></a>`).join('');
        });

        const renderPathDetail = (pathId) => renderTemplate('path-detail', () => {
            const path = paths[pathId];
            if (!path) { window.location.hash = '#paths'; return; }
            document.getElementById('path-detail-title').textContent = path.title;
            document.getElementById('path-detail-description').textContent = path.description;
            const container = document.getElementById('path-detail-missions');
            if (!container) return;
            container.innerHTML = path.missionIds.map(id => {
                const mission = missions[id];
                const isCompleted = appState.user.completedMissions.includes(id);
                return `<div class="bg-white p-4 rounded-xl border flex items-center justify-between"><div class="flex items-center"><div class="p-2 rounded-full ${isCompleted ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-500'}"><i data-lucide="${isCompleted ? 'check' : 'circle'}"></i></div><h4 class="font-semibold ml-4 ${isCompleted ? 'text-slate-500 line-through' : ''}">${mission.title}</h4></div> ${!isCompleted ? `<button class="text-sm btn-primary font-semibold py-1 px-4 rounded-full" data-action="start-mission" data-mission-id="${id}">Mulai</button>` : ''}</div>`;
            }).join('');
        });

        const renderExplore = () => renderTemplate('explore', () => {
            const articlesList = document.getElementById('explore-articles-list');
            const meditationList = document.getElementById('explore-meditation-list');
            const soundscapeList = document.getElementById('soundscape-list');
            const featuredSection = document.getElementById('featured-section');
            const searchInput = document.getElementById('search-input');
            const filterButtons = document.getElementById('filter-buttons');
            const gridTitle = document.querySelector('#explore-grid').previousElementSibling;

            // Render Soundscapes
            soundscapeList.innerHTML = soundscapes.map((sound, index) => `
                <div data-action="play-sound" data-index="${index}" class="sound-card aspect-video bg-emerald-800 rounded-lg flex flex-col justify-between p-4 text-white card-hover">
                    <div class="sound-card-overlay"></div>
                    <i data-lucide="${sound.icon}" class="relative z-10"></i>
                    <h4 class="font-bold relative z-10">${sound.title}</h4>
                </div>
            `).join('');

            const allContent = Object.values(exploreContent);
            const featuredItem = allContent[Math.floor(Math.random() * allContent.length)];
            featuredSection.innerHTML = `
                <div data-action="${featuredItem.action.type}" data-article-id="${featuredItem.action.id}" data-mission-id="${featuredItem.action.id}" class="bg-white rounded-2xl shadow-lg border flex flex-col md:flex-row items-center gap-8 p-8 card-hover cursor-pointer">
                    <div class="bg-${featuredItem.color}-100 text-${featuredItem.color}-600 p-6 rounded-2xl"><i data-lucide="${featuredItem.icon}" class="w-16 h-16"></i></div>
                    <div>
                        <p class="font-semibold text-${featuredItem.color}-600">Konten Unggulan</p>
                        <h3 class="text-2xl font-bold my-1">${featuredItem.title}</h3>
                        <p class="text-slate-600">${articles[featuredItem.action.id]?.summary || missions[featuredItem.action.id]?.title}</p>
                    </div>
                </div>`;

            const renderGrid = (filter = 'semua', searchTerm = '') => {
                const grid = document.getElementById('explore-grid');
                let filteredContent = Object.values(exploreContent);

                if (filter !== 'semua') {
                    filteredContent = filteredContent.filter(item => item.category === filter);
                }
                if (searchTerm) {
                    filteredContent = filteredContent.filter(item => item.title.toLowerCase().includes(searchTerm));
                }

                gridTitle.innerHTML = `<span class="gradient-text">${filter.charAt(0).toUpperCase() + filter.slice(1)}</span>`;

                if (filteredContent.length === 0) {
                    grid.innerHTML = `<p class="md:col-span-2 lg:col-span-3 text-center text-slate-500">Tidak ada konten yang cocok.</p>`;
                    return;
                }

                grid.innerHTML = filteredContent.map(item => `
                    <div class="card-hover bg-white p-6 rounded-2xl shadow-lg border block cursor-pointer" data-action="${item.action.type}" data-article-id="${item.action.id}" data-mission-id="${item.action.id}">
                        <div class="bg-${item.color}-100 text-${item.color}-600 p-3 rounded-xl inline-block mb-4"><i data-lucide="${item.icon}"></i></div>
                        <h3 class="text-xl font-bold my-2">${item.title}</h3>
                        <p class="text-xs font-semibold text-${item.color}-700 bg-${item.color}-100 px-2 py-1 rounded-full inline-block">${item.category}</p>
                    </div>`).join('');
                lucide.createIcons();
            };

            const categories = ['semua', 'artikel', 'meditasi', 'video'];
            filterButtons.innerHTML = categories.map(cat => `<button data-filter="${cat}" class="filter-btn px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap ${cat === 'semua' ? 'active' : 'bg-white'}">${cat.charAt(0).toUpperCase() + cat.slice(1)}</button>`).join('');
            
            filterButtons.addEventListener('click', e => {
                const target = e.target.closest('.filter-btn');
                if (target) {
                    filterButtons.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active', 'bg-sky-500', 'text-white'));
                    target.classList.add('active', 'bg-sky-500', 'text-white');
                    renderGrid(target.dataset.filter, searchInput.value.toLowerCase());
                }
            });

            searchInput.addEventListener('input', () => {
                const activeFilter = filterButtons.querySelector('.active').dataset.filter;
                renderGrid(activeFilter, searchInput.value.toLowerCase());
            });

            renderGrid();
        });

        const renderProfile = () => renderTemplate('profile', () => {
            updateUserUI();
            const { xp, level } = appState.user;
            const xpForCurrentLevel = appState.levelThresholds[level] || 0;
            const xpForNextLevel = appState.levelThresholds[level + 1];
            const xpProgress = xp - xpForCurrentLevel;
            const xpNeeded = xpForNextLevel - xpForCurrentLevel;
            const progressPercentage = xpNeeded > 0 ? (xpProgress / xpNeeded) * 100 : 100;
            document.getElementById('user-level-profile').textContent = level;
            document.getElementById('user-title-profile').textContent = appState.user.title;
            document.getElementById('user-xp-bar-profile').style.width = `${progressPercentage}%`;
            document.getElementById('user-xp-progress-profile').textContent = `${xp.toLocaleString()} / ${xpForNextLevel ? xpForNextLevel.toLocaleString() : 'Max'} XP`;
            const list = document.getElementById('achievements-list');
            list.innerHTML = Object.entries(achievements).map(([id, ach]) => {
                const isUnlocked = appState.user.achievements.some(a => a.id === id);
                return `<div class="bg-white p-4 rounded-xl border ${!isUnlocked ? 'opacity-40' : 'cursor-pointer card-hover'}" ${isUnlocked ? `data-action="view-achievement" data-achievement-id="${id}"` : ''}>
                    <div class="text-4xl">${ach.icon}</div>
                    <p class="font-semibold text-sm mt-2">${ach.title}</p>
                </div>`
            }).join('');
        });

        const renderPricing = () => renderTemplate('pricing', () => {
            const { plan } = appState.user;
            document.getElementById('plan-free').classList.toggle('border-sky-400', plan === 'free');
            document.getElementById('plan-premium').classList.toggle('border-sky-400', plan === 'premium');
            document.querySelector('#plan-free button').textContent = plan === 'free' ? 'Paket Pilihanmu' : 'Pilih Gratis';
            document.querySelector('#plan-premium button').textContent = plan === 'premium' ? 'Paket Pilihanmu' : 'Upgrade ke Premium';
        });

        const renderPaymentFlow = () => {
            const step2 = `<h3 class="text-2xl font-bold mb-4">Detail Pembayaran</h3><form id="payment-form" class="space-y-4"><input placeholder="Nomor Kartu (Simulasi)" class="w-full p-3 border rounded-lg" required><button type="submit" class="w-full btn-primary font-bold py-3 rounded-lg">Bayar Rp 39.999</button></form>`;
            const step3 = `<div class="text-center"><div class="text-6xl mb-4">🎉</div><h3 class="text-2xl font-bold mb-2">Pembayaran Berhasil!</h3><p class="text-slate-600">Selamat datang di SiapDiri Premium!</p></div>`;
            openModal(step2);
            document.getElementById('payment-form').addEventListener('submit', e => {
                e.preventDefault();
                appState.user.plan = 'premium';
                unlockAchievement('premium-user');
                updateXP(100);
                openModal(step3);
                setTimeout(() => { closeModal(); router(); }, 2500);
            });
        };
        
        const renderMissionModal = (missionId) => {
            const mission = missions[missionId];
            if (!mission) return showToast('Misi tidak ditemukan.', 'alert-circle');
            let content = `<h3 class="text-2xl font-bold mb-4">${mission.title}</h3>`;
            if (mission.type === 'video') {
                content += `<div class="aspect-video mb-6"><iframe class="w-full h-full rounded-lg" src="https://www.youtube.com/embed/${mission.videoId}?autoplay=1&modestbranding=1" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>`;
            } else if (mission.type === 'audio') {
                 content += `<p class="text-slate-600 mb-4">Tutup matamu, rileks, dan dengarkan audio ini.</p><audio controls autoplay class="w-full"><source src="${mission.audioSrc}" type="audio/mpeg">Browser Anda tidak mendukung audio.</audio>`;
            } else if (mission.type === 'timer') {
                const minutes = Math.floor(mission.duration / 60).toString().padStart(2, '0');
                const seconds = (mission.duration % 60).toString().padStart(2, '0');
                content += `<div class="text-center"><div id="timer-display" class="text-6xl font-bold my-4">${minutes}:${seconds}</div><div class="flex justify-center space-x-4"><button id="timer-start" class="bg-green-500 text-white px-6 py-2 rounded-lg">Mulai</button><button id="timer-pause" class="bg-yellow-500 text-white px-6 py-2 rounded-lg">Jeda</button></div><p id="timer-complete-msg" class="mt-4 font-bold text-green-600 hidden">Selamat, misi selesai!</p></div>`;
            } else if (mission.type === 'journal') {
                 content += `<p class="text-slate-600 mb-4">${mission.description}</p><textarea id="mission-journal-input" rows="5" class="w-full p-3 border rounded-lg" placeholder="Tuliskan refleksimu di sini..."></textarea>`;
            } else {
                content += `<p class="text-slate-600 mb-6">${mission.description}</p>`;
            }
            const isCompleted = appState.user.completedMissions.includes(missionId);
            content += `<button class="w-full mt-6 btn-primary font-bold py-3 px-4 rounded-lg ${isCompleted ? 'bg-slate-300 cursor-not-allowed' : ''}" data-action="complete-mission" data-mission-id="${missionId}" ${isCompleted ? 'disabled' : ''}>${isCompleted ? 'Misi Telah Selesai' : `Tandai Selesai & Klaim ${mission.xp} XP`}</button>`;
            openModal(content);
            if (mission.type === 'timer') {
                 let time = mission.duration;
                 const display = document.getElementById('timer-display');
                 const startBtn = document.getElementById('timer-start');
                 const updateDisplay = () => { display.textContent = `${Math.floor(time/60).toString().padStart(2,'0')}:${(time%60).toString().padStart(2,'0')}`; };
                 startBtn.onclick = () => {
                     clearInterval(timerInterval);
                     timerInterval = setInterval(() => {
                         time--; updateDisplay();
                         if (time <= 0) {
                             clearInterval(timerInterval);
                             document.getElementById('timer-complete-msg')?.classList.remove('hidden');
                             startBtn.style.display = 'none';
                         }
                     }, 1000);
                 };
                 document.getElementById('timer-pause').onclick = () => clearInterval(timerInterval);
            }
        };
        
        const renderContact = () => renderTemplate('contact', () => {
            document.getElementById('contact-form').addEventListener('submit', e => {
                e.preventDefault();
                showToast('Pesan berhasil terkirim!', 'send');
                e.target.reset();
            });
        });

        document.addEventListener('click', (e) => {
            const navLink = e.target.closest('.nav-router');
            if (navLink) { e.preventDefault(); window.location.hash = navLink.getAttribute('href'); }
            if (e.target.closest('.modal-close-btn') || e.target.classList.contains('modal-container')) { closeModal(); closeArticleModal(); }
            
            const actionTarget = e.target.closest('[data-action]');
            if (!actionTarget) return;
            const { action, missionId, articleId, plan, mood, name, index, price, achievementId } = actionTarget.dataset;
            switch(action) {
                case 'start-mission': renderMissionModal(missionId); break;
                case 'complete-mission': 
                    const mission = missions[missionId];
                    if (mission.type === 'journal') {
                        const input = document.getElementById('mission-journal-input');
                        if (!input || input.value.trim() === '') return showToast('Jurnal refleksi tidak boleh kosong.', 'alert-circle');
                    }
                    if (!appState.user.completedMissions.includes(missionId)) {
                        appState.user.completedMissions.push(missionId);
                        updateXP(mission.xp);
                        if (mission.type === 'journal') unlockAchievement('journal-1');
                    }
                    closeModal(); router();
                    break;
                case 'view-article': openArticleModal(articles[articleId].content); break;
                case 'select-plan': if (plan === 'premium' && appState.user.plan !== 'premium') renderPaymentFlow(); break;
                case 'mood-checkin':
                    if (appState.moodCheckedInToday) return;
                    appState.moodCheckedInToday = true;
                    updateXP(10);
                    document.getElementById('mood-response').textContent = 'Terima kasih telah berbagi!';
                    document.querySelectorAll('.emoji-btn').forEach(btn => btn.classList.add('opacity-40', 'pointer-events-none'));
                    actionTarget.classList.remove('opacity-40'); actionTarget.classList.add('selected');
                    break;
                case 'book-psychologist':
                    openModal(`<h3 class="text-2xl font-bold mb-4">Konfirmasi Sesi</h3><p class="text-slate-600 mb-6">Anda akan menjadwalkan sesi dengan <strong>${name}</strong> seharga <strong>Rp ${parseInt(price).toLocaleString('id-ID')}</strong>. Tim kami akan segera menghubungimu via email untuk detail pembayaran dan jadwal.</p><button class="modal-close-btn w-full btn-primary font-bold py-3 rounded-lg">Saya Mengerti</button>`);
                    break;
                case 'book-peer':
                    if (appState.user.plan !== 'premium') { window.location.hash = '#pricing'; }
                    else { openModal(`<h3 class="text-2xl font-bold mb-4">Jadwal Sesi</h3><p class="text-slate-600">Sesi dengan Teman Cerita <strong>${name}</strong> telah dijadwalkan. Tim kami akan menghubungimu lebih lanjut.</p>`); }
                    break;
                case 'register-volunteer':
                    const v = volunteerOpportunities[index];
                    openModal(`<h3 class="text-2xl font-bold mb-4">Konfirmasi Pendaftaran</h3><p class="text-slate-600">Anda akan mendaftar untuk: <strong>${v.title}</strong>. Terima kasih atas niat baikmu!</p>`);
                    updateXP(v.xp);
                    unlockAchievement('volunteer-1');
                    actionTarget.textContent = 'Terdaftar'; actionTarget.disabled = true;
                    break;
                case 'edit-profile':
                    openModal(`<h3 class="text-2xl font-bold mb-4">Edit Profil</h3><form id="edit-profile-form"><label for="new-name">Nama</label><input type="text" id="new-name" value="${appState.user.name}" class="w-full p-2 border rounded mt-1 mb-4"><button type="submit" class="btn-primary w-full py-2 rounded">Simpan</button></form>`);
                    document.getElementById('edit-profile-form').addEventListener('submit', (ev) => {
                        ev.preventDefault();
                        const newName = document.getElementById('new-name').value.trim();
                        if (newName) {
                            appState.user.name = newName;
                            updateUserUI(); closeModal();
                            showToast('Profil berhasil diperbarui!', 'check-circle');
                        }
                    });
                    break;
                case 'view-achievement':
                    const achData = appState.user.achievements.find(a => a.id === achievementId);
                    const achInfo = achievements[achievementId];
                    if (achData && achInfo) {
                        openModal(`<div class="text-center"><div class="text-7xl">${achInfo.icon}</div><h3 class="text-2xl font-bold mt-4">${achInfo.title}</h3><p class="text-slate-600 mt-2">${achInfo.description}</p><p class="text-xs text-slate-400 mt-4">Didapatkan pada ${achData.date}</p></div>`);
                    }
                    break;
                case 'play-sound':
                    const sound = soundscapes[index];
                    const allCards = document.querySelectorAll('.sound-card');
                    if (currentSound && !currentSound.paused && currentSound.src === sound.audioSrc) {
                        currentSound.pause();
                        actionTarget.classList.remove('playing');
                    } else {
                        if (currentSound) currentSound.pause();
                        allCards.forEach(c => c.classList.remove('playing'));
                        currentSound = new Audio(sound.audioSrc);
                        currentSound.loop = true;
                        currentSound.play();
                        actionTarget.classList.add('playing');
                    }
                    break;
            }
        });

        window.addEventListener('hashchange', router);
        router();
        updateUserUI();
    });
})();