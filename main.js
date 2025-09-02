// ---- Navigation & Socials ----
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', function(e) {
    const href = link.getAttribute('href');
    if (href.startsWith('#')) {
      e.preventDefault();
      document.querySelector(href).scrollIntoView({behavior: 'smooth'});
      document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
      link.classList.add('active');
    }
  });
});

function getSocialData() {
  try {
    return JSON.parse(document.getElementById('social-settings').textContent || '{}');
  } catch {
    return {};
  }
}

function setSocialData(newSocial) {
  // Update the script tag so it's persistent for this session
  document.getElementById('social-settings').textContent = JSON.stringify(newSocial, null, 2);
}

const socialIcons = {
  facebook: {icon: 'facebook.svg', label: 'Facebook'},
  instagram: {icon: 'instagram.svg', label: 'Instagram'},
  whatsapp: {icon: 'whatsapp.svg', label: 'WhatsApp'},
  tiktok: {icon: 'tiktok.svg', label: 'TikTok'},
  x: {icon: 'x.svg', label: 'X'}
};

function renderSocialLinks() {
  const socialData = getSocialData();
  const socialLinksContainer = document.getElementById('social-links');
  socialLinksContainer.innerHTML = '';
  Object.entries(socialIcons).forEach(([key, val]) => {
    if (socialData[key] && socialData[key].trim() !== "") {
      const a = document.createElement('a');
      a.href = socialData[key];
      a.target = "_blank";
      a.rel = "noopener";
      a.setAttribute('aria-label', val.label);
      const img = document.createElement('img');
      img.src = val.icon;
      img.alt = val.label;
      img.className = "icon";
      a.appendChild(img);
      socialLinksContainer.appendChild(a);
    }
  });
}
renderSocialLinks();

// ---- Gallery & Testimonials Defaults ----
const DEFAULT_GALLERY = [
  { src: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=400&q=80", alt: "Clean car exterior" },
  { src: "https://images.unsplash.com/photo-1511918984145-48de785d4c4e?auto=format&fit=crop&w=400&q=80", alt: "Detailed car interior" },
  { src: "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80", alt: "Car wash" },
  { src: "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=400&q=80", alt: "Car detailing" }
];
const DEFAULT_TESTIMONIALS = [
  { text: "My car has never looked better! Highly recommended.", author: "Alex G." },
  { text: "Super professional and attention to detail. Will be back!", author: "Jamie R." },
  { text: "Outstanding service, friendly staff, and great value.", author: "Priya S." }
];
const DEFAULT_DESCRIPTION = "Kamani Brothers Detailing is a family-owned business based in Irving, TX. We pride ourselves on delivering professional car detailing services with exceptional attention to detail, both inside and out. Your satisfaction is our top priority.";
const DEFAULT_CONTACT = "kamanibrothersdetailing@gmail.com";

// ---- Load & Save Site Data ----
function getSiteData() {
  try {
    return JSON.parse(localStorage.getItem('kbd-site-data')) || {};
  } catch {
    return {};
  }
}
function setSiteData(data) {
  localStorage.setItem('kbd-site-data', JSON.stringify(data));
}
function resetSiteData() {
  localStorage.removeItem('kbd-site-data');
}

// ---- Render Gallery ----
function renderGallery() {
  const gallery = getSiteData().gallery || DEFAULT_GALLERY;
  const grid = document.getElementById('gallery-grid');
  grid.innerHTML = '';
  gallery.forEach(img => {
    const i = document.createElement('img');
    i.src = img.src;
    i.alt = img.alt;
    grid.appendChild(i);
  });
}
// ---- Render Testimonials ----
function renderTestimonials() {
  const testimonials = getSiteData().testimonials || DEFAULT_TESTIMONIALS;
  const list = document.getElementById('review-list');
  list.innerHTML = '';
  testimonials.forEach(t => {
    const d = document.createElement('div');
    d.className = 'review-card';
    d.innerHTML = `<p>"${t.text}" <br><span>- ${t.author}</span></p>`;
    list.appendChild(d);
  });
}
// ---- Render Description ----
function renderDescription() {
  const desc = (getSiteData().description || DEFAULT_DESCRIPTION).trim();
  document.querySelector('.about p').textContent = desc;
}
// ---- Render Contact Email ----
function renderContact() {
  const email = (getSiteData().contact || DEFAULT_CONTACT).trim();
  document.querySelectorAll('.contact-info a, #contact-form').forEach(el => {
    if (el.tagName === 'A') {
      el.href = "mailto:" + email;
      el.textContent = email;
    } else if (el.tagName === 'FORM') {
      el.action = "mailto:" + email;
    }
  });
}

// ---- Initial Render ----
renderGallery();
renderTestimonials();
renderDescription();
renderContact();

// ---- Secret Settings Modal ----
const secretModal = document.getElementById('secret-modal');
const secretLogo = document.getElementById('secret-logo');
const secretModalBg = document.getElementById('secret-modal-bg');
const secretLogin = document.getElementById('secret-login');
const secretSettings = document.getElementById('secret-settings');
const secretLoginForm = document.getElementById('secret-login-form');
const secretUsername = document.getElementById('secret-username');
const secretPassword = document.getElementById('secret-password');
const secretLoginError = document.getElementById('secret-login-error');
const secretLogout = document.getElementById('secret-logout');
const settingsForm = document.getElementById('settings-form');
const settingsGalleryFields = document.getElementById('settings-gallery-fields');
const settingsTestimonialsFields = document.getElementById('settings-testimonials-fields');
const settingsDescription = document.getElementById('settings-description');
const settingsContact = document.getElementById('settings-contact');
const settingsSuccess = document.getElementById('settings-success');
const addGalleryImg = document.getElementById('add-gallery-img');
const addTestimonial = document.getElementById('add-testimonial');
const resetSiteBtn = document.getElementById('reset-site');
const settingsSocialFields = document.getElementById('settings-social-fields');

let loggedIn = sessionStorage.getItem('kbd-logged-in') === 'yes';

// ---- Modal Control ----
function showModal() {
  secretModal.style.display = 'block';
  document.body.classList.add('modal-open');
  renderSettingsForm();
  if (loggedIn) {
    secretLogin.style.display = "none";
    secretSettings.style.display = "block";
    document.getElementById('secret-modal-content').focus();
  } else {
    secretLogin.style.display = "block";
    secretSettings.style.display = "none";
    secretLoginError.textContent = "";
    secretUsername.value = "";
    secretPassword.value = "";
    document.getElementById('secret-modal-content').focus();
  }
}
function hideModal() {
  secretModal.style.display = 'none';
  document.body.classList.remove('modal-open');
}
// Escape key closes modal
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape' && secretModal.style.display === 'block') {
    hideModal();
  }
});
// ---- Logo Click Opens Modal ----
secretLogo.addEventListener('click', function(e) {
  e.preventDefault();
  showModal();
});
// Clicking background closes modal
secretModalBg && secretModalBg.addEventListener('click', hideModal);

// ---- Login ----
secretLoginForm.addEventListener('submit', function(e) {
  e.preventDefault();
  if (secretUsername.value === 'kbd' && secretPassword.value === '123') {
    loggedIn = true;
    sessionStorage.setItem('kbd-logged-in', 'yes');
    secretLogin.style.display = "none";
    secretSettings.style.display = "block";
    renderSettingsForm();
    document.getElementById('secret-modal-content').focus();
  } else {
    secretLoginError.textContent = "Incorrect username or password!";
  }
});

// ---- Logout ----
secretLogout.addEventListener('click', function() {
  loggedIn = false;
  sessionStorage.removeItem('kbd-logged-in');
  secretLogin.style.display = "block";
  secretSettings.style.display = "none";
  secretLoginError.textContent = "";
  secretUsername.value = "";
  secretPassword.value = "";
  hideModal();
});

// ---- Settings Form Logic ----
function renderSettingsForm() {
  // Gallery
  const gallery = getSiteData().gallery || DEFAULT_GALLERY;
  settingsGalleryFields.innerHTML = "";
  gallery.forEach((img, idx) => {
    settingsGalleryFields.innerHTML += `
      <div style="margin-bottom:7px;">
        <input type="text" class="gallery-src" value="${img.src}" placeholder="Image URL" size="40" />
        <input type="text" class="gallery-alt" value="${img.alt}" placeholder="Alt text" size="20" />
        <button type="button" class="remove-gallery" data-idx="${idx}">Remove</button>
      </div>`;
  });
  // Testimonials
  const testimonials = getSiteData().testimonials || DEFAULT_TESTIMONIALS;
  settingsTestimonialsFields.innerHTML = "";
  testimonials.forEach((t, idx) => {
    settingsTestimonialsFields.innerHTML += `
      <div style="margin-bottom:7px;">
        <input type="text" class="testimonial-text" value="${t.text.replace(/"/g,"&quot;")}" placeholder="Testimonial" size="40" />
        <input type="text" class="testimonial-author" value="${t.author}" placeholder="Author" size="15" />
        <button type="button" class="remove-testimonial" data-idx="${idx}">Remove</button>
      </div>`;
  });
  // Description/Contact
  settingsDescription.value = getSiteData().description || DEFAULT_DESCRIPTION;
  settingsContact.value = getSiteData().contact || DEFAULT_CONTACT;
  // Social links
  const socialData = getSocialData();
  settingsSocialFields.innerHTML = Object.entries(socialIcons).map(([key, val]) => {
    const valNow = (socialData[key] || "");
    return `<label>${val.label}:<br>
      <input type="text" class="social-link-input" data-social="${key}" value="${valNow}" placeholder="https://${key}.com/..." size="35" />
    </label><br>`;
  }).join('');
}
addGalleryImg.onclick = function() {
  const gallery = getSiteData().gallery || DEFAULT_GALLERY;
  gallery.push({src: "", alt: ""});
  setSiteData({...getSiteData(), gallery});
  renderSettingsForm();
};
addTestimonial.onclick = function() {
  const testimonials = getSiteData().testimonials || DEFAULT_TESTIMONIALS;
  testimonials.push({text:"", author:""});
  setSiteData({...getSiteData(), testimonials});
  renderSettingsForm();
};
// Remove gallery/testimonial
settingsGalleryFields.addEventListener('click', function(e) {
  if (e.target.classList.contains('remove-gallery')) {
    const idx = +e.target.dataset.idx;
    let gallery = getSiteData().gallery || DEFAULT_GALLERY;
    gallery.splice(idx,1);
    setSiteData({...getSiteData(), gallery});
    renderSettingsForm();
  }
});
settingsTestimonialsFields.addEventListener('click', function(e) {
  if (e.target.classList.contains('remove-testimonial')) {
    const idx = +e.target.dataset.idx;
    let testimonials = getSiteData().testimonials || DEFAULT_TESTIMONIALS;
    testimonials.splice(idx,1);
    setSiteData({...getSiteData(), testimonials});
    renderSettingsForm();
  }
});
// Save Settings
settingsForm.addEventListener('submit', function(e) {
  e.preventDefault();
  // Gallery
  const gallery = [];
  settingsGalleryFields.querySelectorAll('div').forEach(div => {
    const src = div.querySelector('.gallery-src').value.trim();
    const alt = div.querySelector('.gallery-alt').value.trim();
    if (src) gallery.push({src, alt});
  });
  // Testimonials
  const testimonials = [];
  settingsTestimonialsFields.querySelectorAll('div').forEach(div => {
    const text = div.querySelector('.testimonial-text').value.trim();
    const author = div.querySelector('.testimonial-author').value.trim();
    if (text) testimonials.push({text, author});
  });
  // Description & Contact
  const description = settingsDescription.value.trim();
  const contact = settingsContact.value.trim();
  setSiteData({gallery, testimonials, description, contact});
  // Socials
  const socials = {};
  settingsSocialFields.querySelectorAll('.social-link-input').forEach(input => {
    socials[input.dataset.social] = input.value.trim();
  });
  setSocialData(socials);
  settingsSuccess.textContent = "Saved!";
  setTimeout(()=>settingsSuccess.textContent="",2000);
  // Live update site
  renderGallery();
  renderTestimonials();
  renderDescription();
  renderContact();
  renderSocialLinks();
});
// Reset
resetSiteBtn.onclick = function() {
  if (confirm("Reset all settings to default?")) {
    resetSiteData();
    setSocialData({facebook:"",instagram:"",whatsapp:"",tiktok:"",x:""});
    renderSettingsForm();
    renderGallery();
    renderTestimonials();
    renderDescription();
    renderContact();
    renderSocialLinks();
    settingsSuccess.textContent = "Reset to default!";
    setTimeout(()=>settingsSuccess.textContent="",2000);
  }
};

// ---- Contact form fallback for mailto ----
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', function(e) {
    if (form.action.startsWith('mailto:')) {
      e.preventDefault();
      const fd = new FormData(form);
      const body = [...fd.entries()]
        .filter(([k]) => k !== "_gotcha")
        .map(([k,v])=>`${k}: ${v}`).join('%0D%0A');
      window.location.href = `${form.action}?subject=Contact%20Form&body=${body}`;
    }
  });
}