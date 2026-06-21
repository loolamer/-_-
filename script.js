// Service Data
const serviceData = {
    plastering: {
        title: 'أعمال المحارة',
        images: [
            { src: 'https://i.pinimg.com/736x/dc/0d/0d/dc0d0d7ae46edaa199d0cd7639aa874d.jpg', title: 'محارة يدوية احترافية', desc: 'تنفيذ محارة يدوية بدقة عالية' },
            { src: 'https://i.pinimg.com/1200x/6e/1b/8a/6e1b8ad0e69f83e239c75f90c872c3e1.jpg', title: 'محارة آلية', desc: 'استخدام أحدث المعدات الآلية' },
            { src: 'https://i.pinimg.com/1200x/55/c7/1d/55c71dbbf342ed49a039694e3b0b9490.jpg', title: 'تشطيب نهائي', desc: 'سطح أملس جاهز للدهان' },
            { src: 'https://i.pinimg.com/1200x/79/1c/7d/791c7d744f40f9642fb3ae22d292200a.jpg', title: 'محارة خارجية', desc: 'تشطيب داخلي مميز  ' },
            { src: 'https://i.pinimg.com/1200x/bb/8e/0e/bb8e0e6a66cfccad63a71bfad9959825.jpg', title: 'زوايا وأركان', desc: 'دقة في الزوايا والأركان' },
            { src: 'https://i.pinimg.com/1200x/ca/10/b3/ca10b3e5a2928ba6481b59cc2419ea14.jpg', title: 'محارة جبسية', desc: 'محارة جبس بورد احترافية' },
            { src: 'https://i.pinimg.com/1200x/cd/18/63/cd18638b2b63484f3bdf894cdbf8252a.jpg', title: 'عزل حراري', desc: 'عزل حراري ومائي' },
            { src: 'https://i.pinimg.com/736x/0e/23/07/0e230724f3515d7615990e1aedc15a3d.jpg', title: 'تشطيب فاخر', desc: 'أعلى معايير الجودة' }
        ]
    },
    electricity: {
        title: 'أعمال الكهرباء',
        images: [
            { src: 'https://i.pinimg.com/736x/86/f9/0c/86f90cd329b45c48ac47f3ed90d57453.jpg', title: 'تمديدات كهربائية', desc: 'شبكات كهرباء متكاملة' },
            { src: 'https://i.pinimg.com/736x/c7/80/7b/c7807b634c2982e898ab4ac802c051bd.jpg', title: 'لوحات توزيع', desc: 'لوحات كهرباء معتمدة' },
            { src: 'https://i.pinimg.com/736x/ef/5c/20/ef5c201ad83f38f0149d45b1b54b671f.jpg', title: 'إضاءة مخفية', desc: 'تصاميم إضاءة عصرية' },
            { src: 'https://i.pinimg.com/736x/37/9b/aa/379baa54992b01f80666a25596d986c2.jpg', title: 'إنارة LED', desc: 'إضاءة موفرة للطاقة' },
            { src: 'https://i.pinimg.com/1200x/ef/07/b5/ef07b5effc723c2841479ebc2037d69b.jpg', title: 'أنظمة ذكية', desc: 'منازل ذكية متكاملة' },
            { src: 'https://i.pinimg.com/1200x/39/a8/fc/39a8fc0686fa26a245902c6a3b0f0eb3.jpg', title: 'كهرباء تجاري', desc: 'حلول للمكاتب والمحلات' },
            { src: 'https://i.pinimg.com/1200x/23/2f/19/232f191e63089ea7a60c77df6448ab4c.jpg', title: 'صيانة دورية', desc: 'صيانة وضمان' },
            { src: 'https://i.pinimg.com/736x/42/bc/ee/42bcee21992d854f12adefaecb181de1.jpg', title: 'أمان وحماية', desc: 'أنظمة حماية متكاملة' }
        ]
    },
    plumbing: {
        title: 'أعمال السباكة',
        images: [
            { src: 'https://i.pinimg.com/736x/9b/b1/76/9bb176bf9b2aef2ab6beaa10f2820bf3.jpg', title: 'شبكات مياه', desc: 'تمديدات مياه صحية' },
            { src: 'https://i.pinimg.com/1200x/5c/dd/5e/5cdd5e198b07622e18e0e82eea550691.jpg', title: 'صرف صحي', desc: 'شبكات صرف متطورة' },
            { src: 'https://i.pinimg.com/736x/de/31/39/de31391298e4ad883d8c881afc777ae6.jpg', title: 'عزل مائي', desc: 'عزل مائي للحمامات' },
            { src: 'https://i.pinimg.com/1200x/5a/dc/df/5adcdf47ce85ae0df4b5fcc58d3880e9.jpg', title: 'تركيب أدوات صحية', desc: 'تركيب sanitaires' },
            { src: 'https://i.pinimg.com/1200x/32/a8/53/32a85376ed694370809a095ce9f77f78.jpg', title: 'خزانات مياه', desc: 'تركيب وصيانة الخزانات' },
            { src: 'https://i.pinimg.com/736x/9a/17/28/9a17289cba3983c22a7dd0f7da25ff4a.jpg', title: 'تسخين مركزي', desc: 'أنظمة تسخين متكاملة' },
            { src: 'https://i.pinimg.com/736x/71/b4/03/71b40303d17eaa849bffd58a58238ebe.jpg', title: 'سباكة تجارية', desc: 'حلول للمشاريع التجارية' },
            { src: 'https://i.pinimg.com/736x/43/d3/34/43d334a842480d84fcb14030983d449b.jpg', title: 'ضمان شامل', desc: 'ضمان على جميع الأعمال' }
        ]
    },
    carpentry: {
        title: 'أعمال النجارة',
        images: [
            { src: 'https://i.pinimg.com/1200x/11/9d/7d/119d7d1326ddc960cc051936a292ecbf.jp', title: 'أبواب خشبية', desc: 'أبواب مودرن وكلاسيك' },
            { src: 'https://i.pinimg.com/736x/fb/8e/a4/fb8ea4b519508a0c2e8989cc47d02d19.jpg', title: 'شبابيك', desc: 'ابواب  خشبية معزولة' },
            { src: 'https://i.pinimg.com/736x/4c/8b/ac/4c8bac5b139f84ff2fc167567c244cc8.jpg', title: 'مطابخ', desc: 'مطابخ خشبية مخصصة' },
            { src: 'https://i.pinimg.com/736x/e5/7f/82/e57f827c6cbec15ace2af47becefbd6e.jpg', title: 'دواليب', desc: 'دواليب مدمجة أنيقة' },
            { src: 'https://i.pinimg.com/736x/41/c5/7d/41c57d2977d3f4379f6502526b5f44c4.jpg', title: 'أرضيات', desc: 'باركيه وخشب طبيعي' },
            { src: 'https://i.pinimg.com/736x/af/26/6f/af266ff9e694a9a2081e4beb0a62cd60.jpg', title: 'سلالم', desc: 'سلالم خشبية فاخرة' },
            { src: 'https://i.pinimg.com/736x/9b/98/be/9b98be6a50198ee25c0064abd147018b.jpg', title: 'ديكورات', desc: 'ديكورات خشبية مخصصة' },
            { src: 'https://i.pinimg.com/736x/fe/6e/88/fe6e8878ebb09b853f2603bb18ea69ef.jpg', title: 'أثاث مخصص', desc: 'تصميم وتنفيذ حسب الطلب' }
        ]
    },
    gypsum: {
        title: 'أعمال الجبس بورد',
        images: [
            { src: 'https://i.pinimg.com/1200x/df/3c/dc/df3cdc6f13860983c817c58cedf3ea85.jpg', title: 'أسقف مستعارة', desc: 'تصاميم أسقف عصرية' },
            { src: 'https://i.pinimg.com/736x/bf/96/79/bf9679091c5cab46f831e09e6db49aa8.jpg', title: 'فواصل', desc: 'فواصل غرف جبسية' },
            { src: 'https://i.pinimg.com/1200x/03/fd/a0/03fda0018d9b359c53803aa5ad4bf58f.jpg', title: 'ديكورات', desc: 'ديكورات جبسية فاخرة' },
            { src: 'https://i.pinimg.com/1200x/43/db/75/43db7516a496a58ae023ebbf9c756c48.jpg', title: 'إضاءة مخفية', desc: 'فتحات إضاءة LED' },
            { src: 'https://i.pinimg.com/1200x/76/48/e9/7648e927b409d005dc231592818851b6.jpg', title: 'رفوف', desc: 'رفوف جبسية مدمجة' },
            { src: 'https://i.pinimg.com/1200x/63/fe/3e/63fe3eb511d0bda89b0e3563394eea8d.jpg', title: 'وحدات تلفاز', desc: 'وحدات تلفاز مخصصة' },
            { src: 'https://i.pinimg.com/736x/24/7a/93/247a93e51dfdbe8b74665efd5eafe17b.jpg', title: 'أعمدة ديكور', desc: 'أعمدة جبسية زخرفية' },
            { src: 'https://i.pinimg.com/1200x/0c/3f/60/0c3f608e8106e18d66ee587826f3f930.jpg', title: 'تصاميم 3D', desc: 'تصاميم ثلاثية الأبعاد' }
        ]
    },
    ceramics: {
        title: 'السيراميك والبورسلين',
        images: [
            { src: 'https://i.pinimg.com/736x/fe/07/83/fe078313bd8bf4dfa22f97b9d53711ca.jpg', title: 'أرضيات', desc: 'سيراميك أرضيات فاخر' },
            { src: 'https://i.pinimg.com/736x/82/ff/7a/82ff7a542903c715da4f93335d18141c.jpg', title: 'حوائط', desc: 'بورسلين حوائط' },
            { src: 'https://i.pinimg.com/736x/70/e0/01/70e00154c8c1c61f63fde6c4235b9b47.jpg', title: 'مطابخ', desc: 'سيراميك مطابخ' },
            { src: 'https://i.pinimg.com/736x/05/a1/ed/05a1ed9fcc424b943b6dd1174d76d9de.jpg', title: 'حمامات', desc: 'بورسلين حمامات' },
            { src: 'https://i.pinimg.com/736x/da/b8/27/dab82721af24c74aa157829ffa41b48b.jpg', title: 'إيطالي', desc: 'سيراميك إيطالي مستورد' },
            { src: 'https://i.pinimg.com/1200x/56/c7/d3/56c7d3789be33f27905ff2c2523d15ce.jpg', title: 'إسباني', desc: 'بورسلين إسباني' },
            { src: 'https://i.pinimg.com/736x/fd/8e/c9/fd8ec9a030032568f66109be52ffdf68.jpg', title: 'تركيب احترافي', desc: 'دقة في التركيب' },
            { src: 'https://i.pinimg.com/736x/b7/b5/99/b7b59981e2be0836d0c58d944b0361bf.jpg', title: 'تشطيب نهائي', desc: 'نتيجة مضمونة' }
        ]
    }
};

// Portfolio Data (Images)
const portfolioData = [
    { id: 1, category: ['residential', 'modern'], image: 'https://i.pinimg.com/1200x/8a/7f/bd/8a7fbd667a97609d6616f843991c2f87.jpg', title: 'شقة 180م - مدينة نصر', description: 'تشطيب كامل VIP بطابع مودرن مفتوح', type: 'مودرن' },
    { id: 2, category: ['commercial', 'modern'], image: 'https://i.pinimg.com/736x/4b/35/1b/4b351b856a2b54962939fc03a49cc9a4.jpg', title: 'مكتب إداري - التجمع الخامس', description: 'تصميم عملي يعكس هوية الشركة', type: 'مودرن' },
    { id: 3, category: ['residential', 'classic'], image: 'https://i.pinimg.com/736x/a9/e9/e7/a9e9e7494004679ac703eeeb086ae3b5.jpg', title: 'فيلا 320م - الشيخ زايد', description: 'تفاصيل كلاسيكية فاخرة بالكامل', type: 'كلاسيك' },
    { id: 4, category: ['commercial', 'modern'], image: 'https://i.pinimg.com/736x/fc/a3/df/fca3df4cc96e2a650e4c59cc435bb43e.jpg', title: 'محل عرض - وسط البلد', description: 'واجهة وديكور داخلي يجذب العملاء', type: 'نيوكلاسيك' },
    { id: 5, category: ['residential', 'modern'], image: 'https://i.pinimg.com/1200x/8b/aa/55/8baa551569a2af1557a14017c89f1471.jpg', title: 'شقة 140م - الرحاب', description: 'دمج بين الفخامة الكلاسيكية والعملية', type: 'نيوكلاسيك' },
    { id: 6, category: ['commercial', 'modern'], image: 'https://i.pinimg.com/736x/20/69/ac/2069acf292ebe5dded3247c8308f6b8d.jpg', title: 'عيادة طبية - الدقي', description: 'تشطيب طبي معتمد وسهل التعقيم', type: 'مودرن' },
    { id: 7, category: ['residential', 'modern'], image: 'https://i.pinimg.com/736x/2b/17/c5/2b17c5dac85892b01b8ab5b2c5db639c.jpg', title: 'شقة 110م - أكتوبر', description: 'باقة الراقية بتفاصيل مودرن أنيقة', type: 'مودرن' },
    { id: 8, category: ['commercial', 'classic'], image: 'https://i.pinimg.com/736x/d3/39/0a/d3390ab95e3e17a22d20fad29cda43b6.jpg', title: 'مطعم - المعادي', description: 'أجواء كلاسيكية دافئة للعملاء', type: 'كلاسيك' }
];

// Portfolio Data (Videos) - 8 فيديوهات من الفولدر المحلي
const videosData = [
    { 
        id: 1, 
        category: ['residential', 'modern'], 
        thumbnail: 'https://i.pinimg.com/736x/3f/0f/32/3f0f322504dbfbc16ce04a69f211e831.jpg', 
        videoUrl: 'video/1.33.mp4', 
        title: 'جولة داخل شقة 180م - مدينة نصر', 
        description: 'تشطيب مودرن كامل من البداية للنهاية', 
        type: 'مودرن' 
    },
    { 
        id: 2, 
        category: ['residential', 'classic'], 
        thumbnail: 'https://i.pinimg.com/1200x/2c/07/63/2c07633bb7d371e2cf25b88173f49f76.jpg', 
        videoUrl: 'video/3.02.mp4', 
        title: 'فيلا 320م - الشيخ زايد', 
        description: 'جولة شاملة في الفيلا بعد التسليم', 
        type: 'كلاسيك' 
    },
    { 
        id: 3, 
        category: ['commercial', 'modern'], 
        thumbnail: 'https://i.pinimg.com/736x/9e/cf/41/9ecf417497a1078cb5eddbef7a96471c.jpg', 
        videoUrl: 'video/2.33.mp4', 
        title: 'مكتب إداري - التجمع الخامس', 
        description: 'تصوير احترافي للمكتب بعد الانتهاء', 
        type: 'مودرن' 
    },
    { 
        id: 4, 
        category: ['residential', 'modern'], 
        thumbnail: 'https://i.pinimg.com/736x/f3/b0/08/f3b008bb758f521df429bb659700f7a3.jpg', 
        videoUrl: 'video/4.13.42.mp4', 
        title: 'شقة 140م - الرحاب', 
        description: 'نيوكلاسيك بلمسات عصرية', 
        type: 'نيوكلاسيك' 
    },
    { 
        id: 5, 
        category: ['commercial', 'modern'], 
        thumbnail: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800&q=80', 
        videoUrl: 'video/5.42.mp4', 
        title: 'عيادة طبية - الدقي', 
        description: 'تشطيب طبي احترافي', 
        type: 'مودرن' 
    },
    { 
        id: 6, 
        category: ['residential', 'classic'], 
        thumbnail: 'https://i.pinimg.com/736x/c1/b7/fa/c1b7faefebc848cc7e47738221e6b1ec.jpg', 
        videoUrl: 'video/6.43.mp4', 
        title: 'شقة 200م - المهندسين', 
        description: 'كلاسيك فاخر بتفاصيل ذهبية', 
        type: 'كلاسيك' 
    },
    { 
        id: 7, 
        category: ['commercial', 'classic'], 
        thumbnail: 'https://i.pinimg.com/1200x/c5/c6/5f/c5c65fb0db0b42f2f1ca173b8fd38c56.jpg', 
        videoUrl: 'video/WhatsApp Video 2026-06-21 at 14.51.16.mp4', 
        title: 'مطعم - المعادي', 
        description: 'أجواء دافئة وتصميم مميز', 
        type: 'كلاسيك' 
    },
    { 
        id: 8, 
        category: ['residential', 'modern'], 
        thumbnail: 'https://i.pinimg.com/736x/21/bf/15/21bf15af7c23bd3fcea5736dc9f7432a.jpg', 
        videoUrl: 'video/7.45.mp4', 
        title: 'شقة 110م - أكتوبر', 
        description: 'مودرن بسيط وأنيق', 
        type: 'مودرن' 
    }
];

document.addEventListener('DOMContentLoaded', function() {
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 50) navbar.classList.add('scrolled');
        else navbar.classList.remove('scrolled');
    });

    // Mobile menu toggle
    const mobileMenu = document.getElementById('mobileMenu');
    const navLinks = document.getElementById('navLinks');
    
    mobileMenu.addEventListener('click', () => navLinks.classList.toggle('active'));

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => navLinks.classList.remove('active'));
    });

    // Hero Slider
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
            dots[i].classList.remove('active');
        });
        slides[index].classList.add('active');
        dots[index].classList.add('active');
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    setInterval(nextSlide, 5000);

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
        });
    });

    // Counter Animation
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200;

    const animateCounters = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const inc = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(animateCounters, 20);
            } else {
                counter.innerText = target + '+';
            }
        });
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) observer.observe(heroStats);

    // Service Cards Click
    document.querySelectorAll('.service-card').forEach(card => {
        card.addEventListener('click', function() {
            const service = this.getAttribute('data-service');
            openServiceModal(service);
        });
    });

    function openServiceModal(service) {
        const modal = document.getElementById('serviceModal');
        const title = document.getElementById('modalTitle');
        const gallery = document.getElementById('modalGallery');
        
        const data = serviceData[service];
        title.textContent = data.title;
        gallery.innerHTML = '';
        
        data.images.forEach((img) => {
            const item = document.createElement('div');
            item.className = 'gallery-item';
            item.innerHTML = `
                <img src="${img.src}" alt="${img.title}">
                <div class="gallery-item-info">
                    <h4>${img.title}</h4>
                    <p>${img.desc}</p>
                </div>
            `;
            item.addEventListener('click', () => openLightbox(img.src, img.title, img.desc));
            gallery.appendChild(item);
        });
        
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    document.getElementById('closeModal').addEventListener('click', closeServiceModal);
    document.getElementById('serviceModal').addEventListener('click', function(e) {
        if (e.target === this) closeServiceModal();
    });

    function closeServiceModal() {
        document.getElementById('serviceModal').style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    // Portfolio Tabs
    const tabBtns = document.querySelectorAll('.tab-btn');
    const imagesSection = document.getElementById('imagesSection');
    const videosSection = document.getElementById('videosSection');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tab = btn.getAttribute('data-tab');
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            if (tab === 'videos') {
                imagesSection.style.display = 'none';
                videosSection.style.display = 'block';
                renderVideos('all');
            } else {
                imagesSection.style.display = 'block';
                videosSection.style.display = 'none';
                renderPortfolio('all');
            }
        });
    });

    // Portfolio Filter
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioGrid = document.getElementById('portfolioGrid');
    
    function renderPortfolio(filter) {
        portfolioGrid.innerHTML = '';
        
        const filtered = filter === 'all' 
            ? portfolioData 
            : portfolioData.filter(item => item.category.includes(filter));
        
        filtered.forEach((item) => {
            const portfolioItem = document.createElement('div');
            portfolioItem.className = 'portfolio-item';
            portfolioItem.innerHTML = `
                <img src="${item.image}" alt="${item.title}">
                <div class="portfolio-overlay">
                    <span class="portfolio-type">${item.type}</span>
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                </div>
            `;
            portfolioItem.addEventListener('click', () => openLightbox(item.image, item.title, item.description));
            portfolioGrid.appendChild(portfolioItem);
        });
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderPortfolio(filter);
        });
    });

    renderPortfolio('all');

    // Videos Filter
    const videoFilterBtns = document.querySelectorAll('.video-filter-btn');
    const videosGrid = document.getElementById('videosGrid');

    function renderVideos(filter) {
        videosGrid.innerHTML = '';
        
        const filtered = filter === 'all' 
            ? videosData 
            : videosData.filter(item => item.category.includes(filter));
        
        filtered.forEach((item) => {
            const videoItem = document.createElement('div');
            videoItem.className = 'portfolio-item';
            videoItem.innerHTML = `
                <img src="${item.thumbnail}" alt="${item.title}">
                <div class="video-indicator">
                    <i class="fas fa-play"></i>
                </div>
                <div class="portfolio-overlay">
                    <span class="portfolio-type">${item.type}</span>
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                </div>
            `;
            videoItem.addEventListener('click', () => openVideoLightbox(item.videoUrl, item.title, item.description));
            videosGrid.appendChild(videoItem);
        });
    }

    videoFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            videoFilterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderVideos(filter);
        });
    });

    // Before/After Comparison Slider
    function initComparisonSlider() {
        const container = document.getElementById('comparisonContainer');
        if (!container) return;
        
        const slider = document.createElement('div');
        slider.className = 'img-comp-slider';
        container.querySelector('.img-comp-container').appendChild(slider);
        
        let clicked = 0;
        let w = container.offsetWidth;
        let h = container.offsetHeight;
        
        slider.style.top = h / 2 - 25 + 'px';
        slider.style.left = w / 2 - 25 + 'px';
        
        container.addEventListener('mousedown', slideReady);
        window.addEventListener('mouseup', slideFinish);
        slider.addEventListener('touchstart', slideReady);
        window.addEventListener('touchend', slideFinish);
        
        function slideReady(e) {
            e.preventDefault();
            clicked = 1;
            window.addEventListener('mousemove', slideMove);
            window.addEventListener('touchmove', slideMove);
        }
        
        function slideFinish() { clicked = 0; }
        
        function slideMove(e) {
            if (clicked == 0) return false;
            let pos = getCursorPos(e);
            if (pos < 0) pos = 0;
            if (pos > w) pos = w;
            slide(pos);
        }
        
        function getCursorPos(e) {
            let a, x = 0;
            e = (e.changedTouches) ? e.changedTouches[0] : e;
            a = container.getBoundingClientRect();
            x = e.pageX - a.left;
            x = x - window.pageXOffset;
            return x;
        }
        
        function slide(x) {
            let img = container.querySelectorAll('.img-comp-img');
            img[1].style.width = x + 'px';
            slider.style.left = x - 25 + 'px';
        }
    }

    window.addEventListener('load', initComparisonSlider);

    // Calculator Multi-step
    let currentStep = 1;
    const totalSteps = 4;
    const calculatorData = {
        propertyType: '',
        area: 120,
        serviceType: '',
        specificItems: [],
        package: '',
        name: '',
        phone: '',
        location: '',
        notes: ''
    };

    const progressSteps = document.querySelectorAll('.progress-step');
    const calculatorSteps = document.querySelectorAll('.calculator-step');
    const progressLineFill = document.getElementById('progressLineFill');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');

    function updateProgress() {
        progressSteps.forEach((step, index) => {
            const stepNum = index + 1;
            step.classList.remove('active', 'completed');
            if (stepNum < currentStep) step.classList.add('completed');
            else if (stepNum === currentStep) step.classList.add('active');
        });

        const progress = ((currentStep - 1) / (totalSteps - 1)) * 100;
        progressLineFill.style.width = progress + '%';

        calculatorSteps.forEach(step => {
            const stepNum = parseInt(step.getAttribute('data-step'));
            step.classList.remove('active');
            if (stepNum === currentStep) step.classList.add('active');
        });

        prevBtn.style.display = currentStep === 1 ? 'none' : 'inline-flex';
        
        if (currentStep === totalSteps) {
            nextBtn.style.display = 'none';
            submitBtn.style.display = 'inline-flex';
        } else {
            nextBtn.style.display = 'inline-flex';
            submitBtn.style.display = 'none';
        }
    }

    // Step 1: Property Type
    document.querySelectorAll('.option-card').forEach(card => {
        card.addEventListener('click', function() {
            document.querySelectorAll('.option-card').forEach(c => c.classList.remove('selected'));
            this.classList.add('selected');
            calculatorData.propertyType = this.getAttribute('data-value');
            document.getElementById('error1').classList.remove('show');
        });
    });

    // Step 2: Area Slider
    const areaSlider = document.getElementById('areaSlider');
    const areaValue = document.getElementById('areaValue');
    
    areaSlider.addEventListener('input', function() {
        calculatorData.area = this.value;
        areaValue.textContent = this.value;
    });

    // Step 3: Service Type
    document.querySelectorAll('.service-option').forEach(option => {
        option.addEventListener('click', function() {
            document.querySelectorAll('.service-option').forEach(o => o.classList.remove('selected'));
            this.classList.add('selected');
            const serviceType = this.getAttribute('data-service');
            calculatorData.serviceType = serviceType;
            
            document.getElementById('specificItems').style.display = serviceType === 'specific' ? 'block' : 'none';
            document.getElementById('packageSelection').style.display = serviceType === 'package' ? 'block' : 'none';
            document.getElementById('error3').classList.remove('show');
        });
    });

    // Specific items checkboxes
    document.querySelectorAll('.checkbox-item input').forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            if (this.checked) {
                calculatorData.specificItems.push(this.value);
            } else {
                calculatorData.specificItems = calculatorData.specificItems.filter(item => item !== this.value);
            }
        });
    });

    // Package selection
    document.querySelectorAll('.package-option').forEach(option => {
        option.addEventListener('click', function() {
            document.querySelectorAll('.package-option').forEach(o => o.classList.remove('selected'));
            this.classList.add('selected');
            calculatorData.package = this.getAttribute('data-package');
        });
    });

    // Navigation
    nextBtn.addEventListener('click', () => {
        if (!validateStep(currentStep)) return;
        if (currentStep < totalSteps) {
            currentStep++;
            updateProgress();
        }
    });

    prevBtn.addEventListener('click', () => {
        if (currentStep > 1) {
            currentStep--;
            updateProgress();
        }
    });

    function validateStep(step) {
        if (step === 1) {
            if (!calculatorData.propertyType) {
                document.getElementById('error1').classList.add('show');
                return false;
            }
        } else if (step === 3) {
            if (!calculatorData.serviceType) {
                document.getElementById('error3').classList.add('show');
                return false;
            }
            if (calculatorData.serviceType === 'specific' && calculatorData.specificItems.length === 0) {
                document.getElementById('error3').classList.add('show');
                return false;
            }
            if (calculatorData.serviceType === 'package' && !calculatorData.package) {
                document.getElementById('error3').classList.add('show');
                return false;
            }
        } else if (step === 4) {
            const name = document.getElementById('clientName').value.trim();
            const phone = document.getElementById('clientPhone').value.trim();
            
            if (!name || !phone || phone.length < 10) {
                document.getElementById('error4').classList.add('show');
                return false;
            }
            
            calculatorData.name = name;
            calculatorData.phone = phone;
            calculatorData.location = document.getElementById('clientLocation').value.trim();
            calculatorData.notes = document.getElementById('clientNotes').value.trim();
        }
        return true;
    }

    // Submit to WhatsApp
    submitBtn.addEventListener('click', () => {
        if (!validateStep(4)) return;

        const propertyTypes = {
            'apartment': 'شقة',
            'villa': 'فيلا',
            'commercial': 'محل تجاري',
            'office': 'مكتب'
        };

        const packageNames = {
            'economic': 'الباقة الاقتصادية',
            'premium': 'الباقة الراقية',
            'vip': 'باقة VIP'
        };

        let message = `*🏗️ طلب معاينة جديد من الموقع*\n\n`;
        message += `*📋 بيانات المشروع:*\n`;
        message += `• نوع العقار: ${propertyTypes[calculatorData.propertyType]}\n`;
        message += `• المساحة: ${calculatorData.area} م²\n`;
        
        if (calculatorData.serviceType === 'full') {
            message += `• نوع الخدمة: تشطيب كامل\n`;
        } else if (calculatorData.serviceType === 'specific') {
            message += `• البنود المطلوبة: ${calculatorData.specificItems.join('، ')}\n`;
        } else if (calculatorData.serviceType === 'package') {
            message += `• الباقة المختارة: ${packageNames[calculatorData.package]}\n`;
        }
        
        message += `\n*👤 بيانات العميل:*\n`;
        message += `• الاسم: ${calculatorData.name}\n`;
        message += `• الهاتف: ${calculatorData.phone}\n`;
        if (calculatorData.location) message += `• الموقع: ${calculatorData.location}\n`;
        if (calculatorData.notes) message += `• ملاحظات: ${calculatorData.notes}\n`;
        
        const whatsappUrl = `https://wa.me/201040260963?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');

        // Show success
        document.querySelector('.calculator-wrapper').style.display = 'none';
        document.getElementById('successMessage').classList.add('show');

        // Reset after 5 seconds
        setTimeout(() => {
            document.querySelector('.calculator-wrapper').style.display = 'block';
            document.getElementById('successMessage').classList.remove('show');
            currentStep = 1;
            updateProgress();
            document.querySelectorAll('.option-card, .service-option, .package-option').forEach(el => el.classList.remove('selected'));
            document.querySelectorAll('.checkbox-item input').forEach(cb => cb.checked = false);
            document.getElementById('clientName').value = '';
            document.getElementById('clientPhone').value = '';
            document.getElementById('clientLocation').value = '';
            document.getElementById('clientNotes').value = '';
            areaSlider.value = 120;
            areaValue.textContent = '120';
        }, 5000);
    });

    updateProgress();

    // Lightbox for Images
    function openLightbox(src, title, details) {
        const lightbox = document.getElementById('lightboxCustom');
        const img = document.getElementById('lightboxImage');
        const detailsDiv = document.getElementById('lightboxDetails');
        
        img.src = src;
        detailsDiv.innerHTML = `<h3>${title}</h3><p>${details}</p>`;
        
        lightbox.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    // Lightbox for Videos
    function openVideoLightbox(videoUrl, title, details) {
        const lightbox = document.getElementById('lightboxCustom');
        const img = document.getElementById('lightboxImage');
        const detailsDiv = document.getElementById('lightboxDetails');
        
        img.style.display = 'none';
        detailsDiv.innerHTML = `
            <h3>${title}</h3>
            <p>${details}</p>
            <div style="position: relative; padding-bottom: 56.25%; height: 0; margin-top: 1rem;">
                <iframe src="${videoUrl}" frameborder="0" allowfullscreen style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;"></iframe>
            </div>
        `;
        
        lightbox.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    document.getElementById('closeLightbox').addEventListener('click', closeLightbox);
    document.getElementById('lightboxCustom').addEventListener('click', function(e) {
        if (e.target === this) closeLightbox();
    });

    function closeLightbox() {
        const lightbox = document.getElementById('lightboxCustom');
        const img = document.getElementById('lightboxImage');
        img.style.display = 'block';
        lightbox.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
});