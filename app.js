
/* =========================================================
   NK DIGITAL HUB 2030
   PREMIUM PROFESSIONAL DESIGN SYSTEM
   Version: 5.0.0
   Founder: Narendra Kumar
========================================================= */

/* ===================== DESIGN VARIABLES ===================== */

:root {
  --primary-color: #061a35;
  --secondary-color: #0877f9;
  --dark-accent: #123b68;
  --accent-cyan: #22d3ee;
  --accent-purple: #8b5cf6;

  --text-main: #172033;
  --text-muted: #64778e;
  --text-light: #dbeafe;

  --bg-main: #f1f5fb;
  --bg-card: #ffffff;
  --bg-dark: #061a35;

  --border-color: #d9e5f3;

  --shadow-sm: 0 5px 15px rgba(6, 26, 53, .06);
  --shadow-md: 0 12px 30px rgba(6, 26, 53, .10);
  --shadow-lg: 0 20px 50px rgba(6, 26, 53, .16);

  --radius-sm: 8px;
  --radius-md: 14px;
  --radius-lg: 22px;
  --radius-xl: 30px;

  --transition-smooth: .25s cubic-bezier(.4, 0, .2, 1);

  --container-width: 1180px;
}

/* ===================== RESET ===================== */

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 90px;
}

body {
  font-family: "Inter", "Segoe UI", Roboto, Arial, sans-serif;
  color: var(--text-main);
  background: var(--bg-main);
  line-height: 1.7;
  min-height: 100vh;
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
}

img {
  display: block;
  max-width: 100%;
  height: auto;
}

a {
  color: inherit;
  text-decoration: none;
}

button,
input,
textarea,
select {
  font: inherit;
}

button {
  cursor: pointer;
}

ul,
ol {
  padding-left: 22px;
}

::selection {
  color: white;
  background: var(--secondary-color);
}

.container {
  width: min(var(--container-width), 92%);
  margin: 0 auto;
}

.section-heading {
  max-width: 780px;
  margin: 0 auto 45px;
  text-align: center;
}

.section-heading > span {
  display: inline-block;
  padding: 6px 14px;
  margin-bottom: 15px;
  border-radius: 50px;
  color: #0877c9;
  background: #e4f4ff;
  border: 1px solid #c6e5fa;
  font-size: 12px;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 1.3px;
}

.section-heading h2 {
  margin-bottom: 15px;
  color: #12345c;
  font-size: clamp(30px, 5vw, 46px);
  line-height: 1.15;
  letter-spacing: -1.5px;
}

.section-heading p {
  color: var(--text-muted);
  font-size: 16px;
}

/* ===================== HEADER ===================== */

.site-header {
  position: sticky;
  top: 0;
  z-index: 9999;
  background: rgba(255, 255, 255, .92);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border-bottom: 1px solid rgba(217, 229, 243, .8);
  box-shadow: 0 5px 22px rgba(15, 45, 80, .07);
}

.nav-container {
  min-height: 76px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 22px;
}

.logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--primary-color);
  font-size: 21px;
  font-weight: 900;
  letter-spacing: -.7px;
  white-space: nowrap;
  transition: color var(--transition-smooth);
}

.logo:hover {
  color: var(--secondary-color);
}

.logo img {
  width: 42px;
  height: 42px;
  object-fit: contain;
  border-radius: 10px;
}

.nav-menu {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 5px;
}

.nav-menu a {
  padding: 10px 13px;
  border-radius: 9px;
  color: #344b68;
  font-size: 14px;
  font-weight: 700;
  transition: all var(--transition-smooth);
}

.nav-menu a:hover,
.nav-menu a.active {
  color: white;
  background: linear-gradient(135deg, var(--secondary-color), #1554a5);
}

.nav-signup {
  color: white !important;
  background: linear-gradient(135deg, var(--secondary-color), #1554a5) !important;
  box-shadow: 0 5px 15px rgba(8, 119, 201, .25);
}

.nav-signup:hover {
  transform: translateY(-2px);
  box-shadow: 0 9px 22px rgba(8, 119, 201, .35);
}

/* Optional mobile menu button */

.menu-toggle {
  display: none;
  width: 44px;
  height: 44px;
  border: 1px solid var(--border-color);
  border-radius: 10px;
  background: white;
  color: var(--primary-color);
  font-size: 24px;
}

/* ===================== HERO ===================== */

.hero-section {
  position: relative;
  overflow: hidden;
  min-height: 620px;
  display: flex;
  align-items: center;
  padding: 100px 0;
  color: white;

  background:
    radial-gradient(circle at 12% 20%, rgba(0, 190, 255, .24), transparent 35%),
    radial-gradient(circle at 85% 15%, rgba(139, 92, 246, .25), transparent 35%),
    linear-gradient(135deg, #061a35, #084c83 52%, #152b73);
}

.hero-section::before {
  content: "";
  position: absolute;
  width: 550px;
  height: 550px;
  right: -250px;
  top: -250px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, .16);
  box-shadow:
    0 0 0 50px rgba(255, 255, 255, .025),
    0 0 0 100px rgba(255, 255, 255, .02),
    0 0 0 150px rgba(255, 255, 255, .015);
}

.hero-section::after {
  content: "";
  position: absolute;
  width: 300px;
  height: 300px;
  left: -150px;
  bottom: -150px;
  border-radius: 50%;
  background: rgba(34, 211, 238, .14);
  filter: blur(30px);
}

.hero-content {
  position: relative;
  z-index: 2;
}

.hero-text {
  max-width: 850px;
  padding: 10px;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  padding: 9px 17px;
  margin-bottom: 24px;
  border: 1px solid rgba(255, 255, 255, .25);
  border-radius: 50px;
  background: rgba(255, 255, 255, .09);
  color: #dff4ff;
  font-size: 13px;
  font-weight: 800;
  backdrop-filter: blur(10px);
}

.hero-text h1 {
  max-width: 850px;
  margin-bottom: 25px;
  font-size: clamp(40px, 7vw, 78px);
  line-height: 1.05;
  letter-spacing: -2.8px;
}

.hero-text h1 span {
  display: block;
  background: linear-gradient(90deg, #48d8ff, #a78bfa, #ffffff);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero-text > p {
  max-width: 740px;
  margin-bottom: 15px;
  color: #d9e9f7;
  font-size: 18px;
}

.hero-text > p:last-of-type {
  color: #b8cee3;
}

/* Optional hero image */

.hero-image {
  max-width: 500px;
  margin: 0 auto;
  border-radius: var(--radius-xl);
  border: 1px solid rgba(255, 255, 255, .15);
  box-shadow: 0 25px 60px rgba(0, 0, 0, .25);
}

/* ===================== BUTTONS ===================== */

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  min-height: 47px;
  padding: 12px 22px;
  border: 1px solid transparent;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 800;
  cursor: pointer;
  transition: all var(--transition-smooth);
}

.btn:hover {
  transform: translateY(-3px);
}

.btn-primary {
  color: white;
  background: linear-gradient(135deg, #0877f9, #1554a5);
  box-shadow: 0 8px 22px rgba(8, 119, 201, .25);
}

.btn-primary:hover {
  box-shadow: 0 13px 30px rgba(8, 119, 201, .35);
}

.btn-secondary {
  color: #0b4e91;
  background: white;
  border-color: #bcd4ed;
  box-shadow: var(--shadow-sm);
}

.btn-secondary:hover {
  background: #edf7ff;
  border-color: #78b9e9;
}

.btn-outline {
  color: var(--secondary-color);
  background: transparent;
  border-color: var(--secondary-color);
}

.btn-outline:hover {
  color: white;
  background: var(--secondary-color);
}

.btn-danger {
  color: white;
  background: linear-gradient(135deg, #ef4444, #b91c1c);
}

.btn-success {
  color: white;
  background: linear-gradient(135deg, #16a34a, #047857);
}

.btn-block {
  width: 100%;
}

.hero-buttons {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 32px;
}

/* ===================== CONTENT SECTIONS ===================== */

.content-section {
  position: relative;
  padding: 85px 0;
  border-bottom: 1px solid #d9e3ef;
}

.content-section:nth-of-type(even) {
  background: #f8fbff;
}

/* ===================== INFO GRID ===================== */

.info-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px;
}

.info-card {
  position: relative;
  padding: 28px 24px;
  background: linear-gradient(145deg, #ffffff, #f5faff);
  border: 1px solid var(--border-color);
  border-radius: 16px;
  box-shadow: var(--shadow-sm);
  overflow: hidden;
  transition: all var(--transition-smooth);
}

.info-card::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #0877c9, #38bdf8, #635bff);
}

.info-card:hover {
  transform: translateY(-6px);
  border-color: #8ec4eb;
  box-shadow: var(--shadow-md);
}

.info-card h3 {
  margin-bottom: 12px;
  color: #154d82;
  font-size: 18px;
}

.info-card p {
  color: var(--text-muted);
  font-size: 14px;
}

/* ===================== FEATURE CARDS ===================== */

.cards-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
}

.feature-card {
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 250px;
  padding: 30px;
  background: linear-gradient(145deg, #ffffff, #f7fbff);
  border: 1px solid var(--border-color);
  border-radius: 18px;
  box-shadow: var(--shadow-sm);
  overflow: hidden;
  transition: all var(--transition-smooth);
}

.feature-card::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0;
  width: 5px;
  height: 100%;
  background: linear-gradient(180deg, #0877c9, #635bff);
}

.feature-card:hover {
  transform: translateY(-7px);
  border-color: #8fc6eb;
  box-shadow: var(--shadow-lg);
}

.card-icon {
  width: 58px;
  height: 58px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
  border-radius: 15px;
  background: linear-gradient(135deg, #e4f4ff, #edf0ff);
  border: 1px solid #c5ddf3;
  font-size: 28px;
}

.feature-card h3 {
  margin-bottom: 12px;
  color: var(--dark-accent);
  font-size: 20px;
}

.feature-card p {
  flex: 1;
  color: var(--text-muted);
  font-size: 14px;
  line-height: 1.75;
}

.feature-card .btn {
  align-self: flex-start;
  margin-top: 22px;
}

/* ===================== SECTION THEMES ===================== */

#teaching {
  background: linear-gradient(180deg, #edf7ff, #f7fbff);
}

#teaching .feature-card {
  background: rgba(255, 255, 255, .95);
}

#services {
  background: white;
}

#resources {
  background:
    radial-gradient(circle at 85% 15%, rgba(56, 189, 248, .12), transparent 28%),
    linear-gradient(180deg, #f5faff, #edf4fb);
}

/* ===================== MEMBER PORTAL ===================== */

.member-section {
  padding: 90px 0;
  text-align: center;
  color: white;
  background:
    radial-gradient(circle at 20% 20%, rgba(56, 189, 248, .15), transparent 30%),
    linear-gradient(135deg, #061a35, #0a477a, #172b70);
}

.member-section .section-heading h2 {
  color: white;
}

.member-section .section-heading p {
  color: #c7dff5;
}

.member-section .section-heading > span {
  color: #d7f4ff;
  background: rgba(255, 255, 255, .10);
  border-color: rgba(255, 255, 255, .2);
}

.member-card {
  max-width: 850px;
  margin: 0 auto;
  padding: 40px;
  background: rgba(255, 255, 255, .08);
  border: 1px solid rgba(255, 255, 255, .16);
  border-radius: 22px;
  backdrop-filter: blur(15px);
  box-shadow: 0 25px 60px rgba(0, 0, 0, .2);
}

.member-card h3 {
  margin-bottom: 15px;
  font-size: 25px;
}

.member-card p {
  color: #d0e3f6;
}

.member-card .btn {
  margin-top: 20px;
}

/* ===================== AUTHENTICATION ===================== */

.auth-section {
  min-height: 80vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 70px 20px;
  background:
    radial-gradient(circle at 15% 15%, rgba(56, 189, 248, .12), transparent 30%),
    linear-gradient(135deg, #edf4fb, #f8fbff);
}

.auth-card {
  width: 100%;
  max-width: 460px;
  padding: 38px;
  background: white;
  border: 1px solid var(--border-color);
  border-radius: 22px;
  box-shadow: var(--shadow-lg);
}

.auth-card h1,
.auth-card h2 {
  margin-bottom: 12px;
  color: var(--primary-color);
  text-align: center;
}

.auth-card > p {
  margin-bottom: 25px;
  color: var(--text-muted);
  text-align: center;
}

/* ===================== FORM ELEMENTS ===================== */

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  color: #304b6b;
  font-size: 14px;
  font-weight: 700;
}

.form-control,
input[type="text"],
input[type="email"],
input[type="password"],
input[type="tel"],
input[type="number"],
input[type="search"],
textarea,
select {
  width: 100%;
  min-height: 48px;
  padding: 12px 15px;
  color: var(--text-main);
  background: #f8fbff;
  border: 1px solid #cbdced;
  border-radius: 10px;
  outline: none;
  transition: all var(--transition-smooth);
}

textarea {
  min-height: 130px;
  resize: vertical;
}

.form-control:focus,
input:focus,
textarea:focus,
select:focus {
  border-color: #0877f9;
  background: white;
  box-shadow: 0 0 0 4px rgba(8, 119, 249, .10);
}

input::placeholder,
textarea::placeholder {
  color: #94a3b8;
}

.form-footer {
  margin-top: 20px;
  text-align: center;
  color: var(--text-muted);
  font-size: 14px;
}

.form-footer a {
  color: var(--secondary-color);
  font-weight: 700;
}

.form-footer a:hover {
  text-decoration: underline;
}

/* ===================== DASHBOARD ===================== */

.dashboard {
  min-height: 80vh;
  padding: 45px 0;
}

.dashboard-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 20px;
  margin-bottom: 35px;
}

.dashboard-header h1 {
  color: var(--primary-color);
  font-size: clamp(26px, 4vw, 38px);
}

.dashboard-card {
  padding: 25px;
  background: white;
  border: 1px solid var(--border-color);
  border-radius: 16px;
  box-shadow: var(--shadow-sm);
}

.dashboard-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
}

.dashboard-card h3 {
  margin-bottom: 12px;
  color: var(--dark-accent);
}

/* ===================== BADGES & ALERTS ===================== */

.badge {
  display: inline-flex;
  align-items: center;
  padding: 5px 12px;
  border-radius: 50px;
  font-size: 12px;
  font-weight: 800;
}

.badge-primary {
  color: #0756a0;
  background: #e0f2fe;
}

.badge-success {
  color: #166534;
  background: #dcfce7;
}

.badge-warning {
  color: #92400e;
  background: #fef3c7;
}

.badge-danger {
  color: #991b1b;
  background: #fee2e2;
}

.alert {
  padding: 15px 18px;
  margin-bottom: 20px;
  border-radius: 10px;
  font-size: 14px;
}

.alert-success {
  color: #166534;
  background: #dcfce7;
  border: 1px solid #bbf7d0;
}

.alert-error {
  color: #991b1b;
  background: #fee2e2;
  border: 1px solid #fecaca;
}

.alert-info {
  color: #075985;
  background: #e0f2fe;
  border: 1px solid #bae6fd;
}

/* ===================== TABLES ===================== */

.table-wrapper {
  width: 100%;
  overflow-x: auto;
  border: 1px solid var(--border-color);
  border-radius: 14px;
  background: white;
}

table {
  width: 100%;
  border-collapse: collapse;
  min-width: 600px;
}

th,
td {
  padding: 15px 18px;
  text-align: left;
  border-bottom: 1px solid #e5edf6;
}

th {
  color: white;
  background: #123b68;
  font-size: 14px;
}

td {
  color: #43566f;
  font-size: 14px;
}

tbody tr:hover {
  background: #f0f7ff;
}

tbody tr:last-child td {
  border-bottom: none;
}

/* ===================== FOOTER ===================== */

.site-footer {
  padding: 65px 0 25px;
  color: #cbdcf0;
  background: #061a35;
}

.footer-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 45px;
  margin-bottom: 40px;
}

.footer-brand h2 {
  margin-bottom: 15px;
  color: white;
  font-size: 24px;
}

.footer-brand p {
  max-width: 400px;
  color: #9db6d0;
  font-size: 14px;
}

.footer-column h3 {
  margin-bottom: 18px;
  color: white;
  font-size: 16px;
}

.footer-column a {
  display: block;
  margin-bottom: 10px;
  color: #a9bfd8;
  font-size: 14px;
  transition: color var(--transition-smooth);
}

.footer-column a:hover {
  color: var(--accent-cyan);
}

.footer-bottom {
  padding-top: 25px;
  border-top: 1px solid rgba(255, 255, 255, .12);
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 15px;
  color: #91a8c2;
  font-size: 13px;
}

.social-links {
  display: flex;
  align-items: center;
  gap: 12px;
}

.social-links a {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  color: white;
  background: rgba(255, 255, 255, .08);
  border: 1px solid rgba(255, 255, 255, .12);
  border-radius: 50%;
  transition: all var(--transition-smooth);
}

.social-links a:hover {
  color: white;
  background: var(--secondary-color);
  transform: translateY(-3px);
}

/* ===================== UTILITIES ===================== */

.text-center {
  text-align: center;
}

.text-left {
  text-align: left;
}

.text-muted {
  color: var(--text-muted);
}

.text-white {
  color: white;
}

.mt-1 { margin-top: 10px; }
.mt-2 { margin-top: 20px; }
.mt-3 { margin-top: 30px; }
.mt-4 { margin-top: 40px; }

.mb-1 { margin-bottom: 10px; }
.mb-2 { margin-bottom: 20px; }
.mb-3 { margin-bottom: 30px; }
.mb-4 { margin-bottom: 40px; }

.hidden {
  display: none !important;
}

.w-100 {
  width: 100%;
}

.rounded {
  border-radius: var(--radius-md);
}

.shadow {
  box-shadow: var(--shadow-md);
}

/* ===================== ACCESSIBILITY ===================== */

a:focus-visible,
button:focus-visible,
input:focus-visible,
select:focus-visible,
textarea:focus-visible {
  outline: 3px solid #38bdf8;
  outline-offset: 3px;
}

/* ===================== RESPONSIVE TABLET ===================== */

@media (max-width: 1024px) {
  .info-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .cards-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .dashboard-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .nav-container {
    gap: 12px;
  }

  .logo {
    font-size: 18px;
  }

  .nav-menu a {
    padding: 9px 10px;
    font-size: 13px;
  }

  .hero-section {
    min-height: 550px;
  }

  .footer-grid {
    grid-template-columns: 1fr 1fr;
  }
}

/* ===================== RESPONSIVE MOBILE ===================== */

@media (max-width: 768px) {
  .container {
    width: 90%;
  }

  .nav-container {
    min-height: 68px;
  }

  .menu-toggle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .nav-menu {
    display: none;
    position: absolute;
    top: 68px;
    left: 0;
    right: 0;
    flex-direction: column;
    align-items: stretch;
    gap: 5px;
    padding: 20px 5%;
    background: white;
    border-bottom: 1px solid var(--border-color);
    box-shadow: var(--shadow-md);
  }

  /* Add .open to nav-menu using JavaScript */
  .nav-menu.open {
    display: flex;
  }

  .nav-menu a {
    width: 100%;
    padding: 13px 15px;
  }

  .hero-section {
    min-height: auto;
    padding: 75px 0;
  }

  .hero-text {
    padding: 0;
  }

  .hero-text h1 {
    font-size: clamp(38px, 10vw, 60px);
    letter-spacing: -1.8px;
  }

  .hero-text > p {
    font-size: 16px;
  }

  .hero-buttons {
    gap: 12px;
  }

  .content-section {
    padding: 65px 0;
  }

  .section-heading {
    margin-bottom: 35px;
  }

  .info-grid,
  .cards-grid,
  .dashboard-grid {
    grid-template-columns: 1fr;
  }

  .feature-card {
    min-height: auto;
  }

  .member-card {
    padding: 28px 22px;
  }

  .auth-card {
    padding: 28px 22px;
  }

  .dashboard-header {
    align-items: flex-start;
    flex-direction: column;
  }

  .footer-grid {
    grid-template-columns: 1fr;
    gap: 30px;
  }

  .footer-bottom {
    flex-direction: column;
    text-align: center;
  }
}

/* ===================== SMALL MOBILE ===================== */

@media (max-width: 480px) {
  .logo {
    font-size: 16px;
  }

  .logo img {
    width: 35px;
    height: 35px;
  }

  .hero-badge {
    font-size: 11px;
    padding: 8px 12px;
  }

  .hero-text h1 {
    font-size: 37px;
  }

  .hero-buttons {
    flex-direction: column;
    align-items: stretch;
  }

  .hero-buttons .btn {
    width: 100%;
  }

  .section-heading h2 {
    font-size: 30px;
  }

  .info-card,
  .feature-card {
    padding: 24px 20px;
  }

  .auth-card {
    padding: 25px 18px;
  }

  .member-card {
    padding: 25px 18px;
  }
}

/* ===================== REDUCED MOTION ===================== */

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
  }
}

/* ===================== END OF STYLESHEET ===================== */
