function scrollToBooking(){
  const contactSection = document.getElementById('contact');
  if(contactSection){
    contactSection.scrollIntoView({ behavior: 'smooth' });
  }
}

function showPkg(type){
  const modal = document.getElementById('modal');
  const text = document.getElementById('pkgText');
  if(!modal || !text) return;

  modal.style.display = 'flex';

  if(type === 'silver'){
    text.innerHTML = '<strong>Silver Package</strong><br>Mehndi, bride makeup, simple styling, and focused event photography support.';
  }else if(type === 'gold'){
    text.innerHTML = '<strong>Gold Package</strong><br>Bridal beauty, pre-wedding shoot, cinematic coverage, and premium album value.';
  }else if(type === 'platinum'){
    text.innerHTML = '<strong>Royal Platinum Package</strong><br>Destination shoots, luxury planning, live streaming, and celebrity-style execution.';
  }else{
    text.innerHTML = '<strong>Diamond Package</strong><br>Full wedding production with drone, styling teams, planning, and luxury execution.';
  }
}

function closeModal(){
  const modal = document.getElementById('modal');
  if(modal) modal.style.display = 'none';
}

const imgs = [
  'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1529634893446-7a3f6d9d1b1a?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?auto=format&fit=crop&w=1200&q=80'
];

let galleryIndex = 0;
let galleryAuto;

function openGallery(index){
  const modal = document.getElementById('galleryModal');
  if(!modal) return;

  galleryIndex = index;
  modal.style.display = 'flex';
  updateGallery();
  clearInterval(galleryAuto);
  galleryAuto = setInterval(nextGallery, 3200);
}

function updateGallery(){
  const image = document.getElementById('galleryImage');
  if(image) image.src = imgs[galleryIndex];
}

function nextGallery(){
  galleryIndex = (galleryIndex + 1) % imgs.length;
  updateGallery();
}

function closeGallery(){
  const modal = document.getElementById('galleryModal');
  if(modal) modal.style.display = 'none';
  clearInterval(galleryAuto);
}

const reels = [
  'https://www.w3schools.com/html/mov_bbb.mp4',
  'https://www.w3schools.com/html/movie.mp4'
];

function openReel(index){
  const modal = document.getElementById('reelModal');
  const video = document.getElementById('reelVideo');
  if(!modal || !video) return;

  modal.style.display = 'flex';
  video.src = reels[index];
  video.play().catch(() => {});
}

function closeReel(){
  const modal = document.getElementById('reelModal');
  const video = document.getElementById('reelVideo');
  if(modal) modal.style.display = 'none';
  if(video){
    video.pause();
    video.currentTime = 0;
  }
}

function openBooking(serviceName){
  const bookingModal = document.getElementById('bookingModal');
  if(!bookingModal) return;

  bookingModal.style.display = 'flex';

  const serviceSelect = document.getElementById('service');
  if(serviceSelect && serviceName){
    serviceSelect.value = serviceName;
  }

  selectedPackage = [];
  updatePackageOptions();
}

function closeBooking(){
  const bookingModal = document.getElementById('bookingModal');
  if(bookingModal) bookingModal.style.display = 'none';
}

const homePackages = [
  'None',
  'Silver',
  'Gold',
  'Diamond',
  'Royal Platinum'
];

const servicePackages = {
  'Mehndi': [
    'Bridal Basic - Rs. 2,500 to 3,500',
    'Designer Bridal - Rs. 5,000 to 7,500',
    'Royal Portrait Mehndi - Rs. 8,000 to 15,000',
    'Guest Mehndi One Side - Rs. 200 to 300',
    'Guest Mehndi Both Sides - Rs. 500'
  ],
  'Makeup': [
    'Party Makeup - Rs. 2,000 to 3,500',
    'Engagement / Reception - Rs. 5,000 to 7,000',
    'HD Bridal Makeup - Rs. 10,000 to 15,000',
    'Airbrush Bridal - Rs. 18,000 to 25,000',
    'Nail Art - Rs. 1,000 to 2,500'
  ],
  'Photography': [
    'Traditional Coverage - Rs. 8,000 per day',
    'Candid Coverage - Rs. 12,000 to 15,000 per day',
    'Pre-Wedding Shoot - Rs. 20,000 to 35,000',
    'Drone Add-On - Rs. 5,000 to 7,000 extra'
  ],
  'Digital & Invitations': [
    'E-Card - Rs. 300 to 500',
    'Invitation Video - Rs. 800 to 1,200',
    'Premium Invite - Rs. 2,500 to 5,000',
    'Album Design - Rs. 3,000 to 6,000'
  ]
};

function updatePackageOptions(){
  const serviceSelect = document.getElementById('service');
  const packageSelect = document.getElementById('package');
  const packageOptionsGrid = document.getElementById('package-options');

  if(packageSelect && packageSelect.dataset.fixedPackage){
    packageSelect.value = packageSelect.dataset.fixedPackage;
    return;
  }

  if(!serviceSelect) return;

  const bookingType = (packageSelect && packageSelect.dataset.bookingType) || 'service-pricing';
  if(packageSelect) packageSelect.innerHTML = '';
  if(packageOptionsGrid) packageOptionsGrid.innerHTML = '';

  if(bookingType === 'home-package'){
    if(packageOptionsGrid){
      const placeholder = document.createElement('div');
      placeholder.textContent = 'Select Package';
      placeholder.className = 'package-placeholder';
      packageOptionsGrid.appendChild(placeholder);

      homePackages.forEach(item => {
        if(item === 'None') return;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'package-option-btn';
        btn.textContent = item;
        btn.onclick = e => selectPackage(item, e);
        packageOptionsGrid.appendChild(btn);
      });
    }
    return;
  }

  const selectedService = serviceSelect.value;
  const packages = servicePackages[selectedService] || [];

  if(!packages.length){
    if(packageSelect){
      const placeholder = document.createElement('option');
      placeholder.disabled = true;
      placeholder.selected = true;
      placeholder.textContent = 'Choose Service First';
      packageSelect.appendChild(placeholder);
    }
    if(packageOptionsGrid){
      const placeholder = document.createElement('div');
      placeholder.textContent = 'Choose Service First';
      placeholder.className = 'package-placeholder';
      packageOptionsGrid.appendChild(placeholder);
    }
    return;
  }

  if(packageSelect){
    packages.forEach(item => {
      const opt = document.createElement('option');
      opt.value = item;
      opt.textContent = item;
      packageSelect.appendChild(opt);
    });
  }

  if(packageOptionsGrid){
    packages.forEach(item => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'package-option-btn';
      btn.textContent = item;
      btn.onclick = e => selectPackage(item, e);
      packageOptionsGrid.appendChild(btn);
    });
  }
}

let selectedPackage = [];

function selectPackage(packageName, event){
  const clickedButton = event.target;
  const isSelected = clickedButton.classList.contains('selected');

  if(isSelected){
    clickedButton.classList.remove('selected');
    selectedPackage = selectedPackage.filter(pkg => pkg !== packageName);
  } else {
    clickedButton.classList.add('selected');
    selectedPackage.push(packageName);
  }
}

function getSelectedServices(){
  const selected = document.querySelectorAll('input[name="service"]:checked');
  if(!selected.length) return 'None';
  return Array.from(selected).map(input => input.value).join(', ');
}

function getSelectedPackage(){
  const packageSelect = document.getElementById('package');
  if(packageSelect){
    const selectedOptions = Array.from(packageSelect.selectedOptions || []).map(opt => opt.value).filter(v => v && !['Choose Service First', 'Choose Package', 'Select Package'].includes(v));
    if(selectedOptions.length) return selectedOptions.join(' + ');
    if(!packageSelect.multiple && packageSelect.value && packageSelect.value !== 'Choose Service First') return packageSelect.value;
  }
  if(selectedPackage.length) return selectedPackage.join(' + ');
  return '';
}

// Old sendWhatsApp function (commented out)
/*
function sendWhatsApp(){
  const name = document.getElementById('name').value;
  const date = document.getElementById('date').value;
  const service = getSelectedServices();
  const pkg = document.getElementById('package').value;

  if(!name || !date || !pkg){
    alert('Please fill all details');
    return;
  }

  const scriptURL = 'https://script.google.com/macros/s/AKfycbyP67iNdsCkuLW7m4fO7Oh8iRcIvlUV6ug0ZopbbPG4z3DoHDqN1_qh050igelRMpwI/exec';

  fetch(scriptURL, {
    method: 'POST',
    mode: 'no-cors',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      name,
      date,
      service,
      pkg
    })
  })
    .then(() => {
      alert('Booking confirmed and saved to Google Sheets!');
      document.getElementById('name').value = '';
      document.getElementById('date').value = '';
      document.querySelectorAll('input[name="service"]').forEach(input => input.checked = false);
      updatePackageOptions();
      closeBooking();
    })
    .catch(error => {
      console.error('Error!', error.message);
      alert('Something went wrong. Please check your internet connection.');
    });
}
*/

function sendWhatsApp(){
  const name = document.getElementById('name').value;
  const date = document.getElementById('date').value;
  const serviceSelect = document.getElementById('service');
  const service = serviceSelect ? serviceSelect.value : getSelectedServices() || 'Package Booking';
  const pkg = getSelectedPackage();

  if(!name || !date || !pkg){
    alert('Please fill all details and select at least one package');
    return;
  }

  const message = `Hello, I want to book ${service} for ${date}. Package: ${pkg}. Name: ${name}`;
  const whatsappURL = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`; // Replace with actual number
  window.open(whatsappURL, '_blank');
}

// Premium Booking Form Handler
function legacySubmitPremiumBooking(){
  const brideName = document.getElementById('bride-name').value.trim();
  const phoneNumber = document.getElementById('phone-number').value.trim();
  const emailAddress = document.getElementById('email-address').value.trim();
  const eventDate = document.getElementById('event-date').value;
  const mehndiType = getSelectedPackage();
  const guestCount = document.getElementById('guest-count').value;
  const specialRequests = document.getElementById('special-requests').value.trim();

  // Validation
  if(!brideName){
    alert('Please enter bride\'s name');
    return;
  }
  if(!phoneNumber){
    alert('Please enter contact number');
    return;
  }
  if(!emailAddress){
    alert('Please enter email address');
    return;
  }
  if(!eventDate){
    alert('Please select event date');
    return;
  }
  if(!mehndiType){
    alert('Please select mehndi style preference');
    return;
  }
  if(!guestCount){
    alert('Please enter guest count');
    return;
  }

  // Create booking message
  const bookingDetails = `
🌟 *Premium Mehndi Booking Request* 🌟

👰 *Bride's Name:* ${brideName}
📱 *Contact:* ${phoneNumber}
📧 *Email:* ${emailAddress}
📅 *Event Date:* ${eventDate}
✨ *Style:* ${mehndiType}
👥 *Guest Count:* ${guestCount}
${specialRequests ? `💬 *Special Requests:* ${specialRequests}` : ''}

Please confirm my reservation.`;

  // Send WhatsApp message
  const whatsappURL = `https://wa.me/919876543210?text=${encodeURIComponent(bookingDetails)}`;
  window.open(whatsappURL, '_blank');

  // Clear form and selected packages
  document.getElementById('bride-name').value = '';
  document.getElementById('phone-number').value = '';
  document.getElementById('email-address').value = '';
  document.getElementById('event-date').value = '';
  document.getElementById('guest-count').value = '';
  document.getElementById('special-requests').value = '';

  selectedPackage = [];
  const selectedButtons = document.querySelectorAll('.package-option-btn.selected');
  selectedButtons.forEach(btn => btn.classList.remove('selected'));

  closeBooking();
}


function submitPremiumBooking(){
  const brideName = document.getElementById('bride-name').value.trim();
  const phoneNumber = document.getElementById('phone-number').value.trim();
  const emailAddress = document.getElementById('email-address').value.trim();
  const eventDate = document.getElementById('event-date').value;
  const serviceInput = document.getElementById('service');
  const serviceName = serviceInput ? serviceInput.value : 'Service';
  const selectedOption = getSelectedPackage();
  const selectedAddons = getSelectedServices();
  const guestCount = document.getElementById('guest-count').value;
  const specialRequests = document.getElementById('special-requests').value.trim();

  if(!brideName){
    alert('Please enter your name');
    return;
  }
  if(!phoneNumber){
    alert('Please enter contact number');
    return;
  }
  if(!emailAddress){
    alert('Please enter email address');
    return;
  }
  if(!eventDate){
    alert('Please select event date');
    return;
  }
  if(!selectedOption){
    alert(`Please select at least one ${serviceName.toLowerCase()} option`);
    return;
  }
  if(!guestCount){
    alert('Please enter guest count');
    return;
  }

  const bookingDetails = `
Premium ${serviceName} Booking Request

Name: ${brideName}
Contact: ${phoneNumber}
Email: ${emailAddress}
Event Date: ${eventDate}
Selected Option: ${selectedOption}
${selectedAddons !== 'None' ? `Add-Ons: ${selectedAddons}` : ''}
Guest Count: ${guestCount}
${specialRequests ? `Special Requests: ${specialRequests}` : ''}

Please confirm my reservation.`;

  const whatsappURL = `https://wa.me/919876543210?text=${encodeURIComponent(bookingDetails)}`;
  window.open(whatsappURL, '_blank');

  document.getElementById('bride-name').value = '';
  document.getElementById('phone-number').value = '';
  document.getElementById('email-address').value = '';
  document.getElementById('event-date').value = '';
  document.getElementById('guest-count').value = '';
  document.getElementById('special-requests').value = '';
  document.querySelectorAll('input[name="service"]').forEach(input => {
    input.checked = false;
  });
  document.querySelectorAll('.checkbox-label.selected').forEach(label => {
    label.classList.remove('selected');
  });

  selectedPackage = [];
  const selectedButtons = document.querySelectorAll('.package-option-btn.selected');
  selectedButtons.forEach(btn => btn.classList.remove('selected'));

  closeBooking();
}

function setupReveal(){
  const revealItems = document.querySelectorAll('.reveal');
  if(!revealItems.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('is-visible');
      }
    });
  }, { threshold: 0.2 });

  revealItems.forEach(item => observer.observe(item));
}

function setupPremiumButtons(){
  const buttons = document.querySelectorAll('.premium-btn');
  buttons.forEach(button => {
    button.addEventListener('mousemove', event => {
      const bounds = button.getBoundingClientRect();
      const x = ((event.clientX - bounds.left) / bounds.width) * 100;
      const y = ((event.clientY - bounds.top) / bounds.height) * 100;
      button.style.setProperty('--mx', `${x}%`);
      button.style.setProperty('--my', `${y}%`);
    });
  });
}

function setupAddonButtons(){
  const addonInputs = document.querySelectorAll('.booking-checkboxes input[type="checkbox"]');
  addonInputs.forEach(input => {
    const label = input.closest('.checkbox-label');
    if(!label) return;

    input.addEventListener('change', () => {
      if(input.checked){
        label.classList.add('selected');
      } else {
        label.classList.remove('selected');
      }
    });

    if(input.checked){
      label.classList.add('selected');
    }
  });
}

document.addEventListener('keydown', event => {
  if(event.key === 'Escape'){
    closeModal();
    closeGallery();
    closeReel();
    closeBooking();
  }
});

document.addEventListener('DOMContentLoaded', () => {
  setupReveal();
  setupPremiumButtons();
  setupAddonButtons();
  updatePackageOptions();

  const serviceSelect = document.getElementById('service');
  if(serviceSelect && !serviceSelect.dataset.lockedService){
    serviceSelect.addEventListener('change', updatePackageOptions);
  }
});
