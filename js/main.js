
    /* =============================================
       CONFIG - BUSINESS CONTACT DETAILS AND PRODUCT DATA
    ============================================= */
    // Verify these business contact details before publishing.
    const PHONE = '+94771234567'; // Replace if this is not the correct EUVORA contact number.
    const WHATSAPP_NUMBER = '94771234567'; // International format, digits only; verify before launch.
    const WHATSAPP_BASE = 'https://wa.me/message/SXQGOHOH7ITPB1';

    const PRODUCTS = [
      { name: 'Corporate Executive Set', price: 'LKR 15,500', desc: 'The ultimate corporate gift. Includes a premium navy blue thermal flask, a textured hardcover notebook, a luxury pen, and a matching accessory case. Beautifully presented in our signature EUVORA gift box — perfect for executive clients and VIP partners.', img: 'https://drive.google.com/thumbnail?id=1sc8ygaOSR5IP28lVh74uvZ89zX8UgVFb&sz=w1200', category: 'executive', features: ['Thermal Flask', 'Hardcover Notebook', 'Luxury Pen', 'Accessory Case', 'Gift Box Included'] },
      { name: 'Elite Business Kit', price: 'LKR 18,900', desc: 'A sophisticated two-tier gift set featuring a notebook, flask, mug, keyring, and pen. Crafted for professionals who appreciate fine details. Custom branding options available for bulk corporate orders — perfect for onboarding kits and team appreciation.', img: 'https://drive.google.com/thumbnail?id=1WiCdQBhjRNDm_PaHqN1Wma0MA911MAjb&sz=w1200', category: 'business', features: ['Notebook', 'Thermal Flask', 'Ceramic Mug', 'Metal Keyring', 'Luxury Pen', 'Custom Branding'] },
      { name: 'Signature Notebook Set', price: 'LKR 9,750', desc: 'A refined, minimalist gift box containing a premium leather-bound notebook, a sleek metal pen, and a matching thermos. Ideal for corporate onboarding, employee appreciation, or business anniversaries. Elegant, practical, and memorable.', img: 'https://drive.google.com/thumbnail?id=1KZTUBuJGa6FDvILSPrz_D_8WDnZojm9Z&sz=w1200', category: 'executive', features: ['Leather-Bound Notebook', 'Metal Pen', 'Matching Thermos', 'Minimalist Packaging'] },
      { name: 'Prestige Gift Box', price: 'LKR 22,000', desc: 'Our flagship corporate hamper. This elegant navy and gold box set includes a premium flask, notebook, pen, and a beautifully packaged gift bag. The epitome of professional gifting — for the clients and partners who deserve the very best.', img: 'https://drive.google.com/thumbnail?id=1UJ4AIGNokbd6fsuwQmi3HYgIugwNhGqn&sz=w1200', category: 'hamper', features: ['Premium Flask', 'Notebook', 'Luxury Pen', 'Gift Bag', 'Navy & Gold Packaging'] },
      { name: 'Executive Travel Set', price: 'LKR 14,200', desc: 'A sleek travel companion set featuring a vacuum-insulated flask, a compact notebook, and a precision pen. Perfect for the executive on the move.', img: 'https://drive.google.com/thumbnail?id=1CmHbCHlTmhBBE9zfj9mQLSd1WxwsLs3A&sz=w1200', category: 'executive', features: ['Vacuum Flask', 'Compact Notebook', 'Precision Pen', 'Travel Pouch'] },
      { name: 'Signature Desk Set', price: 'LKR 11,500', desc: 'Elevate your workspace with this elegant desk set. Includes a premium notebook, a luxury pen, and a stylish desk accessory. Ideal for professionals who value organization and style.', img: 'https://drive.google.com/thumbnail?id=1dLnGTUguBxlSs4o3we-_7-quq3Dl4KE7&sz=w1200', category: 'business', features: ['Premium Notebook', 'Luxury Pen', 'Desk Accessory', 'Gift Box'] },
      { name: 'Classic Gift Set', price: 'LKR 8,900', desc: 'A timeless gift set featuring a high-quality notebook, a sleek pen, and a matching thermos. Perfect for any occasion — from corporate gifts to personal milestones.', img: 'https://drive.google.com/thumbnail?id=1xeBb63hycZVDzk7R_UAHfk5nht1phO8t&sz=w1200', category: 'executive', features: ['Notebook', 'Sleek Pen', 'Matching Thermos', 'Classic Packaging'] },
      { name: 'Premium Onboarding Kit', price: 'LKR 16,800', desc: 'Make your new hires feel valued from day one. This comprehensive kit includes a notebook, flask, pen, keyring, and a branded mug. Custom branding available.', img: 'https://drive.google.com/thumbnail?id=1tqtxa3sXmMdKDztGd-X28N6jxu2qqo36&sz=w1200', category: 'onboarding', features: ['Notebook', 'Flask', 'Pen', 'Keyring', 'Branded Mug', 'Custom Branding'] },
      { name: 'Luxury Gift Collection', price: 'LKR 19,500', desc: 'Our most popular luxury set. Includes a premium flask, a leather-bound notebook, a luxury pen, and a matching accessory case. Beautifully presented in our signature gift box.', img: 'https://drive.google.com/thumbnail?id=1M87TAc8Ms84ew6gtaoQU8BkCK7iE6giB&sz=w1200', category: 'hamper', features: ['Premium Flask', 'Leather Notebook', 'Luxury Pen', 'Accessory Case', 'Signature Gift Box'] },
      { name: 'Bespoke Corporate Hamper', price: 'LKR 24,500', desc: 'Fully customizable corporate hamper. Choose from our premium selection of flasks, notebooks, pens, and accessories. Perfect for bulk corporate orders and VIP client gifts.', img: 'https://drive.google.com/thumbnail?id=1ZjnIlH1u2t-Buscsq-EZaLZGfg7F3G4z&sz=w1200', category: 'hamper', features: ['Fully Customizable', 'Premium Flask', 'Notebook', 'Luxury Pen', 'Bespoke Packaging'] }
    ];

    /* =============================================
       CUSTOM CURSOR
    ============================================= */
    const cursor = document.querySelector('.cursor');
    const cursorRing = document.querySelector('.cursor-ring');

    if (cursor && cursorRing && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      document.addEventListener('mousemove', (e) => { cursor.style.left = e.clientX + 'px'; cursor.style.top = e.clientY + 'px'; cursorRing.style.left = e.clientX + 'px'; cursorRing.style.top = e.clientY + 'px'; });
    }

    document.querySelectorAll('a, button, .product-card, .bento-item, .channel-link, .gift-card, .visual-frame').forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.classList.add('hover');
        cursorRing.classList.add('hover');
      });
      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('hover');
        cursorRing.classList.remove('hover');
      });
    });

    /* =============================================
       3D TILT EFFECT
    ============================================= */
    function applyTilt(element, intensity = 10) {
      element.addEventListener('mousemove', (e) => {
        const rect = element.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -intensity;
        const rotateY = ((x - centerX) / centerX) * intensity;
        element.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
      });
      element.addEventListener('mouseleave', () => {
        element.style.transform = 'rotateX(0) rotateY(0) scale(1)';
      });
    }

    // Apply to hero visual
    const heroTilt = document.getElementById('heroTilt');
    if (heroTilt) applyTilt(heroTilt, 8);

    // Apply to product cards after they're created
    function applyTiltToCards() {
      document.querySelectorAll('.product-card').forEach(card => applyTilt(card, 5));
    }

    /* =============================================
       BACKGROUND SLIDESHOW
    ============================================= */
    const bgSlides = document.querySelectorAll('.bg-slide');
    let bgIndex = 0;
    function rotateBg() {
      if (!bgSlides.length) return;
      bgSlides[bgIndex]?.classList.remove('active');
      bgIndex = (bgIndex + 1) % bgSlides.length;
      bgSlides[bgIndex]?.classList.add('active');
    }
    if (bgSlides.length > 1) setInterval(rotateBg, 7000);

    /* =============================================
       PRELOADER
    ============================================= */
    window.addEventListener('load', () => {
      setTimeout(() => {
        document.getElementById('preloader').classList.add('hidden');
        initReveal();
      }, 800);
    });

    /* =============================================
       HEADER SCROLL
    ============================================= */
    const header = document.getElementById('siteHeader');
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 60);
    });

    /* =============================================
       MOBILE MENU
    ============================================= */
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    hamburger?.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu?.classList.toggle('open');
    });
    navMenu?.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('open');
      });
    });

    /* =============================================
       PRODUCT SCROLLER
    ============================================= */
    const scroller = document.getElementById('productScroller');
    let activeCategory = 'all';
    let searchTerm = '';
    function renderProducts() {
      if (!scroller) return;
      const filtered = PRODUCTS.map((product, index) => ({ product, index }))
        .filter(({ product }) => (activeCategory === 'all' || product.category === activeCategory))
        .filter(({ product }) => `${product.name} ${product.desc} ${product.features.join(' ')}`.toLowerCase().includes(searchTerm));
      scroller.innerHTML = '';
      if (!filtered.length) {
        scroller.innerHTML = '<div class="product-empty">No matching gifts found. Try another search or category.</div>';
        return;
      }
      filtered.forEach(({ product: p, index }) => {
        const card = document.createElement('article');
        card.className = 'product-card';
        card.tabIndex = 0;
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `View details for ${p.name}`);
        card.innerHTML = `
          <div class="product-img-wrap"><span class="product-index">${String(index + 1).padStart(2, '0')}</span>
            <img src="${p.img}" alt="${p.name}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='assets/images/product-placeholder.svg';">
          </div>
          <div class="product-info"><h3>${p.name}</h3><div class="price">${p.price}</div>
            <p>${p.desc.substring(0, 105)}...</p><div class="product-cta"><i class="fas fa-plus"></i> View Details</div></div>`;
        card.addEventListener('click', () => openModal(index));
        card.addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openModal(index); } });
        scroller.appendChild(card);
      });
    }
    document.getElementById('categoryFilters')?.addEventListener('click', (event) => {
      const button = event.target.closest('[data-category]');
      if (!button) return;
      activeCategory = button.dataset.category;
      document.querySelectorAll('.filter-btn').forEach((item) => item.classList.toggle('active', item === button));
      renderProducts();
    });
    document.getElementById('productSearch')?.addEventListener('input', (event) => {
      searchTerm = event.target.value.trim().toLowerCase();
      renderProducts();
    });
    renderProducts();

    /* =============================================
       REVEAL ON SCROLL
    ============================================= */
    function initReveal() {
      const els = document.querySelectorAll('.reveal');
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            setTimeout(() => { entry.target.classList.add('visible'); }, i * 80);
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
      els.forEach(el => obs.observe(el));
    }

    /* =============================================
       DELIVERY READ MORE
    ============================================= */
    const readMoreBtn = document.getElementById('readMoreBtn');
    const deliveryMore = document.getElementById('deliveryMore');
    const readMoreIcon = document.getElementById('readMoreIcon');
    readMoreBtn?.addEventListener('click', () => {
      const isOpen = deliveryMore.classList.toggle('open');
      readMoreIcon.className = isOpen ? 'fas fa-chevron-up' : 'fas fa-chevron-down';
      readMoreBtn.innerHTML = isOpen ? 'Read Less <i class="fas fa-chevron-up"></i>' : 'Read More <i class="fas fa-chevron-down"></i>';
    });

    /* =============================================
       PRODUCT MODAL & WHATSAPP AUTO-MESSAGE
    ============================================= */
    const modal = document.getElementById('productModal');
    const modalClose = document.getElementById('modalClose');
    const modalImg = document.getElementById('modalImg');
    const modalTitle = document.getElementById('modalTitle');
    const modalPrice = document.getElementById('modalPrice');
    const modalDesc = document.getElementById('modalDesc');
    const modalFeatures = document.getElementById('modalFeatures');
    const modalQr = document.getElementById('modalQr');
    let qrInstance = null;

    function openModal(index) {
      const p = PRODUCTS[index];
      if (!p) return;
      modalImg.src = p.img;
      modalImg.onerror = function() { this.onerror = null; this.src = 'assets/images/product-placeholder.svg'; };
      modalTitle.textContent = p.name;
      modalPrice.textContent = p.price;
      modalDesc.textContent = p.desc;
      modalFeatures.innerHTML = p.features.map(f => `<span>${f}</span>`).join('');

      const autoMessage = `Hello EUVORA.LK! I'm interested in the *${p.name}* (${p.price}). Could you please provide more details and availability?`;
      const encodedMsg = encodeURIComponent(autoMessage);
      const waLinkWithMsg = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMsg}`;

      document.getElementById('modalCallBtn').href = `tel:${PHONE}`;
      document.getElementById('modalWaBtn').href = waLinkWithMsg;

      if (qrInstance) {
        modalQr.innerHTML = '';
        qrInstance = null;
      }
      if (window.QRCode) qrInstance = new QRCode(modalQr, {
        text: waLinkWithMsg,
        width: 80,
        height: 80,
        colorDark: '#050a14',
        colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel.H
      });

      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closeModal() {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }

    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
    });

    /* =============================================
       CONTACT QR
    ============================================= */
    const contactQr = document.getElementById('contactQr');
    if (contactQr) {
      if (window.QRCode) new QRCode(contactQr, {
        text: WHATSAPP_BASE,
        width: 160,
        height: 160,
        colorDark: '#050a14',
        colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel.H
      });
    }
  

    /* CORPORATE ENQUIRY: opens WhatsApp; no data is stored by this static site. */
    const corporateForm = document.getElementById('corporateEnquiryForm');
    corporateForm?.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!corporateForm.reportValidity()) return;
      const data = new FormData(corporateForm);
      const fields = [
        '*EUVORA Corporate Enquiry*',
        `Company: ${data.get('company')}`,
        `Contact: ${data.get('contact')}`,
        `Email: ${data.get('email') || 'Not provided'}`,
        `Phone: ${data.get('phone')}`,
        `Requirement: ${data.get('type')}`,
        `Quantity: ${data.get('quantity')}`,
        `Branding: ${data.get('branding') || 'Not specified'}`,
        `Expected delivery: ${data.get('deliveryDate') || 'Not specified'}`,
        `Location: ${data.get('location') || 'Not specified'}`,
        `Additional details: ${data.get('message') || 'None'}`
      ];
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(fields.join('\n'))}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    });

    /* Accessible FAQ accordion */
    document.querySelectorAll('.faq-question').forEach((button) => {
      button.addEventListener('click', () => {
        const item = button.closest('.faq-item');
        const willOpen = !item.classList.contains('open');
        item.classList.toggle('open', willOpen);
        button.setAttribute('aria-expanded', String(willOpen));
      });
    });

    /* Dynamic footer year */
    const yearNode = document.getElementById('currentYear');
    if (yearNode) yearNode.textContent = new Date().getFullYear();
