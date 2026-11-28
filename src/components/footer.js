import { useState, useEffect } from 'react';
import './footer.css';
import { FaGithub, FaEnvelope, FaLinkedin, FaArrowUp } from 'react-icons/fa';

function Footer() {
    const [showTopFab, setShowTopFab] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setShowTopFab(window.scrollY > 400);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <>
            <footer className="footer-wrap">
                <div className="footer-inner">
                    <span className="footer-copy">
                        &copy; {new Date().getFullYear()} Keshav Gupta. All rights reserved.
                    </span>

                    <div className="footer-links">
                        <a
                            href="mailto:guptakeshav2509@gmail.com"
                            className="footer-link-btn"
                            aria-label="Email Keshav Gupta"
                            title="Email"
                        >
                            <FaEnvelope size={14} />
                        </a>
                        <a
                            href="https://www.linkedin.com/in/kgupta786"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="footer-link-btn"
                            aria-label="LinkedIn profile"
                            title="LinkedIn"
                        >
                            <FaLinkedin size={14} />
                        </a>
                        <a
                            href="https://github.com/thekeshavgupta"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="footer-link-btn"
                            aria-label="GitHub profile"
                            title="GitHub"
                        >
                            <FaGithub size={14} />
                        </a>
                    </div>
                </div>
            </footer>

            <button
                type="button"
                className={`floating-top-fab ${showTopFab ? 'visible' : ''}`}
                onClick={scrollToTop}
                aria-label="Scroll back to top"
                title="Back to top"
            >
                <FaArrowUp size={14} />
            </button>
        </>
    );
}

export default Footer;
