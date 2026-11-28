import { useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import './Navbar.css';
import { FaGithub, FaLinkedin, FaBars, FaTimes, FaEnvelope } from 'react-icons/fa';

const NAV_ITEMS = [
    { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills' },
    { label: 'Education', href: '#education' },
    { label: 'Research', href: '#research' },
    { label: 'Projects', href: '#projects' },
    { label: 'Tools', href: '#tools' },
];

function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [activeSection, setActiveSection] = useState('');
    const [mobileOpen, setMobileOpen] = useState(false);
    const menuRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY;
            setScrolled(scrollY > 12);
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            setScrollProgress(docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0);
        };
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const ids = ['hero', ...NAV_ITEMS.map(item => item.href.slice(1))];
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            { rootMargin: '-25% 0px -45% 0px', threshold: 0 }
        );

        ids.forEach(id => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (mobileOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [mobileOpen]);

    const handleNavClick = useCallback((e, href) => {
        e.preventDefault();
        setMobileOpen(false);
        const target = document.querySelector(href);
        if (target) {
            const navOffset = 68;
            const top = target.getBoundingClientRect().top + window.scrollY - navOffset;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    }, []);

    return (
        <header className={`app-nav-wrapper ${scrolled ? 'scrolled' : ''}`}>
            <nav className="app-nav" aria-label="Primary navigation">
                <a
                    href="#hero"
                    className="nav-brand"
                    onClick={(e) => handleNavClick(e, '#hero')}
                    aria-label="Keshav Gupta Home"
                >
                    <span className="nav-brand-text">Keshav Gupta</span>
                </a>

                <div className="nav-menu-links">
                    {NAV_ITEMS.map(item => {
                        const isActive = activeSection === item.href.slice(1);
                        return (
                            <a
                                key={item.label}
                                href={item.href}
                                className={`nav-item-link ${isActive ? 'active' : ''}`}
                                onClick={(e) => handleNavClick(e, item.href)}
                            >
                                {item.label}
                            </a>
                        );
                    })}
                </div>

                <div className="nav-actions">
                    <a
                        href="https://www.linkedin.com/in/kgupta786"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn Profile"
                        className="nav-icon-btn nav-desktop-only"
                        title="LinkedIn"
                    >
                        <FaLinkedin size={14} />
                    </a>

                    <a
                        href="https://github.com/thekeshavgupta"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub Profile"
                        className="nav-icon-btn nav-desktop-only"
                        title="GitHub"
                    >
                        <FaGithub size={14} />
                    </a>

                    <a href="mailto:guptakeshav2509@gmail.com" className="btn-primary nav-cta-btn">
                        Contact
                    </a>

                    <button
                        type="button"
                        className="nav-mobile-toggle"
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label="Toggle mobile menu"
                        aria-expanded={mobileOpen}
                    >
                        {mobileOpen ? <FaTimes size={16} /> : <FaBars size={16} />}
                    </button>
                </div>
            </nav>

            <div className="nav-progress-track" aria-hidden="true">
                <div className="nav-progress-bar" style={{ width: `${scrollProgress}%` }} />
            </div>

            {createPortal(
                <>
                    <div
                        className={`mobile-nav-backdrop ${mobileOpen ? 'open' : ''}`}
                        onClick={() => setMobileOpen(false)}
                        aria-hidden="true"
                    />
                    <div className={`mobile-nav-sheet ${mobileOpen ? 'open' : ''}`} ref={menuRef}>
                        <div className="mobile-sheet-head">
                            <span className="nav-brand-text">Navigation</span>
                            <button
                                type="button"
                                className="nav-icon-btn"
                                onClick={() => setMobileOpen(false)}
                                aria-label="Close menu"
                            >
                                <FaTimes size={15} />
                            </button>
                        </div>

                        <div className="mobile-sheet-links">
                            {NAV_ITEMS.map(item => (
                                <a
                                    key={item.label}
                                    href={item.href}
                                    className={`mobile-nav-link ${activeSection === item.href.slice(1) ? 'active' : ''}`}
                                    onClick={(e) => handleNavClick(e, item.href)}
                                >
                                    {item.label}
                                </a>
                            ))}
                        </div>

                        <div className="mobile-sheet-footer">
                            <a href="mailto:guptakeshav2509@gmail.com" className="btn-primary" style={{ width: '100%' }}>
                                <FaEnvelope size={14} />
                                <span>Get in Touch</span>
                            </a>
                            <div className="mobile-socials">
                                <a href="https://www.linkedin.com/in/kgupta786" target="_blank" rel="noopener noreferrer" className="btn-outline mobile-social-pill">
                                    <FaLinkedin size={14} />
                                    <span>LinkedIn</span>
                                </a>
                                <a href="https://github.com/thekeshavgupta" target="_blank" rel="noopener noreferrer" className="btn-outline mobile-social-pill">
                                    <FaGithub size={14} />
                                    <span>GitHub</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </>,
                document.body
            )}
        </header>
    );
}

export default Navbar;
