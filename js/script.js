/**
 * Harsh Visuals - Main JavaScript File
 * Handles navigation, smooth scrolling, mobile menu, and form interactions
 * Minimal, elegant interactions matching the visiting card design
 */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================
    // Mobile Navigation Toggle
    // ============================================
    
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Toggle mobile menu
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        const isClickInsideNav = navMenu.contains(event.target) || navToggle.contains(event.target);
        if (!isClickInsideNav && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
    });
    
    // ============================================
    // Smooth Scrolling for Navigation Links
    // ============================================
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#"
            if (href === '#') {
                return;
            }
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                
                // Calculate offset for fixed navbar
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = target.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ============================================
    // Navbar Background on Scroll
    // ============================================
    
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        // Add/remove scrolled class based on scroll position
        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // ============================================
    // Fade-in Animation on Scroll
    // ============================================
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe all sections for fade-in effect
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.classList.add('fade-in');
        observer.observe(section);
    });
    
    // ============================================
    // Contact Form Handling (UI Only)
    // ============================================
    
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                message: document.getElementById('message').value
            };
            
            // Simple validation
            if (!formData.name || !formData.email || !formData.message) {
                alert('Please fill in all required fields.');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(formData.email)) {
                alert('Please enter a valid email address.');
                return;
            }
            
            // Since there's no backend, show a success message
            // In a real implementation, this would send data to a server
            alert('Thank you for your message! I will get back to you soon.\n\n' +
                  'Note: This is a demo form. In production, this would send your message via email.');
            
            // Reset form
            contactForm.reset();
            
            // Optional: You could open email client with pre-filled data
            // const mailtoLink = `mailto:info@harshvisuals.com?subject=Contact from ${formData.name}&body=${encodeURIComponent(formData.message)}`;
            // window.location.href = mailtoLink;
        });
    }
    
    // ============================================
    // Active Navigation Link Highlighting
    // ============================================
    
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const navbarHeight = navbar.offsetHeight;
            
            if (window.pageYOffset >= (sectionTop - navbarHeight - 100)) {
                currentSection = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }
    
    // Update active link on scroll
    window.addEventListener('scroll', updateActiveNavLink);
    
    // ============================================
    // Dynamically Load All Images from images folder
    // ============================================
    
    const galleryGrid = document.getElementById('galleryGrid');
    let images = [];
    let galleryItems = [];
    
    // Load images from images-list.json (auto-generated)
    async function loadImagesDynamically() {
        try {
            // Try to load from images-list.json first (auto-generated file)
            const response = await fetch('images-list.json');
            if (response.ok) {
                const imageList = await response.json();
                if (Array.isArray(imageList) && imageList.length > 0) {
                    images = imageList.map(filename => ({
                        src: `images/${filename}`,
                        alt: filename.replace(/\.[^/.]+$/, ''),
                        caption: ''
                    }));
                    renderGallery();
                    return;
                }
            }
        } catch (error) {
            console.log('images-list.json not found, will auto-detect...');
        }
        
        // Auto-detect images by trying to load them
        await autoDetectImages();
    }
    
    // Auto-detect images by attempting to load them
    async function autoDetectImages() {
        images = [];
        const imageExtensions = ['.jpg', '.jpeg', '.png', '.webp', '.gif'];
        
        // Get list of potential images to try
        // We'll try common patterns and also check if images-list.json exists
        const potentialImages = [];
        
        // Try numbered images: 1.jpg, 2.jpg, etc. (up to 200)
        for (let i = 1; i <= 200; i++) {
            for (const ext of imageExtensions) {
                potentialImages.push(`${i}${ext}`);
                potentialImages.push(`img-${i}${ext}`);
                potentialImages.push(`image-${i}${ext}`);
                potentialImages.push(`photo-${i}${ext}`);
            }
        }
        
        // Also try images that might exist (common naming patterns)
        const commonNames = [
            '_uhdarchitecture137.jpg', '_uhdflowers116.jpg', '_uhdflowers14.jpg',
            '_uhdflowers15.jpg', '_uhdmacro113.jpg', '_uhdmotors142.jpg',
            '_uhdmotors91.jpg', '_uhdnature265.jpg', '_uhdspace5.jpg'
        ];
        
        commonNames.forEach(name => {
            if (!potentialImages.includes(name)) {
                potentialImages.push(name);
            }
        });
        
        // Try to load each image
        console.log('Auto-detecting images...');
        const loadPromises = potentialImages.map(filename => 
            checkImageExists(`images/${filename}`).then(exists => {
                if (exists) {
                    return filename;
                }
                return null;
            })
        );
        
        const results = await Promise.all(loadPromises);
        const foundImages = results.filter(Boolean);
        
        if (foundImages.length > 0) {
            images = foundImages.map(filename => ({
                src: `images/${filename}`,
                alt: filename.replace(/\.[^/.]+$/, ''),
                caption: ''
            }));
            
            // Save the list for future use
            saveImageList(foundImages);
            renderGallery();
        } else {
            showNoImagesMessage();
        }
    }
    
    // Check if an image exists
    function checkImageExists(url) {
        return new Promise((resolve) => {
            const img = new Image();
            let resolved = false;
            
            img.onload = () => {
                if (!resolved) {
                    resolved = true;
                    resolve(true);
                }
            };
            
            img.onerror = () => {
                if (!resolved) {
                    resolved = true;
                    resolve(false);
                }
            };
            
            img.src = url;
            
            // Timeout after 1 second
            setTimeout(() => {
                if (!resolved) {
                    resolved = true;
                    resolve(false);
                }
            }, 1000);
        });
    }
    
    // Save image list to a file (this would need a backend, but we'll create a generator script)
    function saveImageList(imageList) {
        // In a real scenario, this would save to images-list.json
        // For now, we'll just log it so user can create the file
        console.log('Found images:', imageList);
        console.log('To auto-load these images, create images-list.json with this content:');
        console.log(JSON.stringify(imageList, null, 2));
    }
    
    // Show message when no images found
    function showNoImagesMessage() {
        galleryGrid.innerHTML = `
            <div class="gallery-loading" style="grid-column: 1 / -1;">
                <i class="fas fa-images"></i>
                <p>No images found in the images folder.</p>
                <p style="margin-top: 1rem; font-size: 0.9rem; color: var(--color-grey-medium);">
                    Add images to the <code>images</code> folder and refresh the page.
                </p>
                <p style="margin-top: 0.5rem; font-size: 0.85rem; color: var(--color-grey-medium);">
                    Or run <code>node update-images.js</code> to auto-generate the image list.
                </p>
            </div>
        `;
    }
    
    // Detect images by trying common filenames and patterns
    async function detectImagesFromFolder() {
        images = [];
        const imageExtensions = ['.jpg', '.jpeg', '.png', '.webp', '.gif'];
        const commonPrefixes = ['', 'img', 'image', 'photo', 'pic', 'picture'];
        const maxAttempts = 200; // Maximum number of images to try
        
        // Try to load images sequentially
        let foundCount = 0;
        let attemptCount = 0;
        
        // Try numbered patterns: 1.jpg, 2.jpg, etc.
        for (let i = 1; i <= 100 && foundCount < maxAttempts; i++) {
            for (const ext of imageExtensions) {
                const filename = `images/${i}${ext}`;
                if (await imageExists(filename)) {
                    images.push({
                        src: filename,
                        alt: `Image ${i}`,
                        caption: ''
                    });
                    foundCount++;
                }
                attemptCount++;
            }
        }
        
        // Try common prefixes with numbers
        for (const prefix of commonPrefixes) {
            for (let i = 1; i <= 50 && foundCount < maxAttempts; i++) {
                for (const ext of imageExtensions) {
                    const filename = prefix ? `images/${prefix}-${i}${ext}` : `images/${i}${ext}`;
                    if (await imageExists(filename)) {
                        // Check if already added
                        if (!images.find(img => img.src === filename)) {
                            images.push({
                                src: filename,
                                alt: `Image ${i}`,
                                caption: ''
                            });
                            foundCount++;
                        }
                    }
                    attemptCount++;
                }
            }
        }
        
        // If we found images, render them
        if (images.length > 0) {
            renderGallery();
        } else {
            // Try loading from a list of known images (from previous gallery.json)
            await loadKnownImages();
        }
    }
    
    // Check if an image exists by trying to load it
    function imageExists(url) {
        return new Promise((resolve) => {
            const img = new Image();
            img.onload = () => resolve(true);
            img.onerror = () => resolve(false);
            img.src = url;
            // Timeout after 2 seconds
            setTimeout(() => resolve(false), 2000);
        });
    }
    
    // Load known images from a simple text list or try common names
    async function loadKnownImages() {
        // Try to fetch a simple images.txt file with image names
        try {
            const response = await fetch('images/images.txt');
            if (response.ok) {
                const text = await response.text();
                const imageNames = text.split('\n')
                    .map(line => line.trim())
                    .filter(line => line && !line.startsWith('#'));
                
                for (const name of imageNames) {
                    const src = `images/${name}`;
                    if (await imageExists(src)) {
                        images.push({
                            src: src,
                            alt: name.replace(/\.[^/.]+$/, ''), // Remove extension
                            caption: ''
                        });
                    }
                }
                
                if (images.length > 0) {
                    renderGallery();
                    return;
                }
            }
        } catch (error) {
            // images.txt doesn't exist, continue
        }
        
        // Last resort: Show message to add images
        galleryGrid.innerHTML = `
            <div class="gallery-loading" style="grid-column: 1 / -1;">
                <i class="fas fa-images"></i>
                <p>No images found. Add images to the images folder.</p>
                <p style="margin-top: 1rem; font-size: 0.9rem; color: var(--color-grey-medium);">
                    Tip: Name your images as numbers (1.jpg, 2.jpg, etc.) or run generate-gallery.js once
                </p>
            </div>
        `;
    }
    
    // Render the gallery with detected images
    function renderGallery() {
        // Clear loading message
        galleryGrid.innerHTML = '';
        
        if (images.length === 0) {
            galleryGrid.innerHTML = `
                <div class="gallery-loading" style="grid-column: 1 / -1;">
                    <i class="fas fa-images"></i>
                    <p>No images found. Add images to the images folder.</p>
                </div>
            `;
            return;
        }
        
        // Create gallery items dynamically
        images.forEach((imageData, index) => {
            const galleryItem = document.createElement('div');
            galleryItem.className = 'gallery-item';
            galleryItem.innerHTML = `
                <img src="${imageData.src}" alt="${imageData.alt || 'Gallery Image'}" loading="lazy" onerror="this.parentElement.remove();">
                ${imageData.caption ? `<div class="gallery-overlay"><h3>${imageData.caption}</h3></div>` : ''}
            `;
            
            // Add click event to open lightbox
            galleryItem.addEventListener('click', function() {
                openLightbox(index);
            });
            
            galleryGrid.appendChild(galleryItem);
        });
        
        // Update galleryItems after DOM is updated
        setTimeout(() => {
            galleryItems = document.querySelectorAll('.gallery-item');
        }, 100);
    }
    
    // Load gallery on page load
    loadImagesDynamically();
    
    // ============================================
    // Lightbox Modal for Gallery Images
    // ============================================
    
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    
    let currentImageIndex = 0;
    
    // Open lightbox
    function openLightbox(index) {
        currentImageIndex = index;
        updateLightboxImage();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }
    
    // Close lightbox
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = ''; // Restore scrolling
    }
    
    // Update lightbox image
    function updateLightboxImage() {
        if (images[currentImageIndex]) {
            lightboxImage.src = images[currentImageIndex].src;
            lightboxImage.alt = images[currentImageIndex].alt;
            // No caption needed - leave it empty or show image number
            lightboxCaption.textContent = `${currentImageIndex + 1} / ${images.length}`;
        }
    }
    
    // Navigate to previous image
    function prevImage() {
        if (images.length === 0) return;
        currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
        updateLightboxImage();
    }
    
    // Navigate to next image
    function nextImage() {
        if (images.length === 0) return;
        currentImageIndex = (currentImageIndex + 1) % images.length;
        updateLightboxImage();
    }
    
    // Event listeners
    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }
    
    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', prevImage);
    }
    
    if (lightboxNext) {
        lightboxNext.addEventListener('click', nextImage);
    }
    
    // Close lightbox when clicking on background
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (!lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowLeft') {
            prevImage();
        } else if (e.key === 'ArrowRight') {
            nextImage();
        }
    });
    
    // ============================================
    // Gallery Image Lazy Loading Enhancement
    // ============================================
    
    // Check if browser supports Intersection Observer for lazy loading
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        observer.unobserve(img);
                    }
                }
            });
        });
        
        // Observe all gallery images
        const galleryImages = document.querySelectorAll('.gallery-item img[loading="lazy"]');
        galleryImages.forEach(img => {
            imageObserver.observe(img);
        });
    }
    
    // ============================================
    // Prevent Right-click on Images (Optional)
    // Uncomment if you want to protect images
    // ============================================
    
    // document.querySelectorAll('.gallery-item img').forEach(img => {
    //     img.addEventListener('contextmenu', function(e) {
    //         e.preventDefault();
    //     });
    // });
    
    // ============================================
    // Console Message
    // ============================================
    
    console.log('%cHarsh Visuals', 'font-size: 20px; font-weight: bold; color: #2c2c2c;');
    console.log('%cProfessional Photographer / Cinematographer', 'font-size: 12px; color: #5a5a5a;');
    console.log('%cWebsite loaded successfully!', 'font-size: 11px; color: #9a9a9a;');
    
});

