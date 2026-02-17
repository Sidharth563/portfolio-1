// ===========================
// PARTICLE ANIMATION
// ===========================
class ParticleSystem {
  constructor() {
    this.canvas = document.getElementById('particles-canvas');
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.particleCount = 100;

    this.resize();
    this.init();
    this.animate();

    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  init() {
    this.particles = [];
    for (let i = 0; i < this.particleCount; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.5 + 0.2
      });
    }
  }

  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    this.particles.forEach(particle => {
      // Update position
      particle.x += particle.vx;
      particle.y += particle.vy;

      // Wrap around edges
      if (particle.x < 0) particle.x = this.canvas.width;
      if (particle.x > this.canvas.width) particle.x = 0;
      if (particle.y < 0) particle.y = this.canvas.height;
      if (particle.y > this.canvas.height) particle.y = 0;

      // Draw particle
      this.ctx.beginPath();
      this.ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = `rgba(168, 85, 247, ${particle.opacity})`;
      this.ctx.fill();
    });

    // Draw connections
    this.particles.forEach((p1, i) => {
      this.particles.slice(i + 1).forEach(p2 => {
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 150) {
          this.ctx.beginPath();
          this.ctx.moveTo(p1.x, p1.y);
          this.ctx.lineTo(p2.x, p2.y);
          this.ctx.strokeStyle = `rgba(59, 130, 246, ${0.2 * (1 - distance / 150)})`;
          this.ctx.lineWidth = 0.5;
          this.ctx.stroke();
        }
      });
    });

    requestAnimationFrame(() => this.animate());
  }
}

// ===========================
// NAVIGATION
// ===========================
const navbar = document.getElementById('navbar');
const navLinks = document.getElementById('navLinks');
const mobileMenuToggle = document.getElementById('mobileMenuToggle');

// Navbar scroll effect
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Mobile menu toggle
mobileMenuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

// Smooth scroll with offset for fixed navbar
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const offsetTop = target.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  });
});

// ===========================
// SCROLL ANIMATIONS
// ===========================
// ===========================
// SCROLL ANIMATIONS
// ===========================
// Old observer removed

// ===========================
// STAGGERED ANIMATIONS & INITIALIZE
// ===========================
document.addEventListener('DOMContentLoaded', () => {
  // Initialize particle system
  new ParticleSystem();

  // Add delay classes to grid items for staggered effect
  const staggerGroups = [
    document.querySelectorAll('.skills-grid .card'),
    document.querySelectorAll('.nav-links li'),
    document.querySelectorAll('.contact-links a')
  ];

  staggerGroups.forEach(group => {
    group.forEach((item, index) => {
      item.classList.add('fade-in');
      const delay = Math.min((index + 1) * 100, 500);
      item.classList.add(`delay-${delay}`);
    });
  });

  // Observe all fade-in elements (now including dynamic ones)
  document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
  });

  // Add hover effect to cards
  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mouseenter', function () {
      this.style.transform = 'translateY(-8px) scale(1.02)';
    });

    card.addEventListener('mouseleave', function () {
      this.style.transform = 'translateY(0) scale(1)';
    });
  });

  // Add ripple effect to buttons
  document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function (e) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
      ripple.classList.add('ripple');

      this.appendChild(ripple);

      setTimeout(() => ripple.remove(), 600);
    });
  });
});

// ===========================
// TYPING ANIMATION FOR HERO
// ===========================
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
  const originalText = heroTitle.textContent;
  heroTitle.textContent = '';
  let charIndex = 0;

  function typeWriter() {
    if (charIndex < originalText.length) {
      heroTitle.textContent += originalText.charAt(charIndex);
      charIndex++;
      setTimeout(typeWriter, 50);
    }
  }

  // Start typing animation after a short delay
  setTimeout(typeWriter, 500);
}

// ===========================
// PERFORMANCE OPTIMIZATION
// ===========================
// Reduce particle count on mobile devices
if (window.innerWidth < 768) {
  const particleSystem = document.getElementById('particles-canvas');
  if (particleSystem) {
    particleSystem.style.opacity = '0.3';
  }
}

// ===========================
// DATA STORE (BACKEND SIMULATION)
// ===========================
const portfolioData = {
  profile: {
    name: "Sidharth Surjya Narayan Gouda",
    role: "Computer Science Student | AI Enthusiast",
    email: "sidharthagouda290@gmail.com",
    phone: "+91 8144952303",
    location: "Brahmapur, Odisha, India",
    university: "NIST University",
    skills: ["AI for Business", "Generative AI", "Microsoft Copilot"]
  },
  chatResponses: {
    greetings: ["Hello! 👋 How can I assist you with Sidharth's portfolio?", "Hi there! I'm Sidharth's AI assistant. Ask me anything!"],
    fallback: "I'm focusing on Sidharth's professional background. Could you ask about his skills, education, or projects?",
    keywords: [
      { terms: ["name", "who"], response: "I'm Sidharth's AI assistant! He is a Computer Science student at NIST University." },
      { terms: ["email", "contact", "phone", "reach"], response: "You can reach him at sidharthagouda290@gmail.com or +91 8144952303." },
      { terms: ["skill", "stack", "expertise", "what can"], response: "He specializes in AI for Business, Generative AI, and Microsoft Copilot." },
      { terms: ["education", "study", "university", "college"], response: "He is pursuing B.Tech in Computer Science at NIST University (2024-2028)." },
      { terms: ["certification", "certificate", "qualified"], response: "Sidharth has earned the 'Career Essentials in Generative AI' certification from Microsoft and LinkedIn." },
      { terms: ["project", "work", "portfolio"], response: "Sidharth is actively building his portfolio with projects in AI and technology. Feel free to reach out to discuss potential collaborations!" },
      { terms: ["location", "where", "from"], response: "Sidharth is based in Brahmapur, Odisha, India, where he's studying at NIST University." },
      { terms: ["ai", "artificial intelligence", "generative"], response: "Sidharth is deeply passionate about AI and Generative AI! He's exploring cutting-edge technologies and their applications." },
      { terms: ["thank", "thanks"], response: "You're welcome! Feel free to ask if you have any other questions about Sidharth. 😊" },
      { terms: ["help", "?"], response: "I can help you with information about:\n• Sidharth's education and background\n• Skills and expertise\n• Certifications\n• Contact information\n• Projects and interests" }
    ]
  }
};

// ===========================
// SCROLL ANIMATIONS (FUTURISTIC)
// ===========================
const observerOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Optional: Add glitch effect on reveal
      if (entry.target.tagName === 'H2') {
        entry.target.classList.add('glitch-text');
        setTimeout(() => entry.target.classList.remove('glitch-text'), 1000);
      }
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// ===========================
// STAGGERED ANIMATIONS
// ===========================
document.addEventListener('DOMContentLoaded', () => {
  // Add delay classes to grid items for staggered effect
  const staggerGroups = [
    document.querySelectorAll('.skills-grid .card'),
    document.querySelectorAll('.nav-links li'),
    document.querySelectorAll('.contact-links a')
  ];

  staggerGroups.forEach(group => {
    group.forEach((item, index) => {
      item.classList.add('fade-in');
      // Max delay up to 500ms (index 0-4)
      const delay = Math.min((index + 1) * 100, 500);
      item.classList.add(`delay-${delay}`);
    });
  });
});


// ===========================
// CHATBOT FUNCTIONALITY
// ===========================
const chatbotToggle = document.getElementById('chatbotToggle');
const chatbotContainer = document.getElementById('chatbotContainer');
const chatbotMinimize = document.getElementById('chatbotMinimize');
const chatbotInput = document.getElementById('chatbotInput');
const chatbotSend = document.getElementById('chatbotSend');
const chatbotMessages = document.getElementById('chatbotMessages');

// Toggle chatbot visibility
chatbotToggle.addEventListener('click', () => {
  chatbotContainer.classList.add('active');
  chatbotToggle.style.display = 'none';
  chatbotInput.focus();
});

// Minimize chatbot
chatbotMinimize.addEventListener('click', () => {
  chatbotContainer.classList.remove('active');
  chatbotToggle.style.display = 'flex';
});

// Add message to chat
function addMessage(content, isUser = false) {
  const messageDiv = document.createElement('div');
  messageDiv.className = `chatbot-message ${isUser ? 'user-message' : 'bot-message'}`;

  const avatar = document.createElement('div');
  avatar.className = 'message-avatar';
  avatar.textContent = isUser ? '👤' : '🤖';

  const messageContent = document.createElement('div');
  messageContent.className = 'message-content';
  messageContent.textContent = content;

  messageDiv.appendChild(avatar);
  messageDiv.appendChild(messageContent);
  chatbotMessages.appendChild(messageDiv);

  // Scroll to bottom
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

// Bot responses based on keywords
// Bot responses based on keywords
function getBotResponse(userMessage) {
  const message = userMessage.toLowerCase();

  // Check keywords from data store
  for (const intent of portfolioData.chatResponses.keywords) {
    if (intent.terms.some(term => message.includes(term))) {
      return intent.response;
    }
  }

  // Greetings
  if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
    return portfolioData.chatResponses.greetings[Math.floor(Math.random() * portfolioData.chatResponses.greetings.length)];
  }

  return portfolioData.chatResponses.fallback;
}

// Send message
function sendMessage() {
  const message = chatbotInput.value.trim();
  if (!message) return;

  // Add user message
  addMessage(message, true);
  chatbotInput.value = '';

  // Simulate typing delay
  setTimeout(() => {
    const response = getBotResponse(message);
    addMessage(response, false);
  }, 500);
}

// Send button click
chatbotSend.addEventListener('click', sendMessage);

// Enter key to send
chatbotInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    sendMessage();
  }
});
