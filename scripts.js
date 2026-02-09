// script.js
    // Initialize AOS
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100
    });

    // Loading Screen
    window.addEventListener('load', function() {
        setTimeout(function() {
            document.getElementById('loading').style.opacity = '0';
            setTimeout(function() {
                document.getElementById('loading').style.display = 'none';
            }, 500);
        }, 1000);
        
        // Load gallery images
        loadGalleryImages();
        // Load member images
        loadMemberImages();
    });

    // Create particles
    function createParticles() {
        const particlesContainer = document.getElementById('particles');
        const particleCount = 50;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            
            // Random position
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            
            // Random size
            const size = Math.random() * 3 + 2;
            particle.style.width = size + 'px';
            particle.style.height = size + 'px';
            
            // Random animation duration
            particle.style.animationDuration = Math.random() * 10 + 10 + 's';
            particle.style.animationDelay = Math.random() * 5 + 's';
            
            particlesContainer.appendChild(particle);
        }
    }

    // Theme Toggle
    const themeToggle = document.getElementById('themeToggle');
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        
        // Save theme preference
        const isDarkMode = document.body.classList.contains('dark-mode');
        localStorage.setItem('darkMode', isDarkMode);
    });

    // Check for saved theme preference
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark-mode');
    }

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    const mainHeader = document.getElementById('mainHeader');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileMenuBtn.innerHTML = navLinks.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
    }

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            if (mobileMenuBtn) {
                mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });
    });

    // Header scroll effect
    window.addEventListener('scroll', () => {
        if (mainHeader) {
            if (window.scrollY > 100) {
                mainHeader.classList.add('scrolled');
            } else {
                mainHeader.classList.remove('scrolled');
            }
        }
        
        // Set active nav link based on scroll position
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-links a');
        
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Initialize Swiper for Struktur Organisasi
    var swiper = new Swiper(".struktur-swiper", {
        effect: "coverflow",
        grabCursor: true,
        centeredSlides: true,
        slidesPerView: "auto",
        coverflowEffect: {
            rotate: 50,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: true,
        },
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
        },
        loop: true,
        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
        },
    });

    // DSO Title Animation
    class DSOTitleAnimator {
        constructor() {
            this.titles = ['STRUKTUR'];
            this.currentIndex = 0;
            this.animationDuration = 3000; // 3 seconds each
            this.transitionDuration = 800; // 0.8 seconds transition
            this.isAnimating = false;
            this.init();
        }
        
        init() {
            this.createTitles();
            this.startAnimation();
        }
        
        createTitles() {
            const container = document.querySelector('.dso-title-container');
            if (!container) return;
            
            this.titles.forEach((title, index) => {
                const titleElement = document.createElement('div');
                titleElement.className = 'dso-title';
                titleElement.id = `title${index + 1}`;
                titleElement.textContent = title;
                titleElement.style.animationDelay = `${index * this.animationDuration}ms`;
                
                if (index === 0) {
                    titleElement.classList.add('active');
                }
                
                const subtitle = container.querySelector('.dso-subtitle');
                if (subtitle) {
                    container.insertBefore(titleElement, subtitle);
                } else {
                    container.appendChild(titleElement);
                }
            });
        }
        
        startAnimation() {
            setInterval(() => {
                this.rotateTitles();
            }, this.animationDuration);
        }
        
        rotateTitles() {
            if (this.isAnimating) return;
            this.isAnimating = true;
            
            const currentTitle = document.getElementById(`title${this.currentIndex + 1}`);
            if (!currentTitle) return;
            
            currentTitle.classList.add('leaving');
            currentTitle.classList.remove('active');
            
            setTimeout(() => {
                this.currentIndex = (this.currentIndex + 1) % this.titles.length;
                const nextTitle = document.getElementById(`title${this.currentIndex + 1}`);
                
                if (currentTitle && nextTitle) {
                    currentTitle.classList.remove('leaving');
                    nextTitle.classList.add('active');
                }
                
                this.isAnimating = false;
            }, this.transitionDuration);
        }
    }

    // Member data with complete biodata
    const members = {
        'miftahul': {
            name: 'Mis Bilqis',
            role: 'Wali Kelas',
            description: 'Sebagai wali kelas, bertanggung jawab untuk membimbing dan mendukung siswa dalam aspek akademik dan non-akademik, serta menjadi penghubung antara siswa, orang tua, dan pihak sekolah.',
            nis: '202311001',
            ttl: '15 Maret 2007',
            kontak: '+62 819-9077-8497',
            alamat: 'Jl. Teknologi No. 123, Jakarta'
        },
        'tara': {
            name: 'Tara',
            role: 'Koordinator Kesejahteraan',
            description: 'Mengurus kesejahteraan anggota kelas, mengelola iuran kelas, memastikan fasilitas kelas berfungsi dengan baik, dan membantu anggota yang membutuhkan.',
            jurusan: 'Rekayasa Perangkat Lunak',
            nis: '202311002',
            ttl: '22 April 2007',
            kontak: '+62 813 4567 8901',
            email: 'tara@smkn1tekno.sch.id',
            alamat: 'Jl. Harmoni No. 45, Jakarta'
        },
        'radio': {
            name: 'Radio',
            role: 'Koordinator Keahlian',
            description: 'Mengembangkan keahlian teknis anggota melalui workshop, diskusi kelompok, pelatihan pemrograman, dan mentoring proyek-proyek praktikum.',
            jurusan: 'Rekayasa Perangkat Lunak',
            nis: '202311003',
            ttl: '10 Mei 2007',
            kontak: '+62 814 5678 9012',
            email: 'radio@smkn1tekno.sch.id',
            alamat: 'Jl. Koding No. 67, Jakarta'
        },
        'stephanie': {
            name: 'Stephanie',
            role: 'Koordinator Keradioan',
            description: 'Mengelola kegiatan keradioan kelas, termasuk produksi konten audio, podcast mingguan, dokumentasi kegiatan, dan publikasi informasi penting.',
            jurusan: 'Rekayasa Perangkat Lunak',
            nis: '202311004',
            ttl: '30 Juni 2007',
            kontak: '+62 815 6789 0123',
            email: 'stephanie@smkn1tekno.sch.id',
            alamat: 'Jl. Broadcast No. 89, Jakarta'
        },
        'sissyana': {
            name: 'Sissyana May Karinda Putri',
            role: 'Anggota',
            description: 'Aktif dalam berbagai kegiatan kelas, selalu hadir dalam pertemuan, membantu koordinasi acara, dan berkontribusi dalam diskusi kelompok pembelajaran.',
            jurusan: 'Rekayasa Perangkat Lunak',
            nis: '202311005',
            ttl: '12 Januari 2007',
            kontak: '+62 816 7890 1234',
            email: 'sissyana@smkn1tekno.sch.id',
            alamat: 'Jl. Putri No. 101, Jakarta'
        },
        'kusumaning': {
            name: 'Kusumaning Ayu',
            role: 'Anggota',
            description: 'Berpartisipasi aktif dalam pembelajaran, selalu menyelesaikan tugas tepat waktu, membantu teman sekelas yang kesulitan, dan aktif dalam kegiatan kelompok.',
            jurusan: 'Rekayasa Perangkat Lunak',
            nis: '202311006',
            ttl: '18 Februari 2007',
            kontak: '+62 817 8901 2345',
            email: 'kusumaning@smkn1tekno.sch.id',
            alamat: 'Jl. Ayu No. 112, Jakarta'
        },
        'alda': {
            name: 'Alda Ayu',
            role: 'Anggota',
            description: 'Kontributor aktif dalam diskusi kelompok, memiliki kemampuan presentasi yang baik, selalu siap membantu, dan aktif dalam kegiatan ekstrakurikuler.',
            jurusan: 'Rekayasa Perangkat Lunak',
            nis: '202311007',
            ttl: '25 Juli 2007',
            kontak: '+62 818 9012 3456',
            email: 'alda@smkn1tekno.sch.id',
            alamat: 'Jl. Sejahtera No. 131, Jakarta'
        },
        'denanda': {
            name: 'Denanda',
            role: 'Anggota',
            description: 'Aktif dalam kegiatan akademik, sering menjadi moderator diskusi, memiliki kemampuan analisis yang baik, dan membantu dalam penyusunan materi pembelajaran.',
            jurusan: 'Rekayasa Perangkat Lunak',
            nis: '202311008',
            ttl: '8 Agustus 2007',
            kontak: '+62 819 0123 4567',
            email: 'denanda@smkn1tekno.sch.id',
            alamat: 'Jl. Mandiri No. 145, Jakarta'
        },
        'ninda': {
            name: 'Ninda Dwi',
            role: 'Anggota',
            description: 'Partisipan aktif dalam kegiatan kelas, membantu dokumentasi acara, selalu hadir tepat waktu, dan berkontribusi dalam tugas-tugas kelompok.',
            jurusan: 'Rekayasa Perangkat Lunak',
            nis: '202311009',
            ttl: '3 September 2007',
            kontak: '+62 810 1234 5678',
            email: 'ninda@smkn1tekno.sch.id',
            alamat: 'Jl. Dwi No. 156, Jakarta'
        }
    };

    // Current selected member
    let currentMemberId = null;

    // Modal Elements
    const uploadModal = document.getElementById('uploadModal');
    const uploadClose = document.getElementById('uploadClose');
    const uploadPreview = document.getElementById('uploadPreview');
    const memberImageInput = document.getElementById('memberImage');
    const memberNameElement = document.getElementById('memberName');
    const memberRoleElement = document.getElementById('memberRole');
    
    const biodataModal = document.getElementById('biodataModal');
    const biodataClose = document.getElementById('biodataClose');
    const biodataAvatar = document.getElementById('biodataAvatar');
    const biodataName = document.getElementById('biodataName');
    const biodataRole = document.getElementById('biodataRole');
    const biodataJurusan = document.getElementById('biodataJurusan');
    const biodataNIS = document.getElementById('biodataNIS');
    const biodataTTL = document.getElementById('biodataTTL');
    const biodataKontak = document.getElementById('biodataKontak');
    const biodataEmail = document.getElementById('biodataEmail');
    const biodataAlamat = document.getElementById('biodataAlamat');
    const biodataDescription = document.getElementById('biodataDescription');

    // Toast Element
    const toast = document.getElementById('toast');

    // Initialize DSO Animator
    const dsoAnimator = new DSOTitleAnimator();

    // Load member images from localStorage
    function loadMemberImages() {
        const memberImages = JSON.parse(localStorage.getItem('memberImages') || '{}');
        
        Object.keys(members).forEach(memberId => {
            const memberCard = document.querySelector(`[data-member-id="${memberId}"]`);
            if (memberCard) {
                const avatar = memberCard.querySelector('.member-avatar-swiper');
                const memberImage = memberImages[memberId];
                
                if (memberImage) {
                    avatar.innerHTML = `
                        <img src="${memberImage}" alt="${members[memberId].name}">
                        <div class="upload-overlay-swiper">
                            <div class="upload-icon">
                                <i class="fas fa-camera"></i>
                            </div>
                        </div>
                    `;
                    avatar.classList.add('has-image');
                } else {
                    const iconClass = 'fas fa-user'; // Default icon
                    avatar.innerHTML = `
                        <i class="${iconClass}"></i>
                        <div class="upload-overlay-swiper">
                            <div class="upload-icon">
                                <i class="fas fa-camera"></i>
                            </div>
                        </div>
                    `;
                    avatar.classList.remove('has-image');
                }
            }
        });
    }

    // Show biodata modal
    function showBiodata(memberId) {
        currentMemberId = memberId;
        const member = members[memberId];
        
        if (!member) return;
        
        // Update biodata modal content
        biodataName.textContent = member.name;
        biodataRole.textContent = member.role;
        biodataJurusan.textContent = member.jurusan;
        biodataNIS.textContent = member.nis;
        biodataTTL.textContent = member.ttl;
        biodataKontak.textContent = member.kontak;
        biodataEmail.textContent = member.email;
        biodataAlamat.textContent = member.alamat;
        biodataDescription.textContent = member.description;
        
        // Load current image if exists
        const memberImages = JSON.parse(localStorage.getItem('memberImages') || '{}');
        const currentImage = memberImages[memberId];
        
        biodataAvatar.innerHTML = currentImage 
            ? `<img src="${currentImage}" alt="${member.name}">`
            : `<i class="fas fa-user"></i>`;
        
        // Show modal
        biodataModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        
        // Pause Swiper autoplay
        if (swiper && swiper.autoplay) {
            swiper.autoplay.stop();
        }
    }

    // Open upload modal
    function openUploadModal(memberId) {
        currentMemberId = memberId;
        const member = members[memberId];
        
        if (!member) return;
        
        // Update modal content
        memberNameElement.textContent = member.name;
        memberRoleElement.textContent = member.role;
        
        // Load current image if exists
        const memberImages = JSON.parse(localStorage.getItem('memberImages') || '{}');
        const currentImage = memberImages[memberId];
        
        uploadPreview.innerHTML = currentImage 
            ? `<img src="${currentImage}" alt="${member.name}">`
            : `<i class="fas fa-user"></i>`;
        
        if (currentImage) {
            uploadPreview.classList.add('has-image');
        } else {
            uploadPreview.classList.remove('has-image');
        }
        
        // Reset file input
        memberImageInput.value = '';
        
        // Show modal
        uploadModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        
        // Pause Swiper autoplay
        if (swiper && swiper.autoplay) {
            swiper.autoplay.stop();
        }
    }

    // Close modals
    if (uploadClose) {
        uploadClose.addEventListener('click', () => {
            uploadModal.style.display = 'none';
            document.body.style.overflow = 'auto';
            if (swiper && swiper.autoplay) {
                swiper.autoplay.start();
            }
        });
    }

    if (biodataClose) {
        biodataClose.addEventListener('click', () => {
            biodataModal.style.display = 'none';
            document.body.style.overflow = 'auto';
            if (swiper && swiper.autoplay) {
                swiper.autoplay.start();
            }
        });
    }

    // Close modals when clicking outside
    if (uploadModal) {
        uploadModal.addEventListener('click', (e) => {
            if (e.target === uploadModal) {
                uploadModal.style.display = 'none';
                document.body.style.overflow = 'auto';
                if (swiper && swiper.autoplay) {
                    swiper.autoplay.start();
                }
            }
        });
    }

    if (biodataModal) {
        biodataModal.addEventListener('click', (e) => {
            if (e.target === biodataModal) {
                biodataModal.style.display = 'none';
                document.body.style.overflow = 'auto';
                if (swiper && swiper.autoplay) {
                    swiper.autoplay.start();
                }
            }
        });
    }

    // Preview image before upload
    if (memberImageInput) {
        memberImageInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (!file) return;

            // Check file size (max 2MB)
            if (file.size > 2 * 1024 * 1024) {
                showToast('Ukuran file terlalu besar! Maksimal 2MB.', 'error');
                this.value = '';
                return;
            }

            // Check file type
            if (!file.type.match('image.*')) {
                showToast('Hanya file gambar yang diperbolehkan!', 'error');
                this.value = '';
                return;
            }

            const reader = new FileReader();
            reader.onload = function(e) {
                uploadPreview.innerHTML = `<img src="${e.target.result}" alt="Preview">`;
                uploadPreview.classList.add('has-image');
            };
            reader.readAsDataURL(file);
        });
    }

    // Upload member image
    function uploadMemberImage() {
        if (!currentMemberId) return;

        const file = memberImageInput.files[0];
        if (!file) {
            showToast('Silakan pilih gambar terlebih dahulu!', 'error');
            return;
        }

        const reader = new FileReader();
        reader.onload = function(e) {
            // Save image to localStorage
            const memberImages = JSON.parse(localStorage.getItem('memberImages') || '{}');
            memberImages[currentMemberId] = e.target.result;
            localStorage.setItem('memberImages', JSON.stringify(memberImages));

            // Update avatars
            const memberCard = document.querySelector(`[data-member-id="${currentMemberId}"]`);
            if (memberCard) {
                const avatar = memberCard.querySelector('.member-avatar-swiper');
                avatar.innerHTML = `
                    <img src="${e.target.result}" alt="${members[currentMemberId].name}">
                    <div class="upload-overlay-swiper">
                        <div class="upload-icon">
                            <i class="fas fa-camera"></i>
                        </div>
                    </div>
                `;
                avatar.classList.add('has-image');
            }

            // Update biodata avatar if modal is open
            if (biodataModal && biodataModal.style.display === 'flex') {
                biodataAvatar.innerHTML = `<img src="${e.target.result}" alt="${members[currentMemberId].name}">`;
            }

            // Show success message
            showToast('Foto profil berhasil diupload!', 'success');

            // Close modal
            setTimeout(() => {
                uploadModal.style.display = 'none';
                document.body.style.overflow = 'auto';
                if (swiper && swiper.autoplay) {
                    swiper.autoplay.start();
                }
            }, 1000);
        };
        reader.readAsDataURL(file);
    }

    // Remove member image
    function removeMemberImage() {
        if (!currentMemberId) return;

        if (!confirm('Apakah Anda yakin ingin menghapus foto profil ini?')) {
            return;
        }

        // Remove image from localStorage
        const memberImages = JSON.parse(localStorage.getItem('memberImages') || '{}');
        delete memberImages[currentMemberId];
        localStorage.setItem('memberImages', JSON.stringify(memberImages));

        // Update avatars
        const memberCard = document.querySelector(`[data-member-id="${currentMemberId}"]`);
        if (memberCard) {
            const avatar = memberCard.querySelector('.member-avatar-swiper');
            const iconClass = 'fas fa-user';
            avatar.innerHTML = `
                <i class="${iconClass}"></i>
                <div class="upload-overlay-swiper">
                    <div class="upload-icon">
                        <i class="fas fa-camera"></i>
                    </div>
                </div>
            `;
            avatar.classList.remove('has-image');
        }

        // Update biodata avatar if modal is open
        if (biodataModal && biodataModal.style.display === 'flex') {
            biodataAvatar.innerHTML = `<i class="fas fa-user"></i>`;
        }

        // Update preview
        if (uploadPreview) {
            uploadPreview.innerHTML = `<i class="fas fa-user"></i>`;
            uploadPreview.classList.remove('has-image');
        }

        // Show success message
        showToast('Foto profil berhasil dihapus!', 'success');

        // Reset file input
        if (memberImageInput) {
            memberImageInput.value = '';
        }
    }

    // Show toast message
    function showToast(message, type = 'success') {
        if (!toast) return;
        
        toast.textContent = message;
        toast.className = `toast ${type}`;
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    // Keyboard support for modals
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (uploadModal && uploadModal.style.display === 'flex') {
                uploadModal.style.display = 'none';
                document.body.style.overflow = 'auto';
                if (swiper && swiper.autoplay) {
                    swiper.autoplay.start();
                }
            }
            if (biodataModal && biodataModal.style.display === 'flex') {
                biodataModal.style.display = 'none';
                document.body.style.overflow = 'auto';
                if (swiper && swiper.autoplay) {
                    swiper.autoplay.start();
                }
            }
        }
    });

    // Gallery functionality
    class GalleryManager {
        constructor() {
            this.galleryGrid = document.getElementById('galleryGrid');
            this.uploadForm = document.getElementById('uploadForm');
            this.imageUpload = document.getElementById('imageUpload');
            this.imagePreview = document.getElementById('imagePreview');
            this.previewImage = document.getElementById('previewImage');
            this.previewFileName = document.getElementById('previewFileName');
            this.previewFileSize = document.getElementById('previewFileSize');
            this.emptyGallery = document.getElementById('emptyGallery');
            this.galleryModal = document.getElementById('galleryModal');
            this.galleryModalImg = document.getElementById('galleryModalImg');
            this.galleryModalCaption = document.getElementById('galleryModalCaption');
            this.galleryModalClose = document.getElementById('galleryModalClose');
            this.toast = document.getElementById('toast');
            this.clearAllBtn = document.getElementById('clearAllBtn');
            
            if (this.galleryGrid) this.init();
        }
        
        init() {
            this.setupEventListeners();
            this.loadGalleryImages();
        }
        
        setupEventListeners() {
            // Image upload preview
            if (this.imageUpload) {
                this.imageUpload.addEventListener('change', (e) => {
                    this.handleImagePreview(e.target.files[0]);
                });
            }
            
            // Upload form submission
            if (this.uploadForm) {
                this.uploadForm.addEventListener('submit', (e) => {
                    e.preventDefault();
                    this.handleImageUpload();
                });
            }
            
            // Gallery modal close
            if (this.galleryModalClose) {
                this.galleryModalClose.addEventListener('click', () => {
                    this.galleryModal.style.display = 'none';
                    document.body.style.overflow = 'auto';
                });
            }
            
            // Close modal when clicking outside
            if (this.galleryModal) {
                this.galleryModal.addEventListener('click', (e) => {
                    if (e.target === this.galleryModal) {
                        this.galleryModal.style.display = 'none';
                        document.body.style.overflow = 'auto';
                    }
                });
            }
            
            // Clear all button
            if (this.clearAllBtn) {
                this.clearAllBtn.addEventListener('click', () => {
                    this.showClearAllConfirmation();
                });
            }
        }
        
        handleImagePreview(file) {
            if (!file || !this.imagePreview) return;
            
            // Check file size (max 5MB)
            if (file.size > 5 * 1024 * 1024) {
                this.showToast('Ukuran file terlalu besar! Maksimal 5MB.', 'error');
                this.imageUpload.value = '';
                return;
            }
            
            // Check file type
            if (!file.type.match('image.*')) {
                this.showToast('Hanya file gambar yang diperbolehkan!', 'error');
                this.imageUpload.value = '';
                return;
            }
            
            const reader = new FileReader();
            reader.onload = (e) => {
                this.previewImage.src = e.target.result;
                this.previewFileName.textContent = file.name;
                this.previewFileSize.textContent = this.formatFileSize(file.size);
                this.imagePreview.style.display = 'flex';
            };
            reader.readAsDataURL(file);
        }
        
        async handleImageUpload() {
            const title = document.getElementById('imageTitle')?.value;
            const description = document.getElementById('imageDescription')?.value;
            const file = this.imageUpload?.files[0];
            
            if (!file) {
                this.showToast('Silakan pilih gambar terlebih dahulu!', 'error');
                return;
            }
            
            try {
                // Convert image to base64 for storage
                const base64Image = await this.fileToBase64(file);
                
                // Create image object
                const imageData = {
                    id: Date.now(),
                    title: title || 'Gambar Tanpa Judul',
                    description: description || 'Tidak ada deskripsi',
                    image: base64Image,
                    filename: file.name,
                    size: file.size,
                    uploadDate: new Date().toISOString()
                };
                
                // Save to localStorage
                this.saveImageToStorage(imageData);
                
                // Add to gallery
                this.addImageToGallery(imageData);
                
                // Clear form
                this.clearUploadForm();
                
                // Show success message
                this.showToast('Gambar berhasil diupload!', 'success');
                
                // Scroll to gallery
                setTimeout(() => {
                    if (this.galleryGrid) {
                        this.galleryGrid.scrollIntoView({ behavior: 'smooth' });
                    }
                }, 500);
                
            } catch (error) {
                console.error('Upload error:', error);
                this.showToast('Gagal mengupload gambar!', 'error');
            }
        }
        
        fileToBase64(file) {
            return new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.readAsDataURL(file);
                reader.onload = () => resolve(reader.result);
                reader.onerror = error => reject(error);
            });
        }
        
        saveImageToStorage(imageData) {
            let galleryImages = JSON.parse(localStorage.getItem('galleryImages') || '[]');
            galleryImages.unshift(imageData); // Add to beginning
            localStorage.setItem('galleryImages', JSON.stringify(galleryImages));
        }
        
        loadGalleryImages() {
            const galleryImages = JSON.parse(localStorage.getItem('galleryImages') || '[]');
            
            // Clear existing gallery
            if (this.galleryGrid) {
                this.galleryGrid.innerHTML = '';
            }
            
            // Add default images if gallery is empty
            if (galleryImages.length === 0) {
                this.addDefaultImages();
            } else {
                // Load saved images
                galleryImages.forEach(image => {
                    this.addImageToGallery(image);
                });
            }
            
            this.checkEmptyState();
        }
        
        addDefaultImages() {
            const defaultImages = [
                {
                    id: 1,
                    title: 'Sesi Pemrograman Web',
                    description: 'Belajar HTML, CSS, dan JavaScript bersama mentor',
                    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                },
                {
                    id: 2,
                    title: 'Diskusi Kelompok Projek',
                    description: 'Kolaborasi dalam menyelesaikan proyek akhir semester',
                    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                },
                {
                    id: 3,
                    title: 'Workshop Teknologi Terbaru',
                    description: 'Memahami perkembangan teknologi terkini',
                    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                },
                {
                    id: 4,
                    title: 'Presentasi Projek Akhir',
                    description: 'Presentasi hasil karya di depan penguji',
                    image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                },
                {
                    id: 5,
                    title: 'Pameran Karya Inovasi',
                    description: 'Menampilkan berbagai aplikasi dan sistem yang dibuat',
                    image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                },
                {
                    id: 6,
                    title: 'Kelas Bersama Guru',
                    description: 'Sesi pembelajaran interaktif dengan guru bidang studi',
                    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
                }
            ];
            
            defaultImages.forEach(image => {
                this.addImageToGallery(image);
            });
        }
        
        addImageToGallery(imageData) {
            if (!this.galleryGrid) return;
            
            const galleryItem = document.createElement('div');
            galleryItem.className = 'gallery-item';
            galleryItem.dataset.id = imageData.id;
            galleryItem.dataset.date = imageData.uploadDate || Date.now();
            
            galleryItem.innerHTML = `
                <img src="${imageData.image}" alt="${imageData.title}" class="gallery-img">
                <div class="gallery-overlay">
                    <h3>${imageData.title}</h3>
                    <p>${imageData.description}</p>
                </div>
                <button class="delete-btn" onclick="galleryManager.deleteImage(${imageData.id})" title="Hapus gambar">
                    <i class="fas fa-trash"></i>
                </button>
            `;
            
            // Add click event to open modal
            galleryItem.addEventListener('click', (e) => {
                if (!e.target.closest('.delete-btn')) {
                    this.openImageModal(imageData);
                }
            });
            
            // Add animation
            galleryItem.style.opacity = '0';
            galleryItem.style.transform = 'translateY(20px)';
            
            this.galleryGrid.prepend(galleryItem);
            
            // Animate in
            setTimeout(() => {
                galleryItem.style.transition = 'all 0.5s ease';
                galleryItem.style.opacity = '1';
                galleryItem.style.transform = 'translateY(0)';
            }, 50);
            
            this.checkEmptyState();
        }
        
        deleteImage(imageId) {
            if (!confirm('Apakah Anda yakin ingin menghapus gambar ini?')) {
                return;
            }
            
            // Remove from storage
            let galleryImages = JSON.parse(localStorage.getItem('galleryImages') || '[]');
            galleryImages = galleryImages.filter(img => img.id !== imageId);
            localStorage.setItem('galleryImages', JSON.stringify(galleryImages));
            
            // Remove from DOM
            const galleryItem = document.querySelector(`.gallery-item[data-id="${imageId}"]`);
            if (galleryItem) {
                galleryItem.style.transform = 'scale(0.8)';
                galleryItem.style.opacity = '0';
                
                setTimeout(() => {
                    galleryItem.remove();
                    this.checkEmptyState();
                    this.showToast('Gambar berhasil dihapus!', 'success');
                }, 300);
            }
        }
        
        clearAllImages() {
            if (confirm('Apakah Anda yakin ingin menghapus semua gambar? Tindakan ini tidak dapat dibatalkan.')) {
                localStorage.removeItem('galleryImages');
                if (this.galleryGrid) {
                    this.galleryGrid.innerHTML = '';
                }
                this.addDefaultImages();
                this.showToast('Semua gambar telah dihapus!', 'info');
            }
        }
        
        showClearAllConfirmation() {
            this.showToast('Fitur hapus semua sedang dikembangkan!', 'info');
        }
        
        openImageModal(imageData) {
            if (!this.galleryModal || !this.galleryModalImg || !this.galleryModalCaption) return;
            
            this.galleryModalImg.src = imageData.image;
            this.galleryModalCaption.textContent = `${imageData.title} - ${imageData.description}`;
            this.galleryModal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }
        
        clearUploadForm() {
            if (this.uploadForm) {
                this.uploadForm.reset();
            }
            if (this.imagePreview) {
                this.imagePreview.style.display = 'none';
            }
            if (this.previewImage) {
                this.previewImage.src = '';
            }
        }
        
        showToast(message, type = 'success') {
            if (!this.toast) return;
            
            this.toast.textContent = message;
            this.toast.className = `toast ${type}`;
            this.toast.classList.add('show');
            
            setTimeout(() => {
                this.toast.classList.remove('show');
            }, 3000);
        }
        
        checkEmptyState() {
            if (!this.emptyGallery || !this.galleryGrid) return;
            
            const hasImages = this.galleryGrid.children.length > 0;
            
            if (hasImages) {
                this.emptyGallery.style.display = 'none';
                this.galleryGrid.style.display = 'grid';
            } else {
                this.emptyGallery.style.display = 'block';
                this.galleryGrid.style.display = 'none';
            }
        }
        
        formatFileSize(bytes) {
            if (bytes === 0) return '0 Bytes';
            
            const k = 1024;
            const sizes = ['Bytes', 'KB', 'MB', 'GB'];
            const i = Math.floor(Math.log(bytes) / Math.log(k));
            
            return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
        }
        
        showAllImages() {
            if (!this.galleryGrid) return;
            
            const items = Array.from(this.galleryGrid.children);
            items.forEach(item => {
                item.style.display = 'block';
            });
            this.showToast('Menampilkan semua gambar', 'info');
        }
        
        filterRecentImages() {
            if (!this.galleryGrid) return;
            
            const items = Array.from(this.galleryGrid.children);
            const now = Date.now();
            const oneMonthAgo = now - (30 * 24 * 60 * 60 * 1000);
            
            items.forEach(item => {
                const itemDate = parseInt(item.dataset.date);
                if (itemDate > oneMonthAgo) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
            this.showToast('Menampilkan gambar dalam 30 hari terakhir', 'info');
        }
    }

    // Initialize Gallery Manager
    const galleryManager = new GalleryManager();

    // Global functions for buttons
    window.clearUploadForm = function() {
        galleryManager.clearUploadForm();
    }

    window.clearAllImages = function() {
        galleryManager.clearAllImages();
    }

    window.showAllImages = function() {
        galleryManager.showAllImages();
    }

    window.filterRecentImages = function() {
        galleryManager.filterRecentImages();
    }

    window.loadGalleryImages = function() {
        galleryManager.loadGalleryImages();
    }

    window.uploadMemberImage = uploadMemberImage;
    window.removeMemberImage = removeMemberImage;
    window.showBiodata = showBiodata;
    window.openUploadModal = openUploadModal;

    // Initialize particles
    createParticles();

    // Add some interactive effects to gallery items
    document.addEventListener('mouseover', function(e) {
        if (e.target.closest('.gallery-item')) {
            const item = e.target.closest('.gallery-item');
            if (!item.classList.contains('hovering')) {
                item.classList.add('hovering');
            }
        }
    });

    document.addEventListener('mouseout', function(e) {
        if (e.target.closest('.gallery-item')) {
            const item = e.target.closest('.gallery-item');
            item.classList.remove('hovering');
        }
    });

    // Parallax effect on scroll
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });

    // Add typing animation to hero text
    const typingText = document.querySelector('.typing-text');
    if (typingText) {
        setTimeout(() => {
            typingText.style.borderRight = 'none';
        }, 3500);
    }
