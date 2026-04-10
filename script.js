// script.js
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Sticky Header
    const header = document.getElementById('siteHeader');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
    });

    // 2. Mobile Menu Toggle
    const menuBtn = document.getElementById('mobileMenuBtn');
    const desktopMenu = document.getElementById('desktopMenu');
    if (menuBtn && desktopMenu) {
        menuBtn.addEventListener('click', () => {
            desktopMenu.classList.toggle('active');
        });
    }

    // 3. Newsletter Popup (5 seconds)
    const popup = document.getElementById('newsletterPopup');
    const closeBtn = document.getElementById('closePopup');
    
    if (popup && closeBtn) {
        if (!localStorage.getItem('viraha_popup_seen')) {
            setTimeout(() => {
                popup.classList.add('show');
            }, 5000);
        }

        closeBtn.addEventListener('click', () => {
            popup.classList.remove('show');
            localStorage.setItem('viraha_popup_seen', 'true');
        });

        document.getElementById('popupForm').addEventListener('submit', (e) => {
            e.preventDefault();
            popup.classList.remove('show');
            localStorage.setItem('viraha_popup_seen', 'true');
            alert('Thank you for subscribing! Use code VIRAHA10 at checkout.');
        });
    }

    // 4. Product Gallery Image Swap
    const mainImage = document.getElementById('mainImage');
    const thumbnails = document.querySelectorAll('.thumb-img');

    if (mainImage && thumbnails.length > 0) {
        thumbnails.forEach(thumb => {
            thumb.addEventListener('click', function() {
                // Update main image source
                mainImage.src = this.src;
                
                // Update active class
                thumbnails.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
            });
        });
    }

    // 5. Quantity Selector
    const qtyInput = document.getElementById('Quantity');
    const btnMinus = document.getElementById('qtyMinus');
    const btnPlus = document.getElementById('qtyPlus');

    if (qtyInput && btnMinus && btnPlus) {
        btnMinus.addEventListener('click', () => {
            let currentValue = parseInt(qtyInput.value);
            if (currentValue > 1) {
                qtyInput.value = currentValue - 1;
            }
        });

        btnPlus.addEventListener('click', () => {
            let currentValue = parseInt(qtyInput.value);
            qtyInput.value = currentValue + 1;
        });
    }

    // 6. Sticky Mobile Add To Cart Bar Visibility
    const stickyAtc = document.getElementById('mobileStickyAtc');
    const mainAtcForm = document.querySelector('.add-to-cart-form');

    if (stickyAtc && mainAtcForm) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting && window.innerWidth < 768) {
                    stickyAtc.classList.add('visible');
                } else {
                    stickyAtc.classList.remove('visible');
                }
            });
        }, { threshold: 0 });

        observer.observe(mainAtcForm);
    }

    // 7. Cart Counter Simulation
    let cartCount = 0;
    const cartIndicators = document.querySelectorAll('.cart-count');
    const addToCartBtns = document.querySelectorAll('.js-add-to-cart');

    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Get quantity if on product page, otherwise default 1
            let qtyToAdd = 1;
            if (qtyInput) {
                qtyToAdd = parseInt(qtyInput.value) || 1;
            }

            cartCount += qtyToAdd;
            cartIndicators.forEach(indicator => {
                indicator.textContent = cartCount;
                indicator.style.transform = 'scale(1.2)';
                setTimeout(() => {
                    indicator.style.transform = 'scale(1)';
                }, 200);
            });

            // Quick feedback
            const originalText = btn.textContent;
            btn.textContent = "ADDED!";
            setTimeout(() => {
                btn.textContent = originalText;
            }, 1500);
        });
    });

});