import './ResearchTimeline.css';
import { FaArrowRight } from 'react-icons/fa';

const PAPERS = [
    {
        id: 'balm',
        year: '2026',
        title: 'BALM: Belief with Averaged Layer Mixing',
        authors: 'Gupta K',
        venue: 'Neurocomputing · Under Review',
        area: 'Optimization Theory',
        tags: ['BALM', 'Belief Variance', 'Layer Mixing'],
        abstract:
            'Drop-in 2d-state adaptive optimizer combining constant-β₁ unit-gain Nesterov lookahead with convex intra-layer mixing of belief residuals to bound step-size skew and improve generalization across language, vision, and tabular benchmarks.',
        doi: null,
        status: 'Submitted to Neurocomputing (Elsevier)'
    },
    {
        id: 'grain',
        year: '2025',
        title: 'Gated Recurrent Adaptive Integration Network',
        authors: 'Gupta K',
        venue: 'Research Square Preprint',
        area: 'RNN Architecture',
        tags: ['GRAIN', 'Dual-Pathway Gating', 'Sequence Learning'],
        abstract:
            'Adaptive gated recurrent architecture with dual-pathway context-aware gating to strengthen temporal representation learning and long-range dependency modeling across benchmark sequence tasks.',
        doi: 'https://dx.doi.org/10.21203/rs.3.rs-8070545/v1'
    },
    {
        id: 'air',
        year: '2025',
        title: 'Activation based Isotropic Regularisation',
        authors: 'Gupta K',
        venue: 'Research Square Preprint',
        area: 'Regularization Theory',
        tags: ['AIR', 'Isotropic Regularization', 'AIR + L2 Hybrid'],
        abstract:
            'Smooths activation variance across high-variance subspaces to improve training stability and generalization, paired with an AIR + L2 hybrid evaluated across MLP and CNN benchmarks.',
        doi: 'https://dx.doi.org/10.21203/rs.3.rs-8005826/v1'
    },
    {
        id: 'springer',
        year: '2020',
        title: 'Image watermarking using T.S.V.R and Genetic Algo.',
        authors: 'Mehta R, Gupta K, Yadav AK',
        venue: 'Multimedia Tools and Applications · Springer',
        area: 'Signal Processing',
        tags: ['Twin SVR', 'Genetic Algorithm', 'Lifting Wavelet'],
        abstract:
            'Grayscale image watermarking scheme combining Twin Support Vector Regression, Genetic Algorithms, and Lifting Wavelet Transform for improved robustness and imperceptibility.',
        doi: 'https://dl.acm.org/doi/10.1007/s11042-020-08634-x'
    }
];

function ResearchTimeline() {
    return (
        <section id="research" className="research-section section-divider">
            <div className="section-wrapper">
                <div className="section-head">
                    <span className="section-index">04 / Research</span>
                    <h2 className="section-title">Publications &amp; Preprints</h2>
                    <p className="section-desc">
                        Research in deep learning architectures, adaptive regularization, and optimization dynamics.
                    </p>
                </div>

                <div className="research-grid">
                    {PAPERS.map((paper) => (
                        <article key={paper.id} className="paper-card">
                            <div className="paper-meta-top">
                                <span className="paper-year-venue">
                                    {paper.year} · {paper.venue}
                                </span>
                                <span className="tag-item tag-item-accent">{paper.area}</span>
                            </div>

                            <h3 className="paper-main-title">{paper.title}</h3>
                            <p className="paper-authors-row">{paper.authors}</p>
                            <p className="paper-abstract-p">{paper.abstract}</p>

                            <div className="paper-tags-cluster">
                                {paper.tags.map((tag, i) => (
                                    <span key={i} className="tag-item">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <div className="paper-footer">
                                {paper.doi ? (
                                    <a
                                        href={paper.doi}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="paper-doi-link"
                                    >
                                        <span>Read DOI paper</span>
                                        <FaArrowRight size={11} className="paper-arrow" />
                                    </a>
                                ) : (
                                    <span className="paper-status-label">{paper.status}</span>
                                )}
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default ResearchTimeline;
