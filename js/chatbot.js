/**
 * ============================================================
 *  CHATBOT.JS — Smart AI assistant using portfolio data
 * ============================================================
 */

class PortfolioChatbot {
  constructor(data) {
    this.data = data;
    this.isOpen = false;
    this.messages = [];
    this.typingDelay = 800;
    this.init();
  }

  init() {
    this.createHTML();
    this.bindEvents();
    setTimeout(() => this.addMessage('bot', this.data.chatbot.greeting), 500);
  }

  createHTML() {
    const container = document.createElement('div');
    container.innerHTML = `
      <div class="chatbot-widget" id="chatbotWidget">
        <button class="chatbot-toggle" id="chatbotToggle" aria-label="Open chat">
          <span class="chatbot-icon open-icon">💬</span>
          <span class="chatbot-icon close-icon" style="display:none">✕</span>
          <span class="chatbot-badge" id="chatbotBadge">1</span>
        </button>
        <div class="chatbot-window" id="chatbotWindow">
          <div class="chatbot-header">
            <div class="chatbot-avatar">🤖</div>
            <div class="chatbot-info">
              <span class="chatbot-name">Sara — AI Assistant</span>
              <span class="chatbot-status">
                <span class="status-dot"></span> Online
              </span>
            </div>
            <button class="chatbot-close" id="chatbotClose">✕</button>
          </div>
          <div class="chatbot-messages" id="chatbotMessages"></div>
          <div class="chatbot-quick-replies" id="quickReplies"></div>
          <div class="chatbot-input-area">
            <input type="text" id="chatbotInput" placeholder="Ask me anything..." autocomplete="off" />
            <button id="chatbotSend">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(container);
    this.renderQuickReplies();
  }

  renderQuickReplies() {
    const container = document.getElementById('quickReplies');
    if (!container) return;
    container.innerHTML = this.data.chatbot.quickReplies.map(r =>
      `<button class="quick-reply-btn" onclick="chatbot.handleInput('${r}')">${r}</button>`
    ).join('');
  }

  bindEvents() {
    document.getElementById('chatbotToggle')?.addEventListener('click', () => this.toggle());
    document.getElementById('chatbotClose')?.addEventListener('click', () => this.close());
    document.getElementById('chatbotSend')?.addEventListener('click', () => this.sendMessage());
    document.getElementById('chatbotInput')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') this.sendMessage();
    });
  }

  toggle() {
    this.isOpen ? this.close() : this.open();
  }

  open() {
    this.isOpen = true;
    document.getElementById('chatbotWindow')?.classList.add('active');
    document.querySelector('.open-icon').style.display = 'none';
    document.querySelector('.close-icon').style.display = 'block';
    const badge = document.getElementById('chatbotBadge');
    if (badge) badge.style.display = 'none';
    document.getElementById('chatbotInput')?.focus();
  }

  close() {
    this.isOpen = false;
    document.getElementById('chatbotWindow')?.classList.remove('active');
    document.querySelector('.open-icon').style.display = 'block';
    document.querySelector('.close-icon').style.display = 'none';
  }

  addMessage(sender, text) {
    const messagesEl = document.getElementById('chatbotMessages');
    if (!messagesEl) return;

    const msg = document.createElement('div');
    msg.className = `chat-message ${sender}-message`;
    msg.innerHTML = `
      ${sender === 'bot' ? '<span class="chat-avatar">🤖</span>' : ''}
      <div class="chat-bubble">${text}</div>
    `;
    messagesEl.appendChild(msg);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  showTyping() {
    const messagesEl = document.getElementById('chatbotMessages');
    const typing = document.createElement('div');
    typing.className = 'chat-message bot-message typing-indicator';
    typing.id = 'typingIndicator';
    typing.innerHTML = `<span class="chat-avatar">🤖</span><div class="chat-bubble"><span></span><span></span><span></span></div>`;
    messagesEl.appendChild(typing);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  removeTyping() {
    document.getElementById('typingIndicator')?.remove();
  }

  sendMessage() {
    const input = document.getElementById('chatbotInput');
    const text = input?.value.trim();
    if (!text) return;
    this.handleInput(text);
    if (input) input.value = '';
  }

  handleInput(text) {
    if (!this.isOpen) this.open();
    this.addMessage('user', text);
    this.showTyping();
    setTimeout(() => {
      this.removeTyping();
      const response = this.getResponse(text.toLowerCase());
      this.addMessage('bot', response);
    }, this.typingDelay);
  }

  getResponse(input) {
    const d = this.data;

    // Skills
    if (input.includes('skill') || input.includes('know') || input.includes('tech') || input.includes('language')) {
      const topSkills = d.skills.categories.flatMap(c => c.items).sort((a, b) => b.level - a.level).slice(0, 5);
      return `Saravanan's top skills are:<br><br>${topSkills.map(s => `• <strong>${s.name}</strong> — ${s.level}%`).join('<br>')}<br><br>He's strongest in <strong>Java, MySQL, and HTML/CSS</strong>! 💪`;
    }

    // Projects
    if (input.includes('project') || input.includes('build') || input.includes('built') || input.includes('made') || input.includes('work')) {
      const projects = d.projects.map(p => `• <strong>${p.title}</strong> — ${p.subtitle}`).join('<br>');
      return `Saravanan has built ${d.projects.length} impressive projects:<br><br>${projects}<br><br>The Helios dashboard is the most unique one — combining hardware & software! 🔥`;
    }

    // Helios
    if (input.includes('helios') || input.includes('truck') || input.includes('energy') || input.includes('esp32') || input.includes('solar')) {
      const p = d.projects[0];
      return `The <strong>Helios V-Core Matrix</strong> is Saravanan's most impressive project! 🚀<br><br>It's a real-time energy monitoring dashboard for trucks using solar + inductive charging. Built with ESP32, Arduino, and a live web dashboard.<br><br>He was the <strong>sole software developer</strong> on the team!`;
    }

    // MyApp
    if (input.includes('myapp') || input.includes('dashboard') || input.includes('student') || input.includes('app')) {
      return `<strong>MyApp</strong> is an all-in-one student dashboard with:<br>• 📅 Exam timetable<br>• 💰 Expense calculator<br>• 📰 News feed<br>• 📂 Document storage<br>• 📝 Notes section<br><br>Built with HTML, CSS, JavaScript, and Supabase as a solo project! 🎯`;
    }

    // Education
    if (input.includes('education') || input.includes('college') || input.includes('degree') || input.includes('study') || input.includes('cgpa') || input.includes('gpa')) {
      return `Saravanan is pursuing <strong>B.E. Electronics & Electrical Engineering</strong> at <strong>Dr. N.G.P Institute of Technology</strong>.<br><br>📊 CGPA: <strong>8.40</strong> (up to 5th semester)<br>🏅 <strong>Only EEE student</strong> selected for the Advanced IT Training Batch!<br>📅 Graduating: 2027`;
    }

    // Available / Hire
    if (input.includes('hire') || input.includes('available') || input.includes('job') || input.includes('intern') || input.includes('recruit') || input.includes('work with')) {
      return `Yes! Saravanan is <strong>actively available</strong> for internships and full-time Software Engineer / Full Stack Developer roles! 🎯<br><br>He's open to any location and ready to join immediately.<br><br>📧 Contact him via the form below or on <a href="${d.personal.links.linkedin}" target="_blank">LinkedIn</a>!`;
    }

    // What makes different
    if (input.includes('different') || input.includes('unique') || input.includes('special') || input.includes('why hire') || input.includes('stand out')) {
      return `What makes Saravanan truly unique? 🌟<br><br>• He's an <strong>EEE engineer who self-taught full-stack development</strong><br>• He builds real hardware AND software (ESP32 + dashboards)<br>• He's <strong>self-driven</strong> — no monitoring needed<br>• <strong>Only EEE student</strong> in the Advanced IT batch<br>• Quick learner — adapts to any technology fast`;
    }

    // Contact
    if (input.includes('contact') || input.includes('email') || input.includes('reach') || input.includes('connect') || input.includes('linkedin')) {
      return `You can reach Saravanan through:<br><br>• 💼 <a href="${d.personal.links.linkedin}" target="_blank">LinkedIn</a><br>• 🐙 <a href="${d.personal.links.github}" target="_blank">GitHub</a><br>• 💻 <a href="${d.personal.links.leetcode}" target="_blank">LeetCode</a><br>• 📬 Contact form below on this page!`;
    }

    // Achievements
    if (input.includes('achiev') || input.includes('award') || input.includes('win') || input.includes('accomplish')) {
      return `Saravanan's key achievements:<br><br>${d.achievements.slice(0, 4).map(a => `${a.icon} <strong>${a.title}</strong>`).join('<br>')}<br><br>Pretty impressive for a 3rd-year student! 🏆`;
    }

    // Experience
    if (input.includes('experience') || input.includes('internship') || input.includes('work experience')) {
      return `Saravanan's experience includes:<br><br>• 🔌 <strong>IoT Internship</strong> at Triox Technology<br>• ⚡ <strong>Software Lead</strong> — Helios Project<br>• 🎓 <strong>Student Coordinator</strong> — EEE Department events<br>• 🛡️ <strong>Road Safety Club</strong> Member`;
    }

    // Java
    if (input.includes('java')) {
      return `Java is Saravanan's strongest programming language — <strong>90% proficiency</strong>! 💪<br><br>He's particularly strong in arrays and string manipulation. Java fundamentals are solid for backend and software engineering roles.`;
    }

    // Hello / Hi / greet
    if (input.includes('hi') || input.includes('hello') || input.includes('hey') || input.includes('hii')) {
      return `Hello there! 👋 I'm Sara, Saravanan's portfolio assistant!<br><br>I can tell you about his:<br>• 🚀 Projects<br>• 💻 Skills<br>• 🎓 Education<br>• 🏆 Achievements<br><br>What would you like to know?`;
    }

    // Default fallback
    return d.chatbot.fallback;
  }
}
