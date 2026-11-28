import { useState } from 'react';
import './Hero.css';
import {
    FaEnvelope,
    FaGithub,
    FaLinkedin,
    FaArrowRight,
    FaMapMarkerAlt,
    FaCopy,
    FaCheck
} from 'react-icons/fa';

const EMAIL = 'guptakeshav2509@gmail.com';

function Hero() {
    const [emailCopied, setEmailCopied] = useState(false);

    const handleCopyEmail = () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(EMAIL).catch(() => {});
        }
        setEmailCopied(true);
        setTimeout(() => setEmailCopied(false), 1800);
    };

    return (
        <section id="hero" className="hero-section">
            <div className="hero-container">

                {/* Left Column */}
                <div className="hero-left">
                    <div className="hero-status-line">
                        <span className="status-beacon-dot" aria-hidden="true" />
                        <span>Available for Senior SWE &amp; AI Roles</span>
                    </div>

                    <h1 className="hero-headline">
                        Architecting high-scale <span className="hero-headline-accent">distributed systems &amp; applied AI.</span>
                    </h1>

                    <p className="hero-bio">
                        Software Engineer with <strong>6 years of experience</strong> building cloud microservices, high-throughput data pipelines, and search ranking platforms at <strong>Microsoft</strong> and <strong>Amazon</strong>. M.S. in Artificial Intelligence from <strong>UT Austin</strong>.
                    </p>

                    <div className="hero-meta-row">
                        <span className="tag-item">Ex-Microsoft (Azure &amp; Bing)</span>
                        <span className="tag-item">Ex-Amazon (Just Walk Out)</span>
                    </div>

                    <div className="hero-actions-row">
                        <div className="hero-primary-group">
                            <a href={`mailto:${EMAIL}`} className="btn-primary hero-btn-main">
                                <FaEnvelope size={14} />
                                <span>Email me</span>
                                <FaArrowRight size={11} className="btn-arrow-icon" />
                            </a>

                            <button
                                type="button"
                                className={`btn-outline hero-copy-btn ${emailCopied ? 'copied' : ''}`}
                                onClick={handleCopyEmail}
                                aria-label="Copy email address"
                                title={emailCopied ? 'Copied email address' : `Copy ${EMAIL}`}
                            >
                                {emailCopied ? <FaCheck size={13} /> : <FaCopy size={13} />}
                                <span>{emailCopied ? 'Copied' : 'Copy email'}</span>
                            </button>
                        </div>

                        <div className="hero-secondary-btns">
                            <a
                                href="https://github.com/thekeshavgupta"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-outline hero-btn-social"
                            >
                                <FaGithub size={15} />
                                <span>GitHub</span>
                            </a>

                            <a
                                href="https://www.linkedin.com/in/kgupta786"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-outline hero-btn-social"
                            >
                                <FaLinkedin size={15} />
                                <span>LinkedIn</span>
                            </a>
                        </div>
                    </div>
                </div>

                {/* Right Column: Clean Editorial Profile Card */}
                <div className="hero-right">
                    <div className="hero-profile-card">
                        <div className="profile-header-row">
                            <div className="avatar-frame">
                                <img
                                    className="hero-avatar-img"
                                    src="/images/updatedimage.jpg"
                                    alt="Keshav Gupta"
                                    loading="eager"
                                />
                            </div>

                            <div className="profile-identity-text">
                                <h2 className="profile-name">Keshav Gupta</h2>
                                <p className="profile-role">Software Engineer 2</p>
                                <p className="profile-location">
                                    <FaMapMarkerAlt size={11} aria-hidden="true" />
                                    <span>India</span>
                                </p>
                            </div>
                        </div>

                        <div className="profile-facts-list">
                            <div className="profile-fact-row">
                                <span className="fact-label">Experience</span>
                                <span className="fact-value">Microsoft · Amazon</span>
                            </div>
                            <div className="profile-fact-row">
                                <span className="fact-label">Education</span>
                                <span className="fact-value">MS in AI, UT Austin</span>
                            </div>
                        </div>

                        <div className="hero-stats-row">
                            <div className="hero-stat-item">
                                <span className="stat-value">6+</span>
                                <span className="stat-name">Years Exp</span>
                            </div>
                            <div className="hero-stat-item">
                                <span className="stat-value">4</span>
                                <span className="stat-name">AI Papers</span>
                            </div>
                            <div className="hero-stat-item">
                                <span className="stat-value">3.63</span>
                                <span className="stat-name">MSAI GPA</span>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}

export default Hero;
