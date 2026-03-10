/* =========================================
   REVVD MOTO RENTALS — APP.JS
   ========================================= */

'use strict';

// ---- DATA ----
const MOTORCYCLES = [
  {
    id: 1, name: 'CBR 600RR', brand: 'Honda',
    type: 'sport', emoji: '🏍️',
    cc: '600cc', fuel: 'Gasoline', seats: 2,
    pricePerHour: 399, pricePerDay: 2499,
    desc: 'Track-born aggression meets street-legal thrill.',
  },
  {
    id: 2, name: 'Ninja ZX-6R', brand: 'Kawasaki',
    type: 'sport', emoji: '🏍️',
    cc: '636cc', fuel: 'Gasoline', seats: 2,
    pricePerHour: 449, pricePerDay: 2799,
    desc: 'Razor-sharp handling, born for the twisties.',
  },
  {
    id: 3, name: 'Fat Boy 114', brand: 'Harley-Davidson',
    type: 'cruiser', emoji: '🛵',
    cc: '1868cc', fuel: 'Gasoline', seats: 2,
    pricePerHour: 599, pricePerDay: 3799,
    desc: 'Chrome, rumble, and raw American soul.',
  },
  {
    id: 4, name: 'Vulcan S', brand: 'Kawasaki',
    type: 'cruiser', emoji: '🛵',
    cc: '649cc', fuel: 'Gasoline', seats: 2,
    pricePerHour: 350, pricePerDay: 2199,
    desc: 'Ergonomic cruiser comfort, built for long hauls.',
  },
  {
    id: 5, name: 'Africa Twin', brand: 'Honda',
    type: 'adventure', emoji: '🏕️',
    cc: '1084cc', fuel: 'Gasoline', seats: 2,
    pricePerHour: 499, pricePerDay: 3199,
    desc: 'Built for dirt roads, mountain passes, anywhere.',
  },
  {
    id: 6, name: 'R 1250 GS', brand: 'BMW',
    type: 'adventure', emoji: '🏕️',
    cc: '1254cc', fuel: 'Gasoline', seats: 2,
    pricePerHour: 699, pricePerDay: 4499,
    desc: 'The benchmark of adventure touring. Unstoppable.',
  },
  {
    id: 7, name: 'NMAX 155', brand: 'Yamaha',
    type: 'scooter', emoji: '🛺',
    cc: '155cc', fuel: 'Gasoline', seats: 2,
    pricePerHour: 199, pricePerDay: 999,
    desc: 'Zippy, practical, perfect for city hopping.',
  },
  {
    id: 8, name: 'PCX 160', brand: 'Honda',
    type: 'scooter', emoji: '🛺',
    cc: '160cc', fuel: 'Gasoline', seats: 2,
    pricePerHour: 219, pricePerDay: 1099,
    desc: 'Smart scooter tech with style that turns heads.',
  },
];

const DISTANCE_RATE = 5; // ₱5 per km beyond 10km
const DISTANCE_FREE_KM = 10;

// ---- STATE ----
let currentFilter = 'all';
let formData = {};

// ---- INIT ----
document.addEventListener('DOMContentLoaded', () => {
  initCursor();
  initParticles();
  initHeader();
  renderFleet('all');
  initFleetFilters();
  initUnitSelect();
  setMinDates();
  initScrollFade();
});

// ---- CUSTOM CURSOR ----
function initCursor() {
  const cursor = document.getElementById('cursor');
  const trail = document.getElementById('cursorTrail');
  let trailX = 0, trailY = 0;

  document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
  });

  function animateTrail() {
    const cursorRect = cursor.getBoundingClientRect();
    trailX += (cursorRect.left - trailX) * 0.18;
    trailY += (cursorRect.top - trailY) * 0.18;
    trail.style.left = trailX + 'px';
    trail.style.top = trailY + 'px';
    requestAnimationFrame(animateTrail);
  }
  animateTrail();

  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
    trail.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    cursor.style.opacity = '1';
    trail.style.opacity = '0.5';
  });
}

// ---- PARTICLES ----
function initParticles() {
  const container = document.getElementById('particles');
  const count = 22;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    const size = Math.random() * 3 + 1;
    const x = Math.random() * 100;
    const delay = Math.random() * 8;
    const duration = 8 + Math.random() * 12;
    p.style.cssText = `
      position: absolute;
      left: ${x}%;
      bottom: -10px;
      width: ${size}px;
      height: ${size}px;
      background: ${Math.random() > 0.5 ? '#f4500a' : '#555'};
      border-radius: 50%;
      opacity: ${Math.random() * 0.5 + 0.1};
      animation: particleFloat ${duration}s ${delay}s linear infinite;
    `;
    container.appendChild(p);
  }

  const style = document.createElement('style');
  style.textContent = `
    @keyframes particleFloat {
      0% { transform: translateY(0) translateX(0); opacity: 0; }
      10% { opacity: 0.5; }
      90% { opacity: 0.2; }
      100% { transform: translateY(-100vh) translateX(${(Math.random()-0.5)*100}px); opacity: 0; }
    }
  `;
  document.head.appendChild(style);
}

// ---- HEADER SCROLL ----
function initHeader() {
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    header.style.borderBottomColor = window.scrollY > 40
      ? 'rgba(244,80,10,0.5)'
      : 'rgba(37,37,37,1)';
  }, { passive: true });

  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open');
  });
}

window.closeMobileNav = () => {
  document.getElementById('hamburger').classList.remove('open');
  document.getElementById('mobileNav').classList.remove('open');
};

// ---- FLEET RENDER ----
function renderFleet(filter) {
  const grid = document.getElementById('fleetGrid');
  grid.innerHTML = '';

  const filtered = filter === 'all'
    ? MOTORCYCLES
    : MOTORCYCLES.filter(m => m.type === filter);

  filtered.forEach((moto, i) => {
    const card = document.createElement('div');
    card.className = 'fleet-card';
    card.style.animationDelay = `${i * 0.07}s`;
    card.setAttribute('data-type', moto.type);

    card.innerHTML = `
      <div class="card-visual">
        <div class="card-badge badge-${moto.type}">${moto.type}</div>
        <div class="card-moto-img">${moto.emoji}</div>
      </div>
      <div class="card-body">
        <div class="card-name">${moto.name}</div>
        <div class="card-brand">${moto.brand}</div>
        <div class="card-specs">
          <div class="spec">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
            ${moto.cc}
          </div>
          <div class="spec">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
            ${moto.seats} seats
          </div>
          <div class="spec">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
            ${moto.fuel}
          </div>
        </div>
        <p style="font-size:0.83rem;color:#777;line-height:1.5;margin-bottom:14px">${moto.desc}</p>
        <div class="card-price-row">
          <div>
            <div class="card-price">₱${moto.pricePerHour.toLocaleString()} <span>/hr</span></div>
            <div style="font-size:0.72rem;color:#555;margin-top:2px">₱${moto.pricePerDay.toLocaleString()} / day</div>
          </div>
          <button class="card-rent-btn" onclick="selectUnit(${moto.id})">Book This</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

function initFleetFilters() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderFleet(btn.dataset.filter);
    });
  });
}

// ---- SELECT UNIT (from card) ----
window.selectUnit = (id) => {
  scrollToInquire();
  setTimeout(() => {
    const select = document.getElementById('unitSelect');
    select.value = id;
    updatePricing();
    // navigate to step 2 if on step 1 — otherwise just update
    if (!document.getElementById('step1').classList.contains('active')) return;
  }, 600);
};

// ---- POPULATE UNIT SELECT ----
function initUnitSelect() {
  const select = document.getElementById('unitSelect');
  MOTORCYCLES.forEach(m => {
    const opt = document.createElement('option');
    opt.value = m.id;
    opt.textContent = `${m.brand} ${m.name} — ₱${m.pricePerHour}/hr`;
    select.appendChild(opt);
  });
}

// ---- DATE DEFAULTS ----
function setMinDates() {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  const iso = now.toISOString().slice(0, 16);
  document.getElementById('startDate').min = iso;
  document.getElementById('endDate').min = iso;

  document.getElementById('startDate').addEventListener('change', () => {
    const start = document.getElementById('startDate').value;
    document.getElementById('endDate').min = start;
    if (document.getElementById('endDate').value && document.getElementById('endDate').value <= start) {
      document.getElementById('endDate').value = '';
    }
    updatePricing();
  });
}

// ---- PRICING CALCULATION ----
window.updatePricing = () => {
  const unitId = parseInt(document.getElementById('unitSelect').value);
  const startVal = document.getElementById('startDate').value;
  const endVal = document.getElementById('endDate').value;
  const distVal = parseFloat(document.getElementById('estDistance').value) || 0;

  const moto = MOTORCYCLES.find(m => m.id === unitId);

  // Duration
  let durationHours = 0;
  let durationText = '—';
  if (startVal && endVal) {
    const start = new Date(startVal);
    const end = new Date(endVal);
    if (end > start) {
      const diffMs = end - start;
      const diffMins = Math.ceil(diffMs / 60000);
      durationHours = diffMins / 60;

      const days = Math.floor(diffMins / 1440);
      const hours = Math.floor((diffMins % 1440) / 60);
      const mins = diffMins % 60;
      durationText = '';
      if (days) durationText += `${days}d `;
      if (hours) durationText += `${hours}h `;
      if (mins) durationText += `${mins}m`;
      durationText = durationText.trim() || '—';

      const durationDisplay = document.getElementById('durationDisplay');
      durationDisplay.style.display = 'flex';
      document.getElementById('durationText').textContent = `Duration: ${durationText}`;
    }
  }

  // Base cost
  let baseCost = 0;
  let baseRateText = 'Select a unit';
  if (moto) {
    if (durationHours >= 24) {
      const fullDays = Math.floor(durationHours / 24);
      const remHours = Math.ceil(durationHours % 24);
      baseCost = fullDays * moto.pricePerDay + remHours * moto.pricePerHour;
    } else {
      const billableHours = Math.max(1, Math.ceil(durationHours));
      baseCost = billableHours * moto.pricePerHour;
    }
    baseRateText = `₱${moto.pricePerHour}/hr · ₱${moto.pricePerDay}/day`;
  }

  // Distance fee
  const distanceFee = distVal > DISTANCE_FREE_KM
    ? Math.round((distVal - DISTANCE_FREE_KM) * DISTANCE_RATE)
    : 0;

  const total = baseCost + distanceFee;

  // Update sidebar
  document.getElementById('priceBaseRate').textContent = baseRateText;
  document.getElementById('priceDuration').textContent = durationText;
  document.getElementById('priceDistance').textContent = distanceFee > 0
    ? `+₱${distanceFee.toLocaleString()} (${distVal}km)`
    : distVal > 0 ? `Free (≤${DISTANCE_FREE_KM}km)` : '—';
  document.getElementById('priceTotal').textContent = total > 0
    ? `₱${total.toLocaleString()}`
    : '—';

  // Update summary in step 3
  if (moto) {
    document.getElementById('sumUnit').textContent = `${moto.brand} ${moto.name}`;
  }
  document.getElementById('sumDuration').textContent = durationText;
  document.getElementById('sumDist').textContent = distanceFee > 0
    ? `+₱${distanceFee.toLocaleString()}`
    : 'Free / N/A';
  document.getElementById('sumTotal').textContent = total > 0
    ? `₱${total.toLocaleString()}`
    : '—';
};

window.updateDestination = () => {
  const dest = document.getElementById('destination').value;
  document.getElementById('sumDest').textContent = dest || '—';
};

// ---- FORM STEPS ----
window.nextStep = (current) => {
  if (!validateStep(current)) return;

  const currentEl = document.getElementById(`step${current}`);
  const nextEl = document.getElementById(`step${current + 1}`);

  currentEl.classList.remove('active');
  nextEl.classList.add('active');

  // Collect data on step advance
  if (current === 1) {
    formData.firstName = document.getElementById('firstName').value.trim();
    formData.lastName = document.getElementById('lastName').value.trim();
    formData.phone = '+63' + document.getElementById('phone').value.trim();
    formData.email = document.getElementById('email').value.trim();
    document.getElementById('sumName').textContent = `${formData.firstName} ${formData.lastName}`;
  }
  if (current === 2) {
    const unitId = parseInt(document.getElementById('unitSelect').value);
    const moto = MOTORCYCLES.find(m => m.id === unitId);
    formData.unit = moto;
    formData.startDate = document.getElementById('startDate').value;
    formData.endDate = document.getElementById('endDate').value;
    updatePricing();
  }

  document.getElementById(`step${current + 1}`).scrollIntoView({ behavior: 'smooth', block: 'center' });
};

window.prevStep = (current) => {
  document.getElementById(`step${current}`).classList.remove('active');
  document.getElementById(`step${current - 1}`).classList.add('active');
};

// ---- VALIDATION ----
function validateStep(step) {
  let valid = true;

  const clearError = (id) => {
    const el = document.getElementById(`err-${id}`);
    if (el) el.textContent = '';
    const input = document.getElementById(id);
    if (input) input.classList.remove('error');
  };

  const setError = (id, msg) => {
    const el = document.getElementById(`err-${id}`);
    if (el) el.textContent = msg;
    const input = document.getElementById(id);
    if (input) input.classList.add('error');
    valid = false;
  };

  if (step === 1) {
    ['firstName', 'lastName', 'phone', 'email'].forEach(clearError);

    const fn = document.getElementById('firstName').value.trim();
    const ln = document.getElementById('lastName').value.trim();
    const ph = document.getElementById('phone').value.trim();
    const em = document.getElementById('email').value.trim();

    if (!fn) setError('firstName', 'First name is required.');
    else if (fn.length < 2) setError('firstName', 'Minimum 2 characters.');

    if (!ln) setError('lastName', 'Last name is required.');
    else if (ln.length < 2) setError('lastName', 'Minimum 2 characters.');

    if (!ph) setError('phone', 'Phone number is required.');
    else if (!/^9\d{9}$/.test(ph)) setError('phone', 'Enter a valid 10-digit PH number (9XXXXXXXXX).');

    if (!em) setError('email', 'Email is required.');
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) setError('email', 'Enter a valid email address.');
  }

  if (step === 2) {
    ['unit', 'startDate', 'endDate'].forEach(clearError);

    const unit = document.getElementById('unitSelect').value;
    const start = document.getElementById('startDate').value;
    const end = document.getElementById('endDate').value;

    if (!unit) setError('unit', 'Please select a motorcycle.');

    if (!start) setError('startDate', 'Start date is required.');

    if (!end) setError('endDate', 'End date is required.');
    else if (start && new Date(end) <= new Date(start)) {
      setError('endDate', 'End must be after start date.');
    }
  }

  return valid;
}

// ---- FORM SUBMIT ----
document.getElementById('rentForm').addEventListener('submit', (e) => {
  e.preventDefault();

  const destination = document.getElementById('destination').value.trim();
  const destErr = document.getElementById('err-destination');
  destErr.textContent = '';
  document.getElementById('destination').classList.remove('error');

  if (!destination) {
    destErr.textContent = 'Please enter your destination.';
    document.getElementById('destination').classList.add('error');
    return;
  }

  const submitBtn = document.getElementById('submitBtn');
  const submitText = document.getElementById('submitText');
  submitBtn.disabled = true;
  submitText.textContent = 'Submitting...';

  // Simulate API call
  setTimeout(() => {
    submitBtn.disabled = false;
    submitText.textContent = 'Submit Inquiry';

    const unitId = parseInt(document.getElementById('unitSelect').value);
    const moto = MOTORCYCLES.find(m => m.id === unitId);
    const start = document.getElementById('startDate').value;
    const end = document.getElementById('endDate').value;
    const dist = parseFloat(document.getElementById('estDistance').value) || 0;

    formData = {
      ...formData,
      destination,
      estDistance: dist,
      notes: document.getElementById('notes').value.trim(),
    };

    // Compute final total
    let total = 0;
    if (moto && start && end) {
      const diffMs = new Date(end) - new Date(start);
      const diffHrs = Math.max(1, Math.ceil(diffMs / 3600000));
      if (diffHrs >= 24) {
        const days = Math.floor(diffHrs / 24);
        const remH = Math.ceil(diffHrs % 24);
        total = days * moto.pricePerDay + remH * moto.pricePerHour;
      } else {
        total = diffHrs * moto.pricePerHour;
      }
      if (dist > DISTANCE_FREE_KM) {
        total += (dist - DISTANCE_FREE_KM) * DISTANCE_RATE;
      }
    }

    const modal = document.getElementById('successModal');
    const details = document.getElementById('modalDetails');

    const formatDT = (dt) => {
      if (!dt) return '—';
      return new Date(dt).toLocaleString('en-PH', {
        month: 'short', day: 'numeric', year: 'numeric',
        hour: '2-digit', minute: '2-digit',
      });
    };

    details.innerHTML = `
      <strong>Name:</strong> ${formData.firstName} ${formData.lastName}<br>
      <strong>Phone:</strong> ${formData.phone}<br>
      <strong>Email:</strong> ${formData.email}<br>
      <strong>Unit:</strong> ${moto ? moto.brand + ' ' + moto.name : '—'}<br>
      <strong>From:</strong> ${formatDT(start)}<br>
      <strong>To:</strong> ${formatDT(end)}<br>
      <strong>Destination:</strong> ${destination}<br>
      <strong>Distance:</strong> ${dist} km<br>
      <strong>Estimated Total:</strong> ₱${total.toLocaleString()}
    `;

    modal.classList.add('open');
    document.getElementById('modalMessage').textContent =
      `Hey ${formData.firstName}! We've received your inquiry. Our team will call ${formData.phone} within the hour to confirm your booking.`;
  }, 1600);
});

// ---- CLOSE MODAL ----
window.closeModal = () => {
  const modal = document.getElementById('successModal');
  modal.classList.remove('open');
  // Reset form
  document.getElementById('rentForm').reset();
  document.querySelectorAll('.form-step').forEach(s => s.classList.remove('active'));
  document.getElementById('step1').classList.add('active');
  document.getElementById('durationDisplay').style.display = 'none';
  ['priceBaseRate', 'priceDuration', 'priceDistance', 'priceTotal'].forEach(id => {
    document.getElementById(id).textContent = id === 'priceBaseRate' ? 'Select a unit' : '—';
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

// Close modal on overlay click
document.getElementById('successModal').addEventListener('click', (e) => {
  if (e.target === e.currentTarget) closeModal();
});

// ---- SCROLL TO INQUIRE ----
window.scrollToInquire = () => {
  document.getElementById('inquire').scrollIntoView({ behavior: 'smooth' });
};

// ---- SCROLL FADE ANIMATION ----
function initScrollFade() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.step, .contact-card, .how').forEach(el => {
    el.classList.add('fade-up');
    observer.observe(el);
  });
}

// ---- KEYBOARD SHORTCUT (ESC to close modal) ----
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});