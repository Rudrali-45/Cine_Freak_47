const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
if (menuToggle && nav) { menuToggle.addEventListener('click', () => { const open = nav.classList.toggle('open'); menuToggle.setAttribute('aria-expanded', String(open)); menuToggle.innerHTML = open ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>'; }); nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); menuToggle.setAttribute('aria-expanded', 'false'); menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>'; })); }
const sections = [...document.querySelectorAll('main section[id]')];
const navLinks = [...document.querySelectorAll('.nav a')];
function updateActive() { let current = 'home'; for (const s of sections) { if (window.scrollY >= s.offsetTop - 150) current = s.id; } navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current)); }
window.addEventListener('scroll', updateActive, { passive: true }); updateActive();
const observer = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll('.service-card,.work-card,.intro-copy,.intro-photo,.booking-form').forEach(el => { el.classList.add('reveal'); observer.observe(el); });
document.getElementById('year').textContent = new Date().getFullYear();
const form = document.getElementById('bookingForm');
// if (form) { form.addEventListener('submit', e => { e.preventDefault(); const name = document.getElementById('clientName').value.trim(); const service = document.getElementById('serviceType').value; const date = document.getElementById('eventDate').value || 'Not decided'; const message = document.getElementById('projectMessage').value.trim(); if (!name || !service || !message) { alert('Please complete your name, service and project details.'); return; } const text = `Hi Cine Freak! I would like to enquire about your services.\\n\\nName: ${name}\\nService: ${service}\\nEvent date: ${date}\\nProject details: ${message}\\n\\nPlease share availability, pricing and next steps. Thank you!`; window.open('https://wa.me/918830055720?text=' + encodeURIComponent(text), '_blank', 'noopener'); }); }

if (form) {
    form.addEventListener('submit', e => {
        e.preventDefault();

        const name = document.getElementById('clientName').value.trim();
        const service = document.getElementById('serviceType').value;
        const date = document.getElementById('eventDate').value || 'Not Decided';
        const message = document.getElementById('projectMessage').value.trim();

        if (!name || !service || !message) {
            alert('Please fill in all required details.');
            return;
        }

        const text = `
 *NEW PROJECT ENQUIRY | CINE FREAK*

Hello Omkar! 👋

I am interested in your creative services.

 *Client Name:* ${name}
 *Service Required:* ${service}
 *Event Date:* ${date}

 *Project Details:*-->
${message}

I would love to know more about your packages, pricing and availability.

Looking forward to working with you!

Thank you!
*${name}*
        `;

        const whatsappURL =
            'https://wa.me/918830055720?text=' +
            encodeURIComponent(text);

        window.open(whatsappURL, '_blank');
    });
}

