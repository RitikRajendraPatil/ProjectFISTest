import React, { useEffect, useState } from 'react';
import './Homepage.css';

// Import Assets
import zpNagpurLogo from '../assets/img/zp_nagpur_logo.png';
import threeLions from '../assets/img/three_lions.png';
import ceoPhoto from '../assets/img/ceo1.png';

/* ============================================================
   SPLASH SCREEN
   ============================================================ */
function SplashScreen({ visible }) {
  return (
    <div className={`splash-screen${visible ? '' : ' hidden'}`}>
      <img src={zpNagpurLogo} alt="ZP Nagpur Logo" />
      <h1>गव्हर्नन्स पॅनोरमा</h1>
      <p>Digital District Administration</p>
      <div className="spinner-border spinner-border-gold" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  );
}

/* ============================================================
   SITE HEADER
   ============================================================ */
function SiteHeader() {
  return (
    <div className="container-fluid header-container position-relative">
      <div className="container">
        <div className="d-flex flex-row align-items-center justify-content-between flex-nowrap py-1">
          {/* Left Logo */}
          <div className="logo-container">
             <img src={threeLions} alt="Three Lions Emblem" className="logo-img"/>
          </div>

          {/* Center Title */}
          <div className="title-wrapper flex-grow-1 px-3">
            <h1 className="gov-title">गव्हर्नन्स पॅनोरमा</h1>
            <h3 className="dashboard-subtitle">जिल्हा परिषद, नागपूर</h3>
          </div>

          {/* Right Logo */}
          <div className="logo-container">
            <img src={zpNagpurLogo} alt="ZP Nagpur Logo" className="logo-img"/>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   NAVIGATION BAR
   ============================================================ */
function NavBar() {
  const [isNavOpen, setIsNavOpen] = useState(false);

  const toggleNav = () => {
    setIsNavOpen(!isNavOpen);
  };

  const closeNav = () => {
    setIsNavOpen(false);
  };

  const navLinks = [
    { href: '/Homepage.php', label: 'मुख्यपृष्ठ', icon: 'fa-solid fa-house' },
    {
      href: 'https://grievances.maharashtra.gov.in/en/citizens/login?redirect=%2Fen%2Fpost-grievance%2Fadd',
      label: 'तक्रार नोंदणी',
      icon: 'fa-solid fa-file-signature',
      external: true,
    },
    { href: '/Contact.php', label: 'संपर्क', icon: 'fa-solid fa-phone' },
    { href: '/Villege_Data.php', label: 'ग्रामपंचायत व गावांची माहिती', icon: 'fa-solid fa-city' },
    { href: '/swo_schools.php', label: 'SWO शाळा माहिती', icon: 'fa-solid fa-school' },
    {
      href: 'https://dashboard.zpnagpur.in/SCP_SCHEME_INFORMATION.php',
      label: 'कृषी विभाग योजना',
      icon: 'fa-solid fa-seedling',
      external: true,
    },
    {
      href: 'https://dashboard.zpnagpur.in/Ayur_Dispensary.php',
      label: 'आयुर्वेदिक दवाखाने माहिती',
      icon: 'fa-solid fa-hospital',
      external: true,
    },
    {
      href: 'https://dashboard.zpnagpur.in/User_List.php',
      label: 'अधिकारी यादी',
      icon: 'fa-solid fa-users-gear',
      external: true,
    },
    {
      href: 'https://dashboard.zpnagpur.in/aws_nagpur.php',
      label: 'अंगणवाडी माहिती',
      icon: 'fa-solid fa-child',
      external: true,
    },
  ];

  return (
    <nav className="navbar navbar-dark navbar-menu-wrapper-custom navbar-expand-lg">
      <div className="container-fluid">
        <button
          className="navbar-toggler"
          type="button"
          onClick={toggleNav}
          aria-controls="mainNavbar"
          aria-expanded={isNavOpen}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse justify-content-between${isNavOpen ? ' show' : ''}`} id="mainNavbar">
          {/* Left menu */}
          <ul className="navbar-nav flex-wrap">
            {navLinks.map((link, idx) => (
              <li className="nav-item" key={idx}>
                <a
                  href={link.href}
                  className="nav-link system fw-bold"
                  onClick={closeNav}
                  {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  {link.label} <i className={link.icon}></i>
                </a>
              </li>
            ))}
          </ul>

          {/* Right login */}
          <ul className="navbar-nav">
            <li className="nav-item">
              <a
                href="https://dashboard.zpnagpur.in/login_dev.php"
                className="nav-link system fw-bold"
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeNav}
              >
                लॉगिन <i className="fa-solid fa-right-to-bracket"></i>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

/* ============================================================
   HERO SECTION
   ============================================================ */
function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-overlay"></div>
      <div className="hero-text">
        <h2>जिल्हा परिषद, नागपूर</h2>
      </div>
    </section>
  );
}

/* ============================================================
   PROFILE CARD
   ============================================================ */
function ProfileCard() {
  return (
    <div className="col-lg-4 col-md-6">
      <div className="profile-card">
        <div className="ceo-img-wrapper">
          <img src={ceoPhoto} alt="CEO" />
        </div>
        <h3 className="fw-bold" style={{ color: 'var(--primary-blue)' }}>
          श्री. विनायक महामुनी
        </h3>
        <p className="text-muted fw-bold">भा.प्र.से.</p>
        <hr className="w-25 mx-auto" />
        <p
          className="text-uppercase small fw-bold"
          style={{ color: 'var(--accent-gold)', letterSpacing: '1px' }}
        >
          मुख्य कार्यकारी अधिकारी
        </p>
      </div>
    </div>
  );
}

/* ============================================================
   CONTENT CARD
   ============================================================ */
function ContentCard() {
  const stats = [
    { icon: 'fas fa-chart-line', title: 'प्रगती अहवाल', sub: 'Daily KRA Tracking' },
    { icon: 'fas fa-university', title: 'प्रशासन', sub: 'Smart Governance' },
    { icon: 'fas fa-users', title: 'लोककल्याण', sub: 'Citizens First' },
  ];

  return (
    <div className="col-lg-8">
      <div className="content-card">
        <h2 className="marathi-title text-center">आमच्या विषयी....</h2>
        <div className="title-underline"></div>

        <p className="lead text-center mb-4" style={{ lineHeight: '1.8', color: 'black' }}>
          नागपूर जिल्हा परिषद ही स्थानिक स्वराज्य संस्था असून नागपूर जिल्ह्यातील ग्रामीण भागातील
          विकासकामे, शिक्षण, आरोग्य, जलसंपत्ती आणि इतर योजनांची अंमलबजावणी प्रभावीपणे करते.
        </p>

        <div className="row g-3">
          {stats.map((s, i) => (
            <div className="col-md-4 col-6" key={i}>
              <div className="stat-box">
                <i className={s.icon}></i>
                <h6 className="fw-bold">{s.title}</h6>
                <p>{s.sub}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="quote-box">
          <i className="fas fa-info-circle me-2 text-warning"></i>
          मुख्यालय नागपूर शहरात असून येथे विविध विभागांचे प्रशासकीय कार्यालय आहेत. जिल्हा परिषद
          नागपूर सामाजिक व आर्थिक प्रगतीसाठी कटिबद्ध आहे.
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   VISITOR STATS
   ============================================================ */
function VisitorStats() {
  const [visitorCount, setVisitorCount] = useState('—');

  useEffect(() => {
    async function fetchCount() {
      const isUnique = !sessionStorage.getItem('visited');
      if (isUnique) sessionStorage.setItem('visited', '1');

      try {
        const res = await fetch('visit.php' + (isUnique ? '?unique=1' : ''));
        const data = await res.json();
        if (data.unique_visits !== undefined) {
          setVisitorCount(Number(data.unique_visits).toLocaleString());
        }
      } catch (e) {
        console.error('Visitor counter failed', e);
      }
    }
    fetchCount();
  }, []);

  return (
    <section className="visitor-stats-section">
      <div className="container">
        <div className="visitor-stats-card text-center">
          <div className="visitor-stat">
            <i className="fas fa-users"></i>
            <div className="stat-text">
              <span className="stat-label">Visitor Count</span>
              <span className="stat-value">{visitorCount}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   FOOTER
   ============================================================ */
function Footer() {
  return (
    <footer className="hp-footer">
      <p className="footer-org mb-0">© Copyright जिल्हा परिषद, नागपूर</p>
      <p className="footer-dev mt-1 mb-0">
        Developed &amp; Maintained By{' '}
        <a href="https://settribe.com/Home" target="_blank" rel="noopener noreferrer">
          SETTribe
        </a>
      </p>
    </footer>
  );
}

/* ============================================================
   MAIN HOMEPAGE COMPONENT
   ============================================================ */
function Homepage() {
  const [splashVisible, setSplashVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSplashVisible(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="hp-wrapper">
      {/* Splash Screen */}
      <SplashScreen visible={splashVisible} />

      {/* Header & Nav */}
      <SiteHeader />
      <NavBar />

      {/* Hero */}
      <HeroSection />

      {/* Profile + Content Cards */}
      <div className="container mb-5">
        <div className="row g-4 justify-content-center">
          <ProfileCard />
          <ContentCard />
        </div>
      </div>

      {/* Visitor Stats */}
      <VisitorStats />

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default Homepage;
