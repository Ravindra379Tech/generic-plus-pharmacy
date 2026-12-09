/**
 * GENERIC PLUS PHARMACY - Interactive Website JavaScript
 * Location: Pragathi Nagar, Hyderabad
 * Phone: 9705297287
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Drawer Navigation
  const mobileToggle = document.getElementById('mobileToggle');
  const drawerClose = document.getElementById('drawerClose');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  function openDrawer() {
    mobileDrawer.classList.add('open');
    drawerBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    mobileDrawer.classList.remove('open');
    drawerBackdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (mobileToggle) {
    mobileToggle.addEventListener('click', openDrawer);
  }

  if (drawerClose) {
    drawerClose.addEventListener('click', closeDrawer);
  }

  if (drawerBackdrop) {
    drawerBackdrop.addEventListener('click', closeDrawer);
  }

  drawerLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  // 2. Sticky Header & Back To Top on Scroll
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Navbar shadow
    if (scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Back to top button visibility
    if (scrollY > 400) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // 3. Active Nav Link Highlighting via Intersection Observer
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -70% 0px',
    threshold: 0
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => sectionObserver.observe(section));

  // 4. FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    questionBtn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all items
      faqItems.forEach(i => {
        i.classList.remove('active');
        i.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });

      // Toggle current item
      if (!isActive) {
        item.classList.add('active');
        questionBtn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // 5. WhatsApp Quick Medicine Inquiry Form
  const whatsappForm = document.getElementById('whatsappInquiryForm');

  if (whatsappForm) {
    whatsappForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('customerName');
      const medicineInput = document.getElementById('medicineDetails');
      const genericOpt = document.getElementById('askGenericOpt');

      const name = nameInput ? nameInput.value.trim() : '';
      const medicines = medicineInput ? medicineInput.value.trim() : '';
      const wantsGeneric = genericOpt ? genericOpt.checked : true;

      if (!medicines) {
        showToast('Please enter your medicine details or questions.');
        return;
      }

      // Format clean message for WhatsApp
      let message = `*Generic Plus Pharmacy - Medicine Inquiry*\n\n`;
      if (name) {
        message += `👤 *Customer Name:* ${name}\n`;
      }
      message += `💊 *Requirement / Medicines:* \n${medicines}\n\n`;
      if (wantsGeneric) {
        message += `✅ *Note:* Please check for affordable generic equivalent options.\n`;
      }
      message += `📍 *Store Location:* Pragathi Nagar, Hyderabad`;

      const pharmacyPhone = '919705297287';
      const encodedMsg = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/${pharmacyPhone}?text=${encodedMsg}`;

      window.open(whatsappUrl, '_blank');
      showToast('Opening WhatsApp with your inquiry...');
    });
  }

  // 5B. Blood Sample Test Home Pickup Booking Form
  const bloodPickupForm = document.getElementById('bloodPickupForm');

  if (bloodPickupForm) {
    bloodPickupForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const patientName = document.getElementById('patientName') ? document.getElementById('patientName').value.trim() : '';
      const pickupAddress = document.getElementById('pickupAddress') ? document.getElementById('pickupAddress').value.trim() : '';
      const testsRequired = document.getElementById('testsRequired') ? document.getElementById('testsRequired').value.trim() : '';
      const preferredTime = document.getElementById('preferredTime') ? document.getElementById('preferredTime').value : '';

      if (!patientName || !pickupAddress || !testsRequired) {
        showToast('Please fill in patient name, address, and required tests.');
        return;
      }

      // Format clean message for WhatsApp
      let message = `*Generic Plus Pharmacy - Blood Test Home Pickup Request*\n\n`;
      message += `🩸 *Diagnostic Service Booking*\n`;
      message += `👤 *Patient Name:* ${patientName}\n`;
      message += `📍 *Pickup Address:* ${pickupAddress}\n`;
      message += `🔬 *Tests / Health Package:* \n${testsRequired}\n`;
      if (preferredTime) {
        message += `⏰ *Preferred Slot:* ${preferredTime}\n`;
      }
      message += `\n_Please confirm phlebotomist visit availability for Pragathi Nagar._`;

      const pharmacyPhone = '919705297287';
      const encodedMsg = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/${pharmacyPhone}?text=${encodedMsg}`;

      window.open(whatsappUrl, '_blank');
      showToast('Opening WhatsApp to book Blood Test Home Pickup...');
    });
  }

  // 6. Copy Address to Clipboard
  const copyAddressBtn = document.getElementById('copyAddressBtn');
  const copyBtnText = document.getElementById('copyBtnText');

  const fullAddress = 'Generic Plus Pharmacy, H.no 7-160/P/64/A/2/1, Plot No. 64, Vasavi Enclave, Sai Nagar Rd, Pragathi Nagar, Hyderabad, Telangana 500090';

  if (copyAddressBtn) {
    copyAddressBtn.addEventListener('click', async () => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(fullAddress);
        } else {
          // Fallback for non-https / older browsers
          const textArea = document.createElement('textarea');
          textArea.value = fullAddress;
          textArea.style.position = 'fixed';
          textArea.style.left = '-999999px';
          document.body.appendChild(textArea);
          textArea.focus();
          textArea.select();
          document.execCommand('copy');
          textArea.remove();
        }

        if (copyBtnText) copyBtnText.textContent = 'Address Copied!';
        showToast('Pharmacy address copied to clipboard!');

        setTimeout(() => {
          if (copyBtnText) copyBtnText.textContent = 'Copy Address';
        }, 3000);
      } catch (err) {
        showToast('Address: Plot 64, Vasavi Enclave, Pragathi Nagar, HYD');
      }
    });
  }

  // 7. Toast Notification Utility
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toastMessage');
  let toastTimer;

  function showToast(message) {
    if (!toast) return;
    if (toastMessage) toastMessage.textContent = message;

    toast.classList.add('show');

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  }

  // 8. Auto-update Current Year
  const yearSpan = document.getElementById('currentYear');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // 9. Interactive Generic Medicine Savings Calculator
  const spendSlider = document.getElementById('monthlySpendSlider');
  const sliderValDisplay = document.getElementById('sliderValDisplay');
  const calcBrandCost = document.getElementById('calcBrandCost');
  const calcGenericCost = document.getElementById('calcGenericCost');
  const calcMonthlySave = document.getElementById('calcMonthlySave');
  const calcYearlySave = document.getElementById('calcYearlySave');
  const calcWhatsAppBtn = document.getElementById('calcWhatsAppBtn');

  if (spendSlider) {
    function updateSavings(spend) {
      const brand = parseInt(spend, 10);
      // Average 70% savings on generic molecules
      const generic = Math.round(brand * 0.30);
      const monthlySavings = brand - generic;
      const yearlySavings = monthlySavings * 12;

      if (sliderValDisplay) sliderValDisplay.textContent = `₹${brand.toLocaleString('en-IN')}`;
      if (calcBrandCost) calcBrandCost.textContent = `₹${brand.toLocaleString('en-IN')}`;
      if (calcGenericCost) calcGenericCost.textContent = `₹${generic.toLocaleString('en-IN')}`;
      if (calcMonthlySave) calcMonthlySave.textContent = `₹${monthlySavings.toLocaleString('en-IN')}`;
      if (calcYearlySave) calcYearlySave.textContent = `Save approx ₹${yearlySavings.toLocaleString('en-IN')} every year!`;

      if (calcWhatsAppBtn) {
        const text = encodeURIComponent(`Hello Generic Plus Pharmacy, I spend approx ₹${brand.toLocaleString('en-IN')} on medicines monthly and would like to know how much I can save with quality generic medicines.`);
        calcWhatsAppBtn.href = `https://wa.me/919705297287?text=${text}`;
      }
    }

    spendSlider.addEventListener('input', (e) => {
      updateSavings(e.target.value);
    });

    // Initialize with default
    updateSavings(spendSlider.value);
  }

  // 10. Generic Medicine Category Filter
  const filterBtns = document.querySelectorAll('.med-filter-btn');
  const medCards = document.querySelectorAll('.med-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      medCards.forEach(card => {
        if (filterValue === 'all' || card.getAttribute('data-cat') === filterValue) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
});
