const CONTACT_EMAIL = 'khalidfr87@gmail.com';

const translations = {
    id: {
        'nav.skip': 'Langsung ke konten',
        'nav.about': 'Tentang',
        'nav.skills': 'Keahlian',
        'nav.experience': 'Pengalaman',
        'nav.projects': 'Proyek',
        'nav.education': 'Pendidikan',
        'nav.blog': 'Blog',
        'hero.hello': 'Halo, saya',
        'hero.role': 'Fullstack Developer dan lulusan Software Engineering Binus University',
        'hero.lead': 'Saya membangun layanan backend, RESTful API, dan dashboard internal, dari desain database hingga deployment.',
        'hero.cv': 'Unduh CV',
        'hero.contact': 'Hubungi saya',
        'hero.now': 'Saat ini',
        'hero.based': 'Berbasis di Indonesia',
        'cmdk.input': 'Ketik perintah',
        'cmdk.email': 'Salin alamat email',
        'cmdk.theme': 'Ganti tema',
        'cmdk.lang': 'Ganti bahasa',
        'cmdk.empty': 'Tidak ada perintah yang cocok.',
        'cmdk.copied': 'Email disalin ke clipboard.',
        'about.eyebrow': 'Kenali lebih jauh',
        'about.title': 'Tentang saya',
        'about.p1': 'Saya bergabung dengan PT JAPFA Comfeed Indonesia Tbk sebagai Web Developer Intern pada 2025 dan berlanjut sebagai freelance fullstack developer sambil menyelesaikan studi Software Engineering di Binus University.',
        'about.p2': 'Pekerjaan saya mencakup sistem keuangan, edukasi, peternakan, dan manajemen pengunjung, mulai dari desain database dan API hingga pengujian dan CI/CD.',
        'about.years': 'Tahun di JAPFA',
        'about.projects': 'Proyek profesional',
        'about.gpa': 'IPK',
        'skills.eyebrow': 'Yang saya kuasai',
        'skills.title': 'Keahlian',
        'skills.languages': 'Bahasa pemrograman',
        'skills.frameworks': 'Framework dan platform',
        'skills.databases': 'Database',
        'skills.tools': 'Tools',
        'exp.eyebrow': 'Karier dan kepemimpinan',
        'exp.title': 'Pengalaman',
        'exp.sub': 'Pengalaman profesional dan organisasi mahasiswa saya.',
        'exp.work': 'Pengalaman profesional',
        'exp.orgs': 'Organisasi dan kepemimpinan',
        'exp0.tag': 'Freelance',
        'exp0.date': 'Feb 2026 - Sekarang',
        'exp.duties': 'Tugas',
        'exp.projects': 'Proyek',
        'exp0.r1': 'Mengoptimalkan performa backend dengan Redis dan melakukan debugging di seluruh aplikasi.',
        'exp0.r2': 'Membuat unit test dengan Vitest dan melakukan functional testing dengan Katalon untuk menjaga stabilitas rilis.',
        'exp0.r3': 'Mengimplementasikan CI/CD dengan Jenkins dan Docker untuk otomatisasi build dan deployment.',
        'exp0.r4': 'Menerapkan AI-Driven Development Lifecycle (AI-DLC) dalam pengembangan sehari-hari.',
        'exp5.tag': 'Magang',
        'exp5.date': 'Feb 2025 - Feb 2026',
        'exp5.r1': 'Menulis query SQL dan blok PL/SQL kompleks untuk mengambil, menyaring, dan mengolah data transaksi dari Oracle Database.',
        'exp5.r2': 'Merancang ERD dan skema database PostgreSQL, serta mengoptimalkan performa database untuk pengguna yang terus bertambah.',
        'exp5.r3': 'Membangun RESTful API dan layanan backend modular dengan Python (Flask) dan Node.js.',
        'exp5.r4': 'Menguji dan men-debug API dengan Postman untuk mengurangi bug yang lolos ke production.',
        'exp1.desc': 'Membimbing dan mendampingi mahasiswa baru selama satu pekan orientasi kampus.',
        'exp2.desc': 'Membantu mahasiswa baru memahami sistem akademik dan menjadi partner mereka selama satu tahun.',
        'exp3.desc': 'Memimpin UKM Binus Badminton regional Bekasi dan mengoordinasi seluruh kegiatan regional. Menjadi penanggung jawab Binus Badminton Cup 2024 (turnamen tingkat nasional), ketua acara ulang tahun UKM 2024 dan kompetisi internal anggota, serta mengorganisir studi banding dengan Universitas Esa Unggul Bekasi.',
        'exp4.desc': 'Meraih juara 3 lomba UI/UX internasional yang diselenggarakan Binus, dengan peran merancang UI/UX dan membangun sistem.',
        'exp.view': 'Lihat sertifikat',
        'proj.eyebrow': 'Karya terbaru saya',
        'proj.title': 'Proyek',
        'proj.pro': 'Profesional',
        'proj.case': 'Lihat studi kasus',
        'proj.preview': 'Pratinjau',
        'drawer.prev': 'Proyek sebelumnya',
        'drawer.next': 'Proyek berikutnya',
        'drawer.of': 'dari',
        'proj.nda': 'Internal · NDA',
        'proj.contrib': 'Yang saya kerjakan',
        'proj.outcome': 'Hasil',
        'arch.arch': 'Arsitektur',
        'arch.pipeline': 'Alur rilis',
        'arch.data': 'Alur data',
        'role.fullstack': 'Fullstack',
        'role.backend': 'Backend',
        'role.data': 'Database dan APEX',
        'wp2.c1': 'Membangun dan memelihara aplikasi web dengan Nuxt.js di sisi front end dan NestJS di sisi back end.',
        'wp2.c2': 'Menyiapkan pipeline CI/CD dengan Jenkins dan Docker yang mem-build dan men-deploy setiap rilis.',
        'wp2.c3': 'Menerapkan AI-Driven Development Lifecycle (AI-DLC) dari perencanaan hingga pengujian.',
        'wp2.out': 'Rilis berjalan lewat pipeline build dan deploy otomatis, bukan langkah manual.',
        'wp1.c1': 'Membangun layanan backend modular dengan Node.js dan PostgreSQL.',
        'wp1.c2': 'Menggunakan Redis untuk mempercepat backend dan membantu membangun sinkronisasi data mode offline.',
        'wp1.c3': 'Menguji aplikasi dengan unit test Vitest, functional test Katalon, dan pengecekan API dengan Postman.',
        'wp1.out': 'Rilis lebih stabil, dengan lebih sedikit bug yang lolos ke production.',
        'wp3.c1': 'Membangun dashboard monitoring dengan Oracle APEX.',
        'wp3.c2': 'Menulis query SQL dan blok PL/SQL kompleks untuk mengambil, menyaring, dan mengolah data transaksi.',
        'wp3.c3': 'Mengotomatiskan laporan rekonsiliasi yang dipakai tim finance.',
        'wp3.out': 'Pekerjaan rekonsiliasi manual tim finance berkurang.',
        'wp4.c1': 'Merancang ERD dan skema database PostgreSQL.',
        'wp4.c2': 'Membangun RESTful API dengan Python (Flask) yang mendukung sinkronisasi offline untuk perangkat yang baru kembali online.',
        'wp4.c3': 'Mengoptimalkan performa database untuk pengguna yang terus bertambah.',
        'wp4.out': 'Data tetap konsisten di semua perangkat, bahkan setelah sempat offline.',
        'filter.all': 'Semua',
        'filter.work': 'Profesional',
        'filter.web': 'Web',
        'filter.design': 'UI/UX',
        'filter.network': 'Jaringan',
        'wp1.date': 'Feb 2025 - Sekarang',
        'wp1.desc': 'Aplikasi manajemen peternakan dengan mode offline yang menyinkronkan data saat perangkat kembali online.',
        'wp2.date': 'Feb 2026 - Sekarang',
        'wp2.desc': 'Sistem manajemen pengunjung untuk mencatat dan mengelola tamu.',
        'wp3.desc': 'Dashboard keuangan internal yang memantau transaksi BCA Host-to-Host dan menghasilkan laporan rekonsiliasi otomatis untuk tim finance.',
        'wp4.desc': 'Platform edukasi CSR JAPFA untuk anak-anak yang menjaga data tetap konsisten saat perangkat kembali online.',
        'p1.desc': 'Platform belajar online untuk siswa SD hingga SMA dan persiapan UTBK, dengan video pelajaran, latihan soal, dan pelacak progres.',
        'p2.desc': 'Website yang memudahkan berbagi sumber daya dan bantuan, mendorong kolaborasi dan saling mendukung di masyarakat.',
        'p3.desc': 'Platform untuk memantau dan mengelola sumber daya air demi penggunaan yang berkelanjutan.',
        'p4.desc': 'Video langkah demi langkah, termasuk memasang Linux sebagai guest OS.',
        'p5.desc': 'Use case diagram dan activity diagram yang memetakan fitur dan alur aplikasi.',
        'proj.view': 'Lihat proyek',
        'edu.eyebrow': 'Latar belakang',
        'edu.title': 'Pendidikan dan prestasi',
        'edu.heading': 'Pendidikan',
        'edu.ach': 'Prestasi',
        'edu1.desc': 'Sarjana Ilmu Komputer (S.Kom), Software Engineering',
        'edu1.gpa': 'IPK 3,48 / 4,00',
        'edu2.desc': 'Teknik Komputer dan Jaringan',
        'ach2.tag': 'Penghargaan',
        'ach2.desc': 'Meraih Mahasiswa Berprestasi atas kontribusi untuk Binus University.',
        'blog.eyebrow': 'Tulisan',
        'blog.title': 'Blog',
        'blog.sub': 'Catatan seputar jaringan dan administrasi server.',
        'b1.desc': 'Nmap singkatan dari Network Mapper, tool open source untuk network discovery dan audit keamanan.',
        'b2.desc': 'Sistem monitoring jaringan berfungsi untuk memantau aktivitas pada perangkat jaringan.',
        'b3.desc': 'Pembahasan kali ini adalah cara menginstal Proxmox di VMware dan membangun VPS.',
        'b4.desc': 'Hosting adalah jasa penyewaan server internet untuk keperluan website dan email.',
        'blog.read': 'Baca selengkapnya',
        'footer.rights': 'Hak cipta dilindungi.',
        'footer.top': 'Kembali ke atas',
        'dialog.close': 'Tutup'
    }
};

const root = document.documentElement;

function readStore(key) {
    try {
        return localStorage.getItem(key);
    } catch (e) {
        return null;
    }
}

function writeStore(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch (e) {}
}

const themeToggle = document.getElementById('theme-toggle');
const themeMeta = document.querySelector('meta[name="theme-color"]');

function applyTheme(theme) {
    root.dataset.theme = theme;
    if (themeMeta) {
        themeMeta.setAttribute('content', theme === 'dark' ? '#0b0f14' : '#f7f8fa');
    }
}

applyTheme(root.dataset.theme === 'light' ? 'light' : 'dark');

themeToggle.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    writeStore('theme', next);
});

const cmdkInput = document.getElementById('cmdk-input');
const i18nNodes = document.querySelectorAll('[data-i18n]');
const langToggle = document.getElementById('lang-toggle');
let currentLang = 'en';

i18nNodes.forEach((node) => {
    node.dataset.en = node.textContent;
});

const i18nLabelNodes = document.querySelectorAll('[data-i18n-label]');
i18nLabelNodes.forEach((node) => {
    node.dataset.enLabel = node.getAttribute('aria-label') || '';
});

function applyLang(lang) {
    currentLang = lang;
    root.lang = lang;
    i18nNodes.forEach((node) => {
        const translated = lang === 'id' ? translations.id[node.dataset.i18n] : null;
        node.textContent = translated || node.dataset.en;
    });
    i18nLabelNodes.forEach((node) => {
        const translated = lang === 'id' ? translations.id[node.dataset.i18nLabel] : null;
        node.setAttribute('aria-label', translated || node.dataset.enLabel);
    });
    cmdkInput.placeholder = lang === 'id' ? 'Ketik perintah atau bagian...' : 'Type a command or section...';
    langToggle.textContent = lang === 'id' ? 'EN' : 'ID';
    langToggle.setAttribute('aria-label', lang === 'id' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia');
}

const savedLang = readStore('lang');
const browserLang = (navigator.language || '').toLowerCase().startsWith('id') ? 'id' : 'en';
applyLang(savedLang === 'en' || savedLang === 'id' ? savedLang : browserLang);

langToggle.addEventListener('click', () => {
    const next = currentLang === 'en' ? 'id' : 'en';
    applyLang(next);
    writeStore('lang', next);
});

const menuBtn = document.getElementById('menu-btn');
const navLinks = document.getElementById('nav-links');

function setMenu(open) {
    navLinks.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
}

menuBtn.addEventListener('click', () => {
    setMenu(!navLinks.classList.contains('open'));
});

navLinks.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
        setMenu(false);
    }
});

document.addEventListener('click', (event) => {
    if (!navLinks.contains(event.target) && !menuBtn.contains(event.target)) {
        setMenu(false);
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        setMenu(false);
    }
});

const sections = document.querySelectorAll('main section[id]');
const links = document.querySelectorAll('.nav-links a');
const revealNodes = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) {
                return;
            }
            links.forEach((link) => {
                link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id);
            });
        });
    }, { rootMargin: '-45% 0px -50% 0px' });

    sections.forEach((section) => spy.observe(section));

    const reveal = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealNodes.forEach((node) => reveal.observe(node));
} else {
    revealNodes.forEach((node) => node.classList.add('in'));
}

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const chips = document.querySelectorAll('.chip');
const projects = document.querySelectorAll('#project-grid .project');

function balanceShots() {
    const shots = document.querySelectorAll('#project-grid .pcard-shot');
    const visible = [...shots].filter((card) => !card.hidden);
    shots.forEach((card) => card.classList.remove('pcard-wide'));
    if (visible.length % 3 === 2) {
        visible.slice(-2).forEach((card) => card.classList.add('pcard-wide'));
    }
}

balanceShots();

chips.forEach((chip) => {
    chip.addEventListener('click', () => {
        const filter = chip.dataset.filter;
        chips.forEach((other) => {
            const active = other === chip;
            other.classList.toggle('is-active', active);
            other.setAttribute('aria-pressed', String(active));
        });
        projects.forEach((card) => {
            const hide = filter !== 'all' && card.dataset.category !== filter;
            const wasHidden = card.hidden;
            card.hidden = hide;
            if (!hide && wasHidden && !reduceMotion.matches && card.animate) {
                card.animate(
                    [{ opacity: 0, transform: 'translateY(14px) scale(0.98)' }, { opacity: 1, transform: 'none' }],
                    { duration: 380, easing: 'cubic-bezier(.2,.7,.2,1)' }
                );
            }
        });
        balanceShots();
    });
});

projects.forEach((card) => {
    card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', (event.clientX - rect.left) + 'px');
        card.style.setProperty('--my', (event.clientY - rect.top) + 'px');
    });
});

const drawer = document.getElementById('proj-drawer');
const drawerBody = document.getElementById('drawer-body');
const drawerCount = document.getElementById('drawer-count');
const drawerPrev = document.getElementById('drawer-prev');
const drawerNext = document.getElementById('drawer-next');
let drawerCard = null;

function visibleProjects() {
    return [...projects].filter((card) => !card.hidden);
}

function cloneInto(target, source, selector) {
    const node = source.querySelector(selector);
    if (!node) {
        return null;
    }
    const copy = node.cloneNode(true);
    target.append(copy);
    return copy;
}

function renderDrawer(card, direction) {
    drawerCard = card;
    drawerBody.replaceChildren();
    const isShot = card.classList.contains('pcard-shot');

    if (isShot) {
        const img = card.querySelector('.pcard-thumb img');
        const media = document.createElement('div');
        media.className = 'drawer-media' + (card.querySelector('.is-mockup') ? '' : ' is-shot');
        const big = img.cloneNode();
        big.loading = 'eager';
        media.append(big);
        drawerBody.append(media);
        const chip = cloneInto(drawerBody, card, '.pcard-chip');
        if (chip) {
            chip.className = 'pcard-role drawer-chip';
        }
    } else {
        const hero = document.createElement('div');
        hero.className = 'drawer-hero';
        cloneInto(hero, card, '.pcard-icon');
        cloneInto(hero, card, '.pcard-num');
        drawerBody.append(hero);
        cloneInto(drawerBody, card, '.pcard-tags');
    }

    const title = cloneInto(drawerBody, card, 'h3');
    if (title) {
        title.id = 'drawer-title';
    }
    cloneInto(drawerBody, card, '.pcard-meta');
    cloneInto(drawerBody, card, '.pcard-desc');

    const detail = card.querySelector('.pcard-detail');
    if (detail) {
        [...detail.children].forEach((child) => drawerBody.append(child.cloneNode(true)));
    }

    const link = card.querySelector('a.link-btn');
    if (link) {
        const cta = link.cloneNode(true);
        cta.className = 'btn btn-primary drawer-cta';
        cta.textContent = link.textContent + ' \u2197';
        drawerBody.append(cta);
    }

    drawerBody.querySelectorAll('[id]:not(#drawer-title)').forEach((node) => node.removeAttribute('id'));

    const list = visibleProjects();
    const index = list.indexOf(card) + 1;
    drawerCount.textContent = String(index).padStart(2, '0') + ' / ' + String(list.length).padStart(2, '0');
    drawerPrev.disabled = list.length < 2;
    drawerNext.disabled = list.length < 2;

    drawerBody.scrollTop = 0;
    drawerBody.classList.remove('swap-next', 'swap-prev');
    if (direction && !reduceMotion.matches) {
        void drawerBody.offsetWidth;
        drawerBody.classList.add(direction === 1 ? 'swap-next' : 'swap-prev');
    }
    if (history.replaceState) {
        history.replaceState(null, '', '#' + card.id);
    }
}

function openDrawer(card) {
    if (typeof drawer.showModal !== 'function') {
        card.scrollIntoView({ behavior: 'smooth' });
        return;
    }
    renderDrawer(card);
    if (!drawer.open) {
        drawer.showModal();
    }
    document.getElementById('drawer-close').focus();
}

function stepDrawer(step) {
    const list = visibleProjects();
    if (!drawerCard || list.length < 2) {
        return;
    }
    const index = (list.indexOf(drawerCard) + step + list.length) % list.length;
    renderDrawer(list[index], step);
}

projects.forEach((card) => {
    card.addEventListener('click', (event) => {
        if (event.target.closest('a')) {
            return;
        }
        openDrawer(card);
    });
});

drawerPrev.addEventListener('click', () => stepDrawer(-1));
drawerNext.addEventListener('click', () => stepDrawer(1));
document.getElementById('drawer-close').addEventListener('click', () => drawer.close());

drawer.addEventListener('click', (event) => {
    if (event.target === drawer) {
        drawer.close();
    }
});

drawer.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') {
        stepDrawer(1);
    } else if (event.key === 'ArrowLeft') {
        stepDrawer(-1);
    }
});

let swipeX = null;
drawerBody.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse') {
        swipeX = event.clientX;
    }
});
drawerBody.addEventListener('pointerup', (event) => {
    if (swipeX === null) {
        return;
    }
    const dx = event.clientX - swipeX;
    swipeX = null;
    if (Math.abs(dx) > 70) {
        stepDrawer(dx < 0 ? 1 : -1);
    }
});

drawer.addEventListener('close', () => {
    if (drawerCard) {
        drawerCard.querySelector('.pcard-open').focus({ preventScroll: true });
    }
    drawerCard = null;
    if (history.replaceState && location.hash.startsWith('#proj-')) {
        history.replaceState(null, '', location.pathname + location.search);
    }
});

langToggle.addEventListener('click', () => {
    if (drawer.open && drawerCard) {
        renderDrawer(drawerCard);
    }
});

document.querySelectorAll('a[href^="#proj-"]').forEach((link) => {
    link.addEventListener('click', (event) => {
        const card = document.querySelector(link.getAttribute('href'));
        if (card && card.classList.contains('project')) {
            event.preventDefault();
            openDrawer(card);
        }
    });
});

function openFromHash() {
    if (!location.hash.startsWith('#proj-')) {
        return;
    }
    const card = document.getElementById(location.hash.slice(1));
    if (card && card.classList.contains('project') && card !== drawerCard) {
        openDrawer(card);
    }
}

openFromHash();
window.addEventListener('hashchange', openFromHash);

const dialog = document.getElementById('cert-dialog');
const certImg = document.getElementById('cert-img');
const certCaption = document.getElementById('cert-caption');

document.querySelectorAll('[data-cert]').forEach((button) => {
    button.addEventListener('click', () => {
        if (typeof dialog.showModal !== 'function') {
            window.open(button.dataset.cert, '_blank', 'noopener');
            return;
        }
        certImg.src = button.dataset.cert;
        certImg.alt = button.dataset.title;
        certCaption.textContent = button.dataset.title;
        dialog.showModal();
    });
});

dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
        dialog.close();
    }
});

document.querySelectorAll('.t-proj').forEach((link) => {
    link.addEventListener('click', () => {
        const target = document.querySelector(link.getAttribute('href'));
        const showAll = document.querySelector('.chip[data-filter="all"]');
        if (target && target.hidden && showAll) {
            showAll.click();
        }
    });
});

const toTop = document.getElementById('to-top');
let toTopTicking = false;

function updateToTop() {
    toTop.classList.toggle('show', window.scrollY > window.innerHeight * 0.6);
    toTopTicking = false;
}

window.addEventListener('scroll', () => {
    if (!toTopTicking) {
        toTopTicking = true;
        requestAnimationFrame(updateToTop);
    }
}, { passive: true });
updateToTop();

toTop.addEventListener('click', (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    if (history.replaceState && location.hash) {
        history.replaceState(null, '', location.pathname + location.search);
    }
});

document.getElementById('year').textContent = new Date().getFullYear();

const timeline = document.querySelector('.timeline');

if (timeline) {
    let ticking = false;
    const updateProgress = () => {
        const rect = timeline.getBoundingClientRect();
        const anchor = window.innerHeight * 0.6;
        const progress = Math.min(Math.max((anchor - rect.top) / rect.height, 0), 1);
        timeline.style.setProperty('--progress', progress.toFixed(3));
        ticking = false;
    };
    window.addEventListener('scroll', () => {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(updateProgress);
        }
    }, { passive: true });
    updateProgress();
}

const cmdk = document.getElementById('cmdk');
const cmdkItems = [...document.querySelectorAll('#cmdk-list [role="option"]')];
const cmdkEmpty = document.getElementById('cmdk-empty');
const cmdkStatus = document.getElementById('cmdk-status');
const cmdkCopied = { en: 'Email copied to clipboard.', id: translations.id['cmdk.copied'] };
let cmdkActive = 0;

function visibleCommands() {
    return cmdkItems.filter((item) => !item.hidden);
}

function setActiveCommand(next) {
    const list = visibleCommands();
    cmdkItems.forEach((item) => item.setAttribute('aria-selected', 'false'));
    if (!list.length) {
        cmdkInput.removeAttribute('aria-activedescendant');
        return;
    }
    cmdkActive = (next + list.length) % list.length;
    const item = list[cmdkActive];
    item.setAttribute('aria-selected', 'true');
    cmdkInput.setAttribute('aria-activedescendant', item.id);
    item.scrollIntoView({ block: 'nearest' });
}

function filterCommands() {
    const query = cmdkInput.value.trim().toLowerCase();
    cmdkItems.forEach((item) => {
        const haystack = (item.textContent + ' ' + item.dataset.keys).toLowerCase();
        item.hidden = query !== '' && !haystack.includes(query);
    });
    cmdkEmpty.hidden = visibleCommands().length > 0;
    setActiveCommand(0);
}

function openCmdk() {
    if (typeof cmdk.showModal !== 'function' || cmdk.open) {
        return;
    }
    cmdkInput.value = '';
    cmdkStatus.textContent = '';
    filterCommands();
    cmdk.showModal();
    cmdkInput.focus();
}

function runCommand(item) {
    if (!item) {
        return;
    }
    if (item.dataset.go) {
        cmdk.close();
        document.querySelector(item.dataset.go).scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth' });
        return;
    }
    if (item.dataset.url) {
        cmdk.close();
        window.open(item.dataset.url, '_blank', 'noopener');
        return;
    }
    const action = item.dataset.act;
    if (action === 'email') {
        const done = () => {
            cmdkStatus.textContent = cmdkCopied[currentLang];
        };
        if (navigator.clipboard) {
            navigator.clipboard.writeText(CONTACT_EMAIL).then(done, () => {
                window.location.href = 'mailto:' + CONTACT_EMAIL;
            });
        } else {
            window.location.href = 'mailto:' + CONTACT_EMAIL;
        }
        return;
    }
    cmdk.close();
    if (action === 'cv') {
        document.querySelector('.cta .btn-primary').click();
    } else if (action === 'theme') {
        themeToggle.click();
    } else if (action === 'lang') {
        langToggle.click();
    }
}

cmdkInput.addEventListener('input', filterCommands);

cmdkInput.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        setActiveCommand(cmdkActive + (event.key === 'ArrowDown' ? 1 : -1));
    } else if (event.key === 'Enter') {
        event.preventDefault();
        runCommand(visibleCommands()[cmdkActive]);
    }
});

cmdkItems.forEach((item) => {
    item.addEventListener('click', () => runCommand(item));
    item.addEventListener('pointermove', () => {
        const index = visibleCommands().indexOf(item);
        if (index !== cmdkActive) {
            setActiveCommand(index);
        }
    });
});

cmdk.addEventListener('click', (event) => {
    if (event.target === cmdk) {
        cmdk.close();
    }
});

document.addEventListener('keydown', (event) => {
    const typing = event.target.closest('input, textarea, [contenteditable="true"]');
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (cmdk.open) {
            cmdk.close();
        } else {
            openCmdk();
        }
    } else if (event.key === '/' && !typing && !cmdk.open) {
        event.preventDefault();
        openCmdk();
    }
});
