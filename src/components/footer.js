import { useState, useEffect } from 'react';
import './footer.css';
import { FaGithub, FaEnvelope, FaLinkedin, FaArrowUp } from 'react-icons/fa';

/**
 * 8-bit pixelated red heart
 */
function PixelHeart() {
    return (
        <span className="pixel-heart-wrap" title="Crafted with passion" aria-label="pixelated red heart">
            <svg
                width="25"
                height="20"
                viewBox="0 0 10 8"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ shapeRendering: 'crispEdges' }}
            >
                <rect x="1" y="0" width="3" height="1" fill="#ea4335" />
                <rect x="6" y="0" width="3" height="1" fill="#ea4335" />
                <rect x="0" y="1" width="10" height="1" fill="#ea4335" />
                <rect x="0" y="2" width="10" height="1" fill="#ea4335" />
                <rect x="0" y="3" width="10" height="1" fill="#ea4335" />
                <rect x="1" y="4" width="8" height="1" fill="#ea4335" />
                <rect x="2" y="5" width="6" height="1" fill="#ea4335" />
                <rect x="3" y="6" width="4" height="1" fill="#ea4335" />
                <rect x="4" y="7" width="2" height="1" fill="#ea4335" />
                <rect x="9" y="1" width="1" height="3" fill="#b31412" />
                <rect x="8" y="4" width="1" height="1" fill="#b31412" />
                <rect x="7" y="5" width="1" height="1" fill="#b31412" />
                <rect x="6" y="6" width="1" height="1" fill="#b31412" />
                <rect x="5" y="7" width="1" height="1" fill="#b31412" />
                <rect x="1" y="1" width="2" height="1" fill="#ffffff" fillOpacity="0.9" />
                <rect x="1" y="2" width="1" height="1" fill="#ffffff" fillOpacity="0.75" />
            </svg>
        </span>
    );
}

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
                        All rights reserved &copy; {new Date().getFullYear()}.
                    </span>

                    <div className="footer-center">
                        <span>Engineered with</span>
                        <PixelHeart />
                        <span>
                            by <strong className="footer-author-name">Keshav Gupta</strong>
                        </span>
                    </div>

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
