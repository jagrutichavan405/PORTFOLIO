// Smooth scrolling for navigation links
document.querySelectorAll('nav ul li a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        
        window.scrollTo({
            top: targetSection.offsetTop - 50,
            behavior: 'smooth'
        });
    });
});

// Theme toggle
const toggleButton = document.createElement('button');
toggleButton.innerText = 'Toggle Dark Mode';
toggleButton.style.position = 'fixed';
toggleButton.style.top = '10px';
toggleButton.style.right = '10px';
document.body.appendChild(toggleButton);

toggleButton.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

// Animate skill tags randomly
function animateSkillTags() {
    const tags = document.querySelectorAll('.skill-tag');
    tags.forEach(tag => {
        const delay = Math.random() * 2;
        tag.style.animation = `float ${2 + Math.random()}s ease-in-out ${delay}s infinite`;
    });
}

// Add hover effect to project items
function setupProjectHover() {
    const projects = document.querySelectorAll('.project-item');
    projects.forEach(project => {
        project.addEventListener('mousemove', (e) => {
            const rect = project.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            project.style.background = `
                radial-gradient(
                    circle at ${x}px ${y}px,
                    rgba(230, 169, 114, 0.1),
                    rgba(230, 169, 114, 0.05) 40%,
                    rgba(230, 169, 114, 0.02) 60%
                )
            `;
        });
        
        project.addEventListener('mouseleave', () => {
            project.style.background = 'rgba(230, 169, 114, 0.05)';
        });
    });
}

// Animate profile image on scroll
function setupScrollAnimation() {
    const profileImg = document.querySelector('.profile-img');
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        const direction = currentScrollY > lastScrollY ? 'down' : 'up';
        
        if (profileImg.getBoundingClientRect().top < window.innerHeight) {
            const rotation = direction === 'down' ? 5 : -5;
            profileImg.style.transform = `rotate(${rotation}deg)`;
            setTimeout(() => {
                profileImg.style.transform = 'rotate(0deg)';
            }, 150);
        }
        
        lastScrollY = currentScrollY;
    });
}

// Typing effect for subtitle
function typeSubtitle() {
    const subtitle = document.querySelector('.subtitle p');
    const text = subtitle.textContent;
    subtitle.textContent = '';
    let i = 0;
    
    function type() {
        if (i < text.length) {
            subtitle.textContent += text.charAt(i);
            i++;
            setTimeout(type, 50);
        }
    }
    
    type();
}

// Initialize all animations
document.addEventListener('DOMContentLoaded', () => {
    animateSkillTags();
    setupProjectHover();
    setupScrollAnimation();
    typeSubtitle();
    
    // Smooth scroll for internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});
