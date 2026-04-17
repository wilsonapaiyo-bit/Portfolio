// Toggle Menu Icon
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};

// Scroll Sections Active Link
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
        }
    });

    // Sticky Navbar shadow on scroll
    let header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY > 100);

    // Remove toggle icon and navbar when clicking navbar link
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
};

// Dark/Light Mode Toggle
const themeBtn = document.getElementById('theme-btn');
const themeIcon = document.getElementById('theme-icon');
const htmlElement = document.documentElement;

// Check for saved theme preference or system preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    htmlElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
} else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
    htmlElement.setAttribute('data-theme', 'light');
    updateThemeIcon('light');
}

themeBtn.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    if (theme === 'light') {
        themeIcon.classList.remove('bx-sun');
        themeIcon.classList.add('bx-moon');
    } else {
        themeIcon.classList.remove('bx-moon');
        themeIcon.classList.add('bx-sun');
    }
}

// Blog Modal Logic
const modal = document.getElementById('blog-modal');
const modalBody = document.getElementById('modal-body');
const closeModalBtn = document.getElementById('close-modal');

const blogData = {
    'blog1': {
        title: 'The Future of Web Development',
        date: 'Apr 15, 2026',
        img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800',
        content: `
            <p>Web development is evolving at an unprecedented pace. The shift towards edge computing, serverless architectures, and AI-driven development tools is changing the way we build applications.</p>
            <p>In this article, we explore the rise of advanced JavaScript frameworks, the continuous improvement of web performance standards, and how developers can prepare for the future by embracing new paradigms.</p>
            <p>One of the most significant changes is the blurring line between frontend and backend, with meta-frameworks taking the center stage.</p>
        `
    },
    'blog2': {
        title: 'Mastering App Animations',
        date: 'Mar 28, 2026',
        img: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800',
        content: `
            <p>Animations are no longer just eye candy; they are a crucial part of the user experience. A well-placed micro-interaction can guide users, provide feedback, and make an application feel alive.</p>
            <p>We'll look at the principles of UI animation, such as easing, timing, and choreographing elements. Using modern CSS and JavaScript, we can create performant animations that run at 60fps without draining the device's battery.</p>
            <p>Remember, the best animations are the ones that users don't even realize are there—they just make the app feel "right".</p>
        `
    }
};

function openBlogModal(blogId) {
    const data = blogData[blogId];
    if (data) {
        modalBody.innerHTML = `
            <div class="modal-body-content">
                <h2>${data.title}</h2>
                <div class="modal-date">${data.date}</div>
                <img src="${data.img}" alt="${data.title}">
                ${data.content}
            </div>
        `;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scrolling underneath
    }
}

closeModalBtn.addEventListener('click', () => {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto'; // Restore scrolling
});

// Close modal when clicking outside
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Simple Scroll Reveal Animation for Elements
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Apply initial styles and observe elements
document.querySelectorAll('.timeline-item, .skill-category, .project-card, .blog-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(50px)';
    el.style.transition = 'all 0.6s ease-out';
    observer.observe(el);
});
