/**
 * ============================================================
 *  RENDERER.JS — Reads data.js and builds every section
 *  To update content: edit data.js only
 * ============================================================
 */

class PortfolioRenderer {
  constructor(data) {
    this.data = data;
  }

  // ── HERO ──────────────────────────────────────────────────
  renderHero() {
    const { personal, education } = this.data;
    const el = document.getElementById("heroContent");
    if (!el) return;

    el.innerHTML = `
      <div class="hero-badge">
        <span class="badge-dot"></span>
        ${personal.availableText}
      </div>
      <h1 class="hero-name">
        <span class="name-greeting">Hi, I'm</span>
        <span class="name-highlight">${personal.name}</span>
      </h1>
      <div class="hero-roles">
        <span class="role-item" id="typedRole"></span><span class="cursor-blink">|</span>
      </div>
      <p class="hero-description">${personal.about[0]}</p>
      <div class="hero-cta">
        <a href="#projects" class="btn btn-primary">
          <span>View My Work</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
        </a>
        <a href="${personal.links.resume}" download class="btn btn-secondary" id="resumeBtn">
          <span>Download Resume</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
        </a>
        <a href="#contact" class="btn btn-ghost">Contact Me</a>
      </div>
      <div class="hero-links">
        <a href="${personal.links.github}" target="_blank" class="hero-link-icon" title="GitHub">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
        </a>
        <a href="${personal.links.linkedin}" target="_blank" class="hero-link-icon" title="LinkedIn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
        </a>
        <a href="${personal.links.leetcode}" target="_blank" class="hero-link-icon" title="LeetCode">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"/></svg>
        </a>
      </div>
    `;

    this.startTypingEffect([
      "Software Developer",
      "Full Stack Developer",
    ]);
  }

  startTypingEffect(roles) {
    let roleIndex = 0,
      charIndex = 0,
      isDeleting = false;
    const el = document.getElementById("typedRole");
    if (!el) return;

    const type = () => {
      const current = roles[roleIndex];
      if (isDeleting) {
        el.textContent = current.substring(0, charIndex - 1);
        charIndex--;
      } else {
        el.textContent = current.substring(0, charIndex + 1);
        charIndex++;
      }
      let delay = isDeleting ? 60 : 100;
      if (!isDeleting && charIndex === current.length) {
        delay = 2000;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 400;
      }
      setTimeout(type, delay);
    };
    type();
  }

  // ── ABOUT ─────────────────────────────────────────────────
  renderAbout() {
    const { personal, education } = this.data;
    const el = document.getElementById("aboutContent");
    if (!el) return;

    el.innerHTML = `
      <div class="about-grid">
        <div class="about-text">
          <div class="section-badge">About Me</div>
          <h2 class="section-title">Engineering Mind.<br><span class="gradient-text">Developer Soul.</span></h2>
          ${personal.about.map((p) => `<p class="about-para">${p}</p>`).join("")}
          <div class="about-stats">
            <div class="stat-card">
              <span class="stat-number">8.40</span>
              <span class="stat-label">CGPA</span>
            </div>
            <div class="stat-card">
              <span class="stat-number">${this.data.projects.length}+</span>
              <span class="stat-label">Projects</span>
            </div>
            <div class="stat-card">
              <span class="stat-number">${this.data.achievements.length}+</span>
              <span class="stat-label">Achievements</span>
            </div>
            <div class="stat-card">
              <span class="stat-number">2027</span>
              <span class="stat-label">Graduating</span>
            </div>
          </div>
        </div>
        <div class="about-card-side">
          <div class="about-info-card">
            <div class="info-card-header">
              <div class="info-avatar">SR</div>
              <div>
                <div class="info-name">${personal.name}</div>
                <div class="info-role">${personal.role}</div>
              </div>
            </div>
            <div class="info-details">
              <div class="info-row">
                <span class="info-icon">🎓</span>
                <div>
                  <div class="info-label">College</div>
                  <div class="info-value">${education.college}</div>
                </div>
              </div>
              <div class="info-row">
                <span class="info-icon">📚</span>
                <div>
                  <div class="info-label">Degree</div>
                  <div class="info-value">${education.degree}</div>
                </div>
              </div>
              <div class="info-row">
                <span class="info-icon">📍</span>
                <div>
                  <div class="info-label">Location</div>
                  <div class="info-value">${personal.location}</div>
                </div>
              </div>
              <div class="info-row">
                <span class="info-icon">💼</span>
                <div>
                  <div class="info-label">Status</div>
                  <div class="info-value available">${personal.availableText}</div>
                </div>
              </div>
            </div>
            <div class="highlight-badge">
              🏅 ${education.highlight}
            </div>
          </div>
          <div class="certifications-card">
            <h4>Certifications</h4>
            <div class="cert-list">
              ${education.certifications
                .map(
                  (c) => `
                <div class="cert-item">
                  <span class="cert-icon">${c.icon}</span>
                  <div>
                    <div class="cert-name">${c.name}</div>
                    <div class="cert-issuer">${c.issuer}</div>
                  </div>
                </div>
              `,
                )
                .join("")}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // ── SKILLS ────────────────────────────────────────────────
  renderSkills() {
    const el = document.getElementById("skillsContent");
    if (!el) return;

    el.innerHTML = `
      <div class="section-header">
        <div class="section-badge">Technical Skills</div>
        <h2 class="section-title">My <span class="gradient-text">Tech Stack</span></h2>
        <p class="section-subtitle">Skills built through real projects and continuous self-learning</p>
      </div>
      <div class="skills-grid">
        ${this.data.skills.categories
          .map(
            (cat) => `
          <div class="skill-category-card reveal">
            <div class="skill-cat-header">
              <span class="skill-cat-icon">${cat.icon}</span>
              <h3 class="skill-cat-name">${cat.name}</h3>
            </div>
            <div class="skill-tags">
              ${cat.items
                .map(
                  (skill) => `
                <span class="skill-tag-pill">${skill.name}</span>
              `,
                )
                .join("")}
            </div>
          </div>
        `,
          )
          .join("")}
      </div>
    `;
  }

  // ── PROJECTS ──────────────────────────────────────────────
  renderProjects() {
    const el = document.getElementById("projectsContent");
    if (!el) return;

    const featured = this.data.projects.find((p) => p.highlight);
    const others = this.data.projects.filter((p) => !p.highlight);

    el.innerHTML = `
      <div class="section-header">
        <div class="section-badge">Projects</div>
        <h2 class="section-title">Things I've <span class="gradient-text">Built</span></h2>
        <p class="section-subtitle">Real projects solving real problems — from web apps to hardware systems</p>
      </div>

      ${
        featured
          ? `
        <div class="featured-project reveal">
          <div class="featured-badge">${featured.badge} Featured Project</div>
          <div class="featured-grid">
            <div class="featured-info">
              <div class="project-category-tag">${featured.category}</div>
              <h3 class="featured-title">${featured.title}</h3>
              <p class="featured-subtitle">${featured.subtitle}</p>
              <p class="featured-desc">${featured.description}</p>
              <div class="project-meta">
                <div class="meta-item">
                  <span class="meta-label">🎯 Problem</span>
                  <span class="meta-value">${featured.problem}</span>
                </div>
                <div class="meta-item">
                  <span class="meta-label">💡 Solution</span>
                  <span class="meta-value">${featured.solution}</span>
                </div>
                <div class="meta-item">
                  <span class="meta-label">👤 My Role</span>
                  <span class="meta-value">${featured.role}</span>
                </div>
              </div>
              <div class="tech-tags">
                ${featured.technologies.map((t) => `<span class="tech-tag">${t}</span>`).join("")}
              </div>
              <div class="project-links">
                ${featured.github ? `<a href="${featured.github}" target="_blank" class="btn btn-ghost btn-sm">🐙 GitHub</a>` : ""}
                ${featured.demo ? `<a href="${featured.demo}" target="_blank" class="btn btn-primary btn-sm">🚀 Live Demo</a>` : ""}
              </div>
            </div>
            <div class="featured-image">
              ${
                featured.image
                  ? `<img src="${featured.image}" alt="${featured.title}" class="project-img" />`
                  : `
                <div class="project-img-placeholder">
                  <span>⚡</span>
                  <span>Dashboard Screenshot</span>
                  <span class="placeholder-note">Add image to assets/images/helios.png</span>
                </div>
              `
              }
              <div class="featured-status">
                <span class="status-dot"></span> ${featured.status}
              </div>
            </div>
          </div>
        </div>
      `
          : ""
      }

      <div class="projects-grid">
        ${others
          .map(
            (p) => `
          <div class="project-card reveal" data-id="${p.id}">
            <div class="project-card-header">
              ${
                p.image
                  ? `<img src="${p.image}" alt="${p.title}" class="project-card-img" />`
                  : `
                <div class="project-card-img-placeholder">
                  <span class="project-placeholder-icon">${p.category.includes("EEE") || p.category.includes("Hardware") ? "⚡" : "🚀"}</span>
                </div>
              `
              }
              <span class="project-badge" style="background: ${p.badgeColor}22; color: ${p.badgeColor}; border-color: ${p.badgeColor}44">${p.badge}</span>
            </div>
            <div class="project-card-body">
              <div class="project-category-tag">${p.category}</div>
              <h3 class="project-card-title">${p.title}</h3>
              <p class="project-card-desc">${p.description.substring(0, 160)}...</p>
              <div class="project-role-tag">👤 ${p.role.split("—")[0].trim()}</div>
              <div class="tech-tags">
                ${p.technologies
                  .slice(0, 4)
                  .map((t) => `<span class="tech-tag">${t}</span>`)
                  .join("")}
                ${p.technologies.length > 4 ? `<span class="tech-tag">+${p.technologies.length - 4} more</span>` : ""}
              </div>
            </div>
            <div class="project-card-footer">
              <span class="project-status"><span class="status-dot"></span>${p.status}</span>
              <div class="project-footer-links">
                ${p.github ? `<a href="${p.github}" target="_blank" class="icon-link" title="GitHub">🐙</a>` : ""}
                ${p.demo ? `<a href="${p.demo}" target="_blank" class="icon-link" title="Live Demo">🚀</a>` : ""}
              </div>
            </div>
          </div>
        `,
          )
          .join("")}
      </div>
    `;
  }

  // ── TIMELINE ──────────────────────────────────────────────
  renderTimeline() {
    const el = document.getElementById("timelineContent");
    if (!el) return;

    el.innerHTML = `
      <div class="section-header">
        <div class="section-badge">My Journey</div>
        <h2 class="section-title">From Circuits to <span class="gradient-text">Code</span></h2>
        <p class="section-subtitle">Every milestone that shaped who I am today</p>
      </div>
      <div class="timeline-container">
        <div class="timeline-line"></div>
        ${this.data.timeline
          .map(
            (item, i) => `
          <div class="timeline-item ${item.side} reveal" style="--delay: ${i * 0.1}s">
            <div class="timeline-card">
              <div class="timeline-icon">${item.icon}</div>
              <div class="timeline-content">
                <div class="timeline-year">${item.year}</div>
                <h3 class="timeline-title">${item.title}</h3>
                <p class="timeline-desc">${item.description}</p>
              </div>
            </div>
            <div class="timeline-dot"></div>
          </div>
        `,
          )
          .join("")}
      </div>
    `;
  }

  // ── ACHIEVEMENTS ──────────────────────────────────────────
  renderAchievements() {
    const el = document.getElementById("achievementsContent");
    if (!el) return;

    el.innerHTML = `
      <div class="section-header">
        <div class="section-badge">Achievements</div>
        <h2 class="section-title">Milestones & <span class="gradient-text">Recognition</span></h2>
        <p class="section-subtitle">Recognition earned through hard work and dedication</p>
      </div>
      <div class="achievements-grid">
        ${this.data.achievements
          .map(
            (a, i) => `
          <div class="achievement-card reveal" style="--delay: ${i * 0.08}s">
            <div class="achievement-icon-wrap" style="background: ${a.color}18; border-color: ${a.color}33">
              <span class="achievement-icon">${a.icon}</span>
            </div>
            <div class="achievement-body">
              <div class="achievement-year">${a.year}</div>
              <h3 class="achievement-title">${a.title}</h3>
              <p class="achievement-desc">${a.description}</p>
            </div>
            <div class="achievement-glow" style="background: radial-gradient(circle at 50% 100%, ${a.color}15, transparent 70%)"></div>
          </div>
        `,
          )
          .join("")}
      </div>
    `;
  }

  // ── CERTIFICATIONS ────────────────────────────────────────
  renderCertifications() {
    const el = document.getElementById("certificationsContent");
    if (!el) return;
    const certs = this.data.certificationsList || [];
    if (certs.length === 0) return;

    el.innerHTML = `
      <div class="section-header">
        <div class="section-badge">Certifications</div>
        <h2 class="section-title">Licenses & <span class="gradient-text">Certificates</span></h2>
        <p class="section-subtitle">Click any certificate photo to view full credential details</p>
      </div>
      <div class="certifications-grid">
        ${certs
          .map((c, i) => {
            const safeTitle = (c.title || "").replace(/'/g, "\\'");
            const safeIssuer = (c.issuer || "").replace(/'/g, "\\'");
            const imgSrc = c.image || "";

            return `
            <div class="cert-card reveal" style="--delay: ${i * 0.08}s">
              <div class="cert-card-header">
                <div class="cert-card-icon">${c.icon || "📜"}</div>
                <span class="cert-card-badge">${c.year || "2024"}</span>
              </div>
              <div class="cert-card-body">
                <div class="cert-card-category">${c.category || "Certification"}</div>
                <h3 class="cert-card-title">${c.title}</h3>
                <div class="cert-card-issuer">🏛️ ${c.issuer}</div>
                <p class="cert-card-desc">${c.description}</p>
                
                <div class="cert-card-img-wrap" onclick="openCertModal('${imgSrc}', '${safeTitle}', '${safeIssuer}')" title="Click to view full photo">
                  ${
                    imgSrc
                      ? `
                    <img src="${imgSrc}" alt="${c.title}" class="cert-card-img" />
                    <div class="cert-img-hover-overlay">
                      <span>🔍 Click to View Photo</span>
                    </div>
                  `
                      : `
                    <div class="cert-card-img-placeholder">
                      <span class="cert-placeholder-icon">📷</span>
                      <span>View Certificate Photo</span>
                    </div>
                  `
                  }
                </div>
              </div>
              <div class="cert-card-footer">
                <button class="btn btn-secondary btn-sm" onclick="openCertModal('${imgSrc}', '${safeTitle}', '${safeIssuer}')">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="11" y1="8" x2="11" y2="14"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>
                  <span>View Certificate</span>
                </button>
                ${
                  c.link
                    ? `
                  <a href="${c.link}" target="_blank" class="icon-link" title="Verify Online Credential">↗</a>
                `
                    : ""
                }
              </div>
            </div>
          `;
          })
          .join("")}
      </div>
    `;
  }

  // ── EXPERIENCE ────────────────────────────────────────────
  renderExperience() {
    const el = document.getElementById("experienceContent");
    if (!el) return;

    el.innerHTML = `
      <div class="section-header">
        <div class="section-badge">Experience</div>
        <h2 class="section-title">What I've <span class="gradient-text">Done</span></h2>
        <p class="section-subtitle">Internships, leadership roles, and community contributions</p>
      </div>
      <div class="experience-grid">
        ${this.data.experience
          .map(
            (exp, i) => `
          <div class="experience-card reveal" style="--delay: ${i * 0.1}s">
            <div class="exp-icon">${exp.icon}</div>
            <div class="exp-body">
              <div class="exp-type">${exp.type}</div>
              <h3 class="exp-title">${exp.title}</h3>
              <div class="exp-company">${exp.company}</div>
              <div class="exp-duration">📅 ${exp.duration}</div>
              <p class="exp-desc">${exp.description}</p>
              <div class="exp-tags">
                ${exp.tags.map((t) => `<span class="exp-tag">${t}</span>`).join("")}
              </div>
            </div>
          </div>
        `,
          )
          .join("")}
      </div>
    `;
  }

  // ── TESTIMONIALS ──────────────────────────────────────────
  renderTestimonials() {
    const el = document.getElementById("testimonialsContent");
    if (!el) return;
    const real = this.data.testimonials.filter((t) => t.real);
    if (real.length === 0) {
      el.innerHTML = "";
      const section = document.getElementById("testimonials");
      if (section) section.style.display = "none";
      return;
    }

    el.innerHTML = `
      <div class="section-header">
        <div class="section-badge">Testimonials</div>
        <h2 class="section-title">What People <span class="gradient-text">Say</span></h2>
      </div>
      <div class="testimonials-grid">
        ${real
          .map(
            (t) => `
          <div class="testimonial-card reveal">
            <div class="testimonial-quote">"${t.message}"</div>
            <div class="testimonial-author">
              <span class="testimonial-avatar">${t.avatar}</span>
              <div>
                <div class="testimonial-name">${t.name}</div>
                <div class="testimonial-role">${t.role}</div>
              </div>
            </div>
          </div>
        `,
          )
          .join("")}
      </div>
    `;
  }

  // ── CONTACT ───────────────────────────────────────────────
  renderContact() {
    const { personal } = this.data;
    const el = document.getElementById("contactContent");
    if (!el) return;

    el.innerHTML = `
      <div class="section-header">
        <div class="section-badge">Contact</div>
        <h2 class="section-title">Let's <span class="gradient-text">Connect</span></h2>
        <p class="section-subtitle">Open to opportunities, collaborations, and conversations</p>
      </div>
      <div class="contact-grid">
        <div class="contact-info">
          <div class="contact-card">
            <h3 class="contact-card-title">Get In Touch</h3>
            <p class="contact-card-desc">I'm actively looking for internships and full-time roles. Whether you have a question, a project idea, or a job opportunity — my inbox is always open!</p>
            <div class="contact-links">
              <a href="tel:${personal.phone}" class="contact-link-item">
                <div class="contact-link-icon phone-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79a15.053 15.053 0 0 0 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
                </div>
                <div>
                  <div class="contact-link-label">Mobile</div>
                  <div class="contact-link-value">${personal.phone}</div>
                </div>
              </a>
              <a href="mailto:${personal.email}" class="contact-link-item">
                <div class="contact-link-icon email-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/></svg>
                </div>
                <div>
                  <div class="contact-link-label">Email</div>
                  <div class="contact-link-value">${personal.email}</div>
                </div>
              </a>
              <a href="${personal.links.linkedin}" target="_blank" class="contact-link-item">
                <div class="contact-link-icon linkedin-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </div>
                <div>
                  <div class="contact-link-label">LinkedIn</div>
                  <div class="contact-link-value">saravanan-r2305</div>
                </div>
              </a>
              <a href="${personal.links.github}" target="_blank" class="contact-link-item">
                <div class="contact-link-icon github-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                </div>
                <div>
                  <div class="contact-link-label">GitHub</div>
                  <div class="contact-link-value">SARAVANAN2308-R</div>
                </div>
              </a>
            </div>
          </div>
        </div>
        <div class="contact-form-side">
          <form class="contact-form" id="contactForm" onsubmit="handleContactForm(event)">
            <div class="form-group">
              <label for="contactName">Your Name</label>
              <input type="text" id="contactName" placeholder="John Doe" required />
            </div>
            <div class="form-group">
              <label for="contactEmail">Your Email</label>
              <input type="email" id="contactEmail" placeholder="john@company.com" required />
            </div>
            <div class="form-group">
              <label for="contactSubject">Subject</label>
              <input type="text" id="contactSubject" placeholder="Job Opportunity / Collaboration / Hi!" />
            </div>
            <div class="form-group">
              <label for="contactMessage">Message</label>
              <textarea id="contactMessage" rows="5" placeholder="Hi Saravanan, I'd love to discuss..." required></textarea>
            </div>
            <button type="submit" class="btn btn-primary btn-full">
              <span>Send Message</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
            </button>
          </form>
        </div>
      </div>
    `;
  }

  // ── FOOTER ────────────────────────────────────────────────
  renderFooter() {
    const { personal } = this.data;
    const el = document.getElementById("footerContent");
    if (!el) return;

    el.innerHTML = `
      <div class="footer-top">
        <div class="footer-brand">
          <div class="footer-logo">${personal.name.split(" ")[0][0]}${personal.name.split(" ")[1]?.[0] || ""}</div>
          <div class="footer-name">${personal.name}</div>
          <div class="footer-role">${personal.role}</div>
        </div>
        <div class="footer-links">
          <a href="#hero">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
        <div class="footer-socials">
          <a href="${personal.links.github}" target="_blank" class="footer-social">🐙</a>
          <a href="${personal.links.linkedin}" target="_blank" class="footer-social">💼</a>
          <a href="${personal.links.leetcode}" target="_blank" class="footer-social">💻</a>
        </div>
      </div>
      <div class="footer-bottom">
        <div class="footer-copy">© ${new Date().getFullYear()} ${personal.name}. Built with passion. ⚡</div>
        <div class="footer-note">Open to opportunities</div>
      </div>
    `;
  }

  // ── RENDER ALL ────────────────────────────────────────────
  renderAll() {
    this.renderHero();
    this.renderAbout();
    this.renderSkills();
    this.renderProjects();
    this.renderTimeline();
    this.renderAchievements();
    this.renderCertifications();
    this.renderExperience();
    this.renderTestimonials();
    this.renderContact();
    this.renderFooter();
  }
}
