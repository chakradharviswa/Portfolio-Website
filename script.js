const projectData = {
  1: {
    title: "Disease Prediction using ML",
    problem: "Built a disease prediction system using patient data to enable early diagnosis and improve healthcare outcomes.",
    details: [
      "Implemented Decision Tree, Random Forest, and Naive Bayes classifiers for accurate predictions",
      "Performed comprehensive data preprocessing, feature engineering, and model evaluation",
      "Achieved reliable prediction accuracy with optimized hyperparameters",
      "Created user-friendly interface for healthcare professionals to input patient data"
    ],
    tech: ["Python", "Machine Learning", "Scikit-learn", "Pandas", "NumPy"],
    role: "Data Scientist & ML Engineer",
    impact: "Developed a predictive model that can assist healthcare professionals in early disease detection, potentially improving patient outcomes through timely intervention.",
    github: "https://github.com/chakradharviswa/Disease-Prediction-Using-ML",
    demo: "#"
  },
  2: {
    title: "Electronics Sales Analysis",
    problem: "Analyzed sales trends to identify best-selling products and peak sales periods for strategic business decisions.",
    details: [
      "Cleaned and organized sales data from multiple sources for comprehensive analysis",
      "Created visual reports illustrating regional sales performance and customer buying behavior",
      "Identified key trends and patterns to optimize inventory and marketing strategies",
      "Built interactive dashboards for real-time sales monitoring"
    ],
    tech: ["Python", "Data Analysis", "Pandas", "Matplotlib", "Seaborn"],
    role: "Data Analyst",
    impact: "Provided actionable insights that helped optimize inventory management and marketing strategies, resulting in improved sales performance.",
    github: "https://github.com/chakradharviswa/Electronics-Sales-Analysis",
    demo: "#"
  },
  3: {
    title: "Portfolio Website",
    problem: "A responsive and modern portfolio website showcasing skills, projects, and professional experience.",
    details: [
      "Built with HTML5, CSS3, and vanilla JavaScript with smooth animations",
      "Fully responsive design optimized for mobile, tablet, and desktop devices",
      "Implemented interactive features including project filters and scroll animations",
      "Integrated Three.js for particle effects and enhanced visual appeal"
    ],
    tech: ["HTML5", "CSS3", "JavaScript", "Three.js"],
    role: "Frontend Developer",
    impact: "Created a professional portfolio that effectively showcases technical skills and projects, improving online presence and career opportunities.",
    github: "https://github.com/chakradharviswa",
    demo: "#"
  },
  4: {
    title: "Image Processing",
    problem: "Developed image processing algorithms for various transformations and enhancements using computer vision techniques.",
    details: [
      "Implemented filters, edge detection, and image manipulation techniques",
      "Created automated image enhancement pipeline for batch processing",
      "Applied advanced algorithms for noise reduction and feature extraction",
      "Built GUI application for easy image processing operations"
    ],
    tech: ["Python", "OpenCV", "NumPy", "PIL"],
    role: "Computer Vision Engineer",
    impact: "Developed efficient image processing solutions that can be used in various applications including medical imaging and digital photography.",
    github: "https://github.com/chakradharviswa",
    demo: "#"
  }
};

let lastScroll = 0;
const navbar = document.getElementById('navbar');
const scrollProgress = document.getElementById('scrollProgress');
const backToTop = document.getElementById('backToTop');

const savedTheme = localStorage.getItem('theme') || 'dark';
document.documentElement.setAttribute('data-theme', savedTheme);

const themeToggle = document.getElementById('themeToggle');
function updateThemeIcon(theme) {
  if (themeToggle) {
    const icon = themeToggle.querySelector('i');
    if (icon) {
      icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
  }
}

if (themeToggle) {
  updateThemeIcon(savedTheme);
  themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
  });
}

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollPercent = documentHeight > 0 ? (currentScroll / documentHeight) * 100 : 0;
  
  if (scrollProgress) {
    scrollProgress.style.width = Math.min(scrollPercent, 100) + '%';
  }
  
  if (navbar) {
    if (currentScroll > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    
    if (currentScroll > lastScroll && currentScroll > 200) {
      navbar.classList.add('hidden');
    } else {
      navbar.classList.remove('hidden');
    }
  }
  
  if (backToTop) {
    if (currentScroll > 400) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }
  
  lastScroll = currentScroll;
  updateActiveNavLink();
  parallaxEffect();
});

if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  backToTop.addEventListener('focus', (e) => {
    e.target.style.outline = '3px solid var(--primary-color)';
  });
}

const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.querySelector('.nav-menu');

if (mobileMenuToggle && navMenu) {
  mobileMenuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    const icon = mobileMenuToggle.querySelector('i');
    if (icon) {
      icon.classList.toggle('fa-bars');
      icon.classList.toggle('fa-times');
    }
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      const icon = mobileMenuToggle.querySelector('i');
      if (icon) {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
    });
  });
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#' || href === '#!') {
      e.preventDefault();
      return;
    }
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const offsetTop = target.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  });
});

function updateActiveNavLink() {
  const sections = document.querySelectorAll('.section');
  const navLinks = document.querySelectorAll('.nav-link');
  let current = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (window.pageYOffset >= sectionTop - 200) {
      current = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

function parallaxEffect() {
  const scrolled = window.pageYOffset;
  const hero = document.querySelector('.hero');
  if (hero) {
    hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    hero.style.opacity = 1 - scrolled / 800;
  }
}

const typewriterTexts = ['Data Scientist', 'Machine Learning Enthusiast', 'Data Analyst'];
let typewriterIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typewriterElement = document.getElementById('typewriter');

function typewriter() {
  if (!typewriterElement) return;
  
  const currentText = typewriterTexts[typewriterIndex];
  
  if (isDeleting) {
    typewriterElement.textContent = currentText.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typewriterElement.textContent = currentText.substring(0, charIndex + 1);
    charIndex++;
  }
  
  let typeSpeed = isDeleting ? 50 : 100;
  
  if (!isDeleting && charIndex === currentText.length) {
    typeSpeed = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    typewriterIndex = (typewriterIndex + 1) % typewriterTexts.length;
    typeSpeed = 500;
  }
  
  setTimeout(typewriter, typeSpeed);
}

if (typewriterElement) {
  setTimeout(() => typewriter(), 1000);
}

const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting && !entry.target.classList.contains('visible')) {
      entry.target.classList.add('visible');
      
      if (entry.target.id === 'about') {
        animateCounters();
      }
      
      if (entry.target.id === 'education' || entry.target.id === 'experience') {
        const items = entry.target.querySelectorAll('.education-item, .experience-item');
        items.forEach((item, index) => {
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
          }, index * 150);
        });
      }
    }
  });
}, observerOptions);

document.querySelectorAll('.section').forEach(section => {
  observer.observe(section);
});

function checkInitialVisibility() {
  const sections = document.querySelectorAll('.section');
  sections.forEach((section, index) => {
    const rect = section.getBoundingClientRect();
    const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
    if (isVisible && !section.classList.contains('visible')) {
      setTimeout(() => {
        section.classList.add('visible');
        if (section.id === 'about') {
          animateCounters();
        }
      }, index * 50);
    }
  });
}

window.addEventListener('load', () => {
  checkInitialVisibility();
  setTimeout(checkInitialVisibility, 100);
  setTimeout(checkInitialVisibility, 500);
});

window.addEventListener('DOMContentLoaded', () => {
  checkInitialVisibility();
});

function animateCounters() {
  const counters = document.querySelectorAll('.stat-number');
  
  counters.forEach(counter => {
    if (counter.dataset.animated === 'true') return;
    counter.dataset.animated = 'true';
    
    const target = parseInt(counter.getAttribute('data-target')) || parseInt(counter.textContent) || 0;
    if (target === 0) return;
    
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const updateCounter = () => {
      current += increment;
      if (current < target) {
        counter.textContent = Math.floor(current) + '+';
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target + '+';
      }
    };
    
    updateCounter();
  });
}

const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    const filterValue = button.getAttribute('data-filter');
    
    projectCards.forEach((card, index) => {
      if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
        card.style.display = 'flex';
        card.style.opacity = '0';
        card.style.visibility = 'visible';
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.animation = 'fadeInUp 0.5s ease';
        }, index * 50);
      } else {
        card.style.display = 'none';
        card.style.opacity = '0';
        card.style.visibility = 'hidden';
      }
    });
  });
});

const projectModal = document.getElementById('projectModal');
const modalClose = document.getElementById('modalClose');
const viewDetailsButtons = document.querySelectorAll('.btn-view-details');

function openProjectModal(projectId) {
  if (!projectModal) return;
  const project = projectData[projectId];
  if (!project) return;
  
  const modalTitle = document.getElementById('modalTitle');
  const modalProblem = document.getElementById('modalProblem');
  const modalDetails = document.getElementById('modalDetails');
  const modalTech = document.getElementById('modalTech');
  const modalRole = document.getElementById('modalRole');
  const modalGitHub = document.getElementById('modalGitHub');
  const modalDemo = document.getElementById('modalDemo');
  
  if (modalTitle) modalTitle.textContent = project.title;
  if (modalProblem) modalProblem.textContent = project.problem;
  
  if (modalDetails) {
    modalDetails.innerHTML = '<ul></ul>';
    project.details.forEach(detail => {
      const li = document.createElement('li');
      li.textContent = detail;
      modalDetails.querySelector('ul').appendChild(li);
    });
  }
  
  if (modalTech) {
    modalTech.innerHTML = '';
    project.tech.forEach(tech => {
      const badge = document.createElement('span');
      badge.className = 'tech-badge';
      badge.textContent = tech;
      modalTech.appendChild(badge);
    });
  }
  
  if (modalRole) {
    modalRole.innerHTML = `
      <h4>Role & Impact</h4>
      <p><strong>Role:</strong> ${project.role}</p>
      <p><strong>Impact:</strong> ${project.impact}</p>
    `;
  }
  
  if (modalGitHub) modalGitHub.href = project.github;
  if (modalDemo) modalDemo.href = project.demo;
  
  projectModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
  if (projectModal) {
    projectModal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

if (viewDetailsButtons.length > 0) {
  viewDetailsButtons.forEach(button => {
    button.addEventListener('click', () => {
      const projectId = button.getAttribute('data-project');
      openProjectModal(projectId);
    });
  });
}

if (modalClose) {
  modalClose.addEventListener('click', () => {
    closeProjectModal();
  });
}

if (projectModal) {
  projectModal.addEventListener('click', (e) => {
    if (e.target === projectModal) {
      closeProjectModal();
    }
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && projectModal && projectModal.classList.contains('active')) {
    closeProjectModal();
  }
});

if (window.innerWidth >= 769 && projectCards.length > 0) {
  projectCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

let currentTestimonial = 0;
let autoSlideInterval = null;
const testimonialCards = document.querySelectorAll('.testimonial-card');
const carouselPrev = document.getElementById('carouselPrev');
const carouselNext = document.getElementById('carouselNext');
const dots = document.querySelectorAll('.dot');

function showTestimonial(index) {
  if (testimonialCards.length === 0) return;
  
  const safeIndex = index % testimonialCards.length;
  testimonialCards.forEach((card, i) => {
    card.classList.toggle('active', i === safeIndex);
  });
  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === safeIndex);
  });
  currentTestimonial = safeIndex;
}

if (carouselPrev) {
  carouselPrev.addEventListener('click', () => {
    if (testimonialCards.length > 0) {
      const newIndex = (currentTestimonial - 1 + testimonialCards.length) % testimonialCards.length;
      showTestimonial(newIndex);
    }
  });
}

if (carouselNext) {
  carouselNext.addEventListener('click', () => {
    if (testimonialCards.length > 0) {
      const newIndex = (currentTestimonial + 1) % testimonialCards.length;
      showTestimonial(newIndex);
    }
  });
}

if (dots.length > 0) {
  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      showTestimonial(index);
    });
  });
}

function startAutoSlide() {
  if (autoSlideInterval) {
    clearInterval(autoSlideInterval);
  }
  if (testimonialCards.length > 0) {
    autoSlideInterval = setInterval(() => {
      const newIndex = (currentTestimonial + 1) % testimonialCards.length;
      showTestimonial(newIndex);
    }, 5000);
  }
}

function stopAutoSlide() {
  if (autoSlideInterval) {
    clearInterval(autoSlideInterval);
    autoSlideInterval = null;
  }
}

if (testimonialCards.length > 0) {
  startAutoSlide();
  
  const testimonialsSection = document.querySelector('.testimonials');
  if (testimonialsSection) {
    const testimonialsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          startAutoSlide();
        } else {
          stopAutoSlide();
        }
      });
    }, { threshold: 0.5 });
    
    testimonialsObserver.observe(testimonialsSection);
  }
}

const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');
const submitBtn = document.getElementById('submitBtn');

// Web3Forms Configuration
// IMPORTANT: Get your access key from https://web3forms.com/
// 1. Go to https://web3forms.com/
// 2. Enter your email: chakradharviswa615@gmail.com
// 3. Copy the access key and replace 'YOUR_ACCESS_KEY' below
const WEB3FORMS_ACCESS_KEY = 'b5c84891-1982-4150-ac42-095320edc08d'; // Replace with your Web3Forms access key

function showFormMessage(message, type) {
  if (formMessage) {
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;
    formMessage.style.display = 'block';
  }
}

if (contactForm && submitBtn) {
  const btnText = submitBtn.querySelector('.btn-text');
  const btnSpinner = submitBtn.querySelector('.btn-spinner');
  
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    
    const nameValue = name ? name.value.trim() : '';
    const emailValue = email ? email.value.trim() : '';
    const messageValue = message ? message.value.trim() : '';
    
    if (!nameValue || !emailValue || !messageValue) {
      showFormMessage('Please fill in all fields.', 'error');
      return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailValue)) {
      showFormMessage('Please enter a valid email address.', 'error');
      return;
    }
    
    if (btnText) btnText.style.display = 'none';
    if (btnSpinner) btnSpinner.style.display = 'inline-flex';
    submitBtn.disabled = true;
    
    try {
      // Check if Web3Forms is configured
      if (WEB3FORMS_ACCESS_KEY === 'YOUR_ACCESS_KEY') {
        throw new Error('Web3Forms is not configured. Please get your access key from https://web3forms.com/ and update WEB3FORMS_ACCESS_KEY in script.js');
      }
      
      // Get honeypot value (should be empty/false for real users)
      const botcheck = contactForm.querySelector('input[name="botcheck"]');
      const botcheckValue = botcheck ? botcheck.checked : false;
      
      // Send email using Web3Forms
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New Contact Form Message from ${nameValue}`,
          from_name: nameValue,
          email: emailValue,
          message: messageValue,
          botcheck: botcheckValue
        })
      });
      
      const result = await response.json();
      
      if (result.success) {
        // Success
        showFormMessage('Thank you for your message! I\'ll get back to you soon.', 'success');
        contactForm.reset();
      } else {
        throw new Error(result.message || 'Failed to send message');
      }
      
    } catch (error) {
      console.error('Email sending error:', error);
      showFormMessage(
        error.message || 'Failed to send message. Please try again later or contact me directly at chakradharviswa615@gmail.com',
        'error'
      );
    } finally {
      // Reset button state
      if (btnText) btnText.style.display = 'inline-flex';
      if (btnSpinner) btnSpinner.style.display = 'none';
      submitBtn.disabled = false;
      
      // Hide message after 5 seconds
      setTimeout(() => {
        if (formMessage) formMessage.style.display = 'none';
      }, 5000);
    }
  });
}

document.querySelectorAll('.skill-item').forEach(item => {
  item.addEventListener('mouseenter', function() {
    if (!this.style.transform || !this.style.transform.includes('translateY')) {
      this.style.transform = 'translateY(-5px) scale(1.05)';
    }
  });
  item.addEventListener('mouseleave', function() {
    if (this.style.transform && this.style.transform.includes('translateY')) {
      this.style.transform = '';
    }
  });
});

function initParticles() {
  if (window.innerWidth < 768) {
    return;
  }
  
  const canvas = document.getElementById('particles-canvas');
  if (!canvas || !window.THREE) return;
  
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
  
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  
  const particlesGeometry = new THREE.BufferGeometry();
  const particlesCount = window.innerWidth < 768 ? 500 : 2000;
  const posArray = new Float32Array(particlesCount * 3);
  
  for (let i = 0; i < particlesCount * 3; i++) {
    posArray[i] = (Math.random() - 0.5) * 50;
  }
  
  particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
  
  const particlesMaterial = new THREE.PointsMaterial({
    size: 0.05,
    color: 0xff004f,
    transparent: true,
    opacity: 0.6,
    blending: THREE.AdditiveBlending
  });
  
  const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
  scene.add(particlesMesh);
  
  camera.position.z = 5;
  
  function animate() {
    requestAnimationFrame(animate);
    particlesMesh.rotation.x += 0.0005;
    particlesMesh.rotation.y += 0.0005;
    const positions = particlesGeometry.attributes.position.array;
    for (let i = 0; i < particlesCount * 3; i += 3) {
      positions[i + 1] += Math.sin(Date.now() * 0.001 + i) * 0.001;
    }
    particlesGeometry.attributes.position.needsUpdate = true;
    renderer.render(scene, camera);
  }
  
  window.addEventListener('resize', () => {
    if (window.innerWidth < 768) {
      renderer.dispose();
      return;
    }
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
  
  animate();
}

window.addEventListener('load', () => {
  const hero = document.querySelector('.hero-content');
  if (hero) {
    hero.style.animation = 'fadeInUp 1.2s ease';
  }
  
  checkInitialVisibility();
  
  setTimeout(() => {
    const allSections = document.querySelectorAll('.section');
    allSections.forEach((section, index) => {
      if (!section.classList.contains('visible')) {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight * 1.5) {
          setTimeout(() => {
            section.classList.add('visible');
            if (section.id === 'about') {
              animateCounters();
            }
            if (section.id === 'education' || section.id === 'experience') {
              const items = section.querySelectorAll('.education-item, .experience-item');
              items.forEach((item, idx) => {
                setTimeout(() => {
                  item.style.opacity = '1';
                  item.style.transform = 'translateX(0)';
                }, idx * 150);
              });
            }
          }, index * 100);
        }
      }
    });
  }, 300);
  
  setTimeout(() => {
    initParticles();
  }, 500);
});

const style = document.createElement('style');
style.textContent = `
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;
document.head.appendChild(style);

