import { useState, useRef, useEffect } from 'react';
import './ProjectsSlider.css';
import {
    FaGithub,
    FaExternalLinkAlt,
    FaChevronLeft,
    FaChevronRight,
    FaTimes,
    FaImage
} from 'react-icons/fa';

const PROJECTS = [
    {
        id: 'iris',
        shortName: 'IRIS',
        badge: 'Semantic Search & NLP',
        title: 'IRIS: Intent Reactive Intelligent Search',
        description:
            'Intent-aware search system on the Google Natural Questions dataset using fine-grained intent modeling and contrastive triplet construction. Benchmarked BM25, BERT-CLS, and Sentence-BERT via MRR and NDCG, and designed a multi-encoder ranking architecture with intent-document alignment.',
        tags: [
            'Python',
            'Natural Language Processing',
            'Contrastive Triplets',
            'BM25 / BERT-CLS / SBERT',
            'MRR & NDCG'
        ],
        github: null,
        artifacts: []
    },
    {
        id: 'vibe',
        shortName: 'VIBE',
        badge: 'Representation Learning',
        title: 'VIBE: Variational Information Bottleneck for Embedding',
        description:
            'Reduces bias in text embeddings while preserving task-relevant signal. Combined adversarial learning and dimensionality reduction to learn fairer representations for gender debiasing.',
        tags: [
            'Python',
            'PyTorch',
            'PCA',
            'Adversarial Learning',
            'Information Bottleneck'
        ],
        github: 'https://github.com/thekeshavgupta/VIBE',
        artifacts: [
            { src: '/images/vibe/v2.png', title: 'VIBE Architecture Pipeline Diagram', label: 'Architecture Diagram' },
            { src: '/images/vibe/v3.png', title: 'Empirical Benchmark Results', label: 'Benchmark Results' }
        ]
    },
    {
        id: 'kisanmate',
        shortName: 'KisanMate',
        badge: 'AgriTech AI Mobile App',
        title: 'KisanMate — Crop Health & Soil Nutrient Platform',
        description:
            'CNN-based crop disease prediction (~90% accuracy) and soil nutrient guidance mobile app built under the mentorship of Prof. Dr. P.S. Rana.',
        tags: ['Flutter', 'Python', 'CNN (~90% Acc)', 'Flask', 'Heroku'],
        github: null,
        artifacts: []
    },
    {
        id: 'smart-stick',
        shortName: 'Smart Stick',
        badge: 'Assistive Edge AI & IoT',
        title: 'Aid for Blind Smart Stick — Embedded Vision Navigation',
        description:
            'Obstacle detection smart stick (~85% accuracy) assisting visually impaired navigation on Raspberry Pi using YOLO and OpenCV, mentored by Prof. Dr. Rajesh Mehta.',
        tags: ['Raspberry Pi', 'Python', 'YOLO', 'OpenCV', 'Edge AI'],
        github: null,
        artifacts: []
    }
];

function ProjectsSlider() {
    const trackRef = useRef(null);
    const [currentIdx, setCurrentIdx] = useState(0);
    const [lightboxImage, setLightboxImage] = useState(null);

    const scrollToProject = (index) => {
        const track = trackRef.current;
        if (!track || !track.children[index]) return;
        const target = track.children[index];
        const left = target.offsetLeft - (track.clientWidth - target.offsetWidth) / 2;
        track.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
        setCurrentIdx(index);
    };

    const handlePrev = () => scrollToProject(Math.max(currentIdx - 1, 0));
    const handleNext = () => scrollToProject(Math.min(currentIdx + 1, PROJECTS.length - 1));

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setLightboxImage(null);
            }
        };
        if (lightboxImage) {
            window.addEventListener('keydown', handleKeyDown);
        }
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [lightboxImage]);

    useEffect(() => {
        const track = trackRef.current;
        if (!track) return;

        let timeoutId = null;
        const handleScroll = () => {
            if (timeoutId) clearTimeout(timeoutId);
            timeoutId = setTimeout(() => {
                const trackCenter = track.scrollLeft + track.clientWidth / 2;
                let closestIdx = 0;
                let minDist = Infinity;
                Array.from(track.children).forEach((child, idx) => {
                    const childCenter = child.offsetLeft + child.offsetWidth / 2;
                    const dist = Math.abs(trackCenter - childCenter);
                    if (dist < minDist) {
                        minDist = dist;
                        closestIdx = idx;
                    }
                });
                setCurrentIdx(closestIdx);
            }, 50);
        };

        track.addEventListener('scroll', handleScroll, { passive: true });
        return () => {
            track.removeEventListener('scroll', handleScroll);
            if (timeoutId) clearTimeout(timeoutId);
        };
    }, []);

    const handleSliderKeyDown = (e) => {
        if (e.key === 'ArrowLeft') {
            e.preventDefault();
            handlePrev();
        } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            handleNext();
        }
    };

    return (
        <section id="projects" className="projects-section section-divider">
            <div className="section-wrapper">
                <div className="section-head">
                    <span className="section-index">05 / Projects</span>
                    <h2 className="section-title">Selected Projects</h2>
                    <p className="section-desc">
                        Applied machine learning systems, NLP retrieval architectures, and edge computer vision hardware.
                    </p>
                </div>

                <div
                    className="projects-slider-container"
                    tabIndex={0}
                    onKeyDown={handleSliderKeyDown}
                    aria-label="Projects carousel, use left and right arrow keys to navigate"
                >
                    <div className="projects-quick-tabs" role="tablist" aria-label="Select project">
                        {PROJECTS.map((proj, idx) => (
                            <button
                                key={proj.id}
                                type="button"
                                role="tab"
                                aria-selected={idx === currentIdx}
                                className={`project-quick-tab ${idx === currentIdx ? 'active' : ''}`}
                                onClick={() => scrollToProject(idx)}
                            >
                                {proj.shortName}
                            </button>
                        ))}
                    </div>

                    <div className="projects-slider-track" ref={trackRef}>
                        {PROJECTS.map((proj) => (
                            <article key={proj.id} className="project-slide-card">
                                <div className="project-card-toprow">
                                    <span className="tag-item tag-item-accent">{proj.badge}</span>
                                </div>

                                <h3 className="project-card-title">{proj.title}</h3>
                                <p className="project-card-desc">{proj.description}</p>

                                <div className="project-tags-wrap">
                                    {proj.tags.map((tag, i) => (
                                        <span key={i} className="tag-item">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                {(proj.github || (proj.artifacts && proj.artifacts.length > 0)) && (
                                    <div className="project-action-row">
                                        {proj.github && (
                                            <a
                                                href={proj.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="btn-primary"
                                            >
                                                <FaGithub size={14} />
                                                <span>View on GitHub</span>
                                                <FaExternalLinkAlt size={10} />
                                            </a>
                                        )}

                                        {proj.artifacts && proj.artifacts.length > 0 && (
                                            <div className="project-artifacts-chips">
                                                {proj.artifacts.map((art, aIdx) => (
                                                    <button
                                                        key={aIdx}
                                                        type="button"
                                                        className="btn-outline project-artifact-btn"
                                                        onClick={() => setLightboxImage(art)}
                                                    >
                                                        <FaImage size={13} />
                                                        <span>{art.label}</span>
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                )}
                            </article>
                        ))}
                    </div>

                    <div className="projects-bottom-controls">
                        <span className="projects-count-indicator">
                            0{currentIdx + 1} / 0{PROJECTS.length}
                        </span>

                        <div className="projects-slider-nav">
                            <button
                                type="button"
                                className="project-slider-btn"
                                onClick={handlePrev}
                                disabled={currentIdx === 0}
                                aria-label="Previous project"
                            >
                                <FaChevronLeft size={13} />
                            </button>

                            <div className="projects-pagination" role="tablist">
                                {PROJECTS.map((p, idx) => (
                                    <button
                                        key={p.id}
                                        type="button"
                                        className={`projects-dot-btn ${idx === currentIdx ? 'active' : ''}`}
                                        onClick={() => scrollToProject(idx)}
                                        role="tab"
                                        aria-selected={idx === currentIdx}
                                        aria-label={`View project ${idx + 1}`}
                                    />
                                ))}
                            </div>

                            <button
                                type="button"
                                className="project-slider-btn"
                                onClick={handleNext}
                                disabled={currentIdx === PROJECTS.length - 1}
                                aria-label="Next project"
                            >
                                <FaChevronRight size={13} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {lightboxImage && (
                <div className="diagram-modal-overlay" onClick={() => setLightboxImage(null)}>
                    <div className="diagram-modal-card" onClick={(e) => e.stopPropagation()}>
                        <div className="diagram-modal-header">
                            <h4 className="diagram-modal-title">{lightboxImage.title}</h4>
                            <button
                                type="button"
                                className="diagram-modal-close"
                                onClick={() => setLightboxImage(null)}
                                aria-label="Close modal"
                            >
                                <FaTimes size={15} />
                            </button>
                        </div>
                        <div className="diagram-modal-body">
                            <img src={lightboxImage.src} alt={lightboxImage.title} className="diagram-modal-img" />
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}

export default ProjectsSlider;
