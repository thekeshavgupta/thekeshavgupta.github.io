import './ExperienceTimeline.css';
import { FaMicrosoft, FaAws } from 'react-icons/fa';
import { TbHeartRateMonitor } from 'react-icons/tb';

const EXPERIENCES = [
    {
        id: 'microsoft',
        company: 'Microsoft',
        role: 'Software Engineer 2',
        location: 'Hyderabad, India',
        period: 'Nov 2024 – Aug 2026',
        icon: <FaMicrosoft size={17} />,
        tags: [
            'Azure CI/CD',
            'AzFC-OpsAI',
            'Azure Quota Platform',
            'Managed Identity',
            'Bing Hotels Answers',
            'DBSCAN & K-Means',
            'KQL',
            'C# / .NET'
        ],
        bullets: [
            <>Led DevOps improvements across the <strong>AzFC-OpsAI</strong> codebase, optimizing Azure CI/CD pipelines and proposing isolated feature-testing architecture to cut production deployment time by <strong>~95.8%</strong> without disrupting UAT.</>,
            <>Co-architected an AI-driven <strong>Azure Quota Platform</strong>, building a secure authentication layer with <strong>Azure Managed Identity</strong>, service principals, and certificate auth for ICM and ADO, projected to save <strong>$5M annually</strong>.</>,
            <>Resolved irregular query-triggering in <strong>Bing Hotels Answers</strong> using Python clustering (<strong>DBSCAN &amp; K-Means</strong>), lifting hotel answer-triggering precision and recall to <strong>95%+</strong>.</>,
            <>Ran cross-team telemetry analysis with <strong>Kusto Query Language (KQL)</strong> to close regional price-visibility gaps, expanding global hotel price visibility by <strong>5–20%</strong>.</>,
            <>Reduced Page Load Time Value (PLTV2) by <strong>10–20%</strong> for high-traffic Bing Hotel ads by refactoring <strong>Bing Hotels Answers API</strong> pipelines in <strong>C# and .NET</strong>.</>
        ]
    },
    {
        id: 'amazon',
        company: 'Amazon',
        role: 'Software Development Engineer',
        location: 'Bengaluru, India',
        period: 'Jan 2021 – Nov 2024',
        icon: <FaAws size={18} />,
        tags: [
            'Just Walk Out',
            'Kotlin Microservices',
            'AWS Step Functions & CDK',
            'S3 & SNS',
            'Apache Spark & Scala',
            'AWS EMR'
        ],
        bullets: [
            <>Architected resilient Kotlin backend services for <strong>Amazon Just Walk Out’s Ordering &amp; Checkout</strong> systems, introducing queue-based workload decoupling to reduce production SEV2 incidents by <strong>50%+</strong>.</>,
            <>Owned end-to-end design of an <strong>ML evaluation portal</strong> automating dataset creation and grader workflows on <strong>AWS Step Functions, CDK, and S3</strong>, cutting operational TAT from <strong>2–3 days to 2–3 hours</strong>.</>,
            <>Built full-stack annotation interfaces with camera previews, hover zoom, and 2D visualizations, improving text annotation precision from <strong>66% to 74%</strong> and recall from <strong>65% to 73%</strong>.</>,
            <>Optimized <strong>Apache Spark/Scala</strong> jobs on <strong>AWS EMR</strong> processing <strong>36M records daily</strong>, reducing latency by <strong>40–50%</strong> through profiling and query tuning.</>,
            <>Scaled AWS EMR for <strong>3–4x peak traffic</strong>, migrated EventBus notifications to <strong>SNS</strong>, and built isolated UAT load testing supporting <strong>200K messages</strong>.</>,
            <>Implemented validation safeguards addressing a historical <strong>$28M duplicate-booking</strong> reliability issue in Transportation Financial Systems, and mentored an SDE intern who converted to full-time.</>
        ]
    },
    {
        id: 'optum',
        company: 'Optum Global Solutions',
        role: 'Software Engineer',
        location: 'Hyderabad, India',
        period: 'Jul 2020 – Jan 2021',
        icon: <TbHeartRateMonitor size={18} />,
        tags: ['Healthcare Systems', 'Apache Spark', 'Hadoop', 'Big Data'],
        bullets: [
            <>Worked on healthcare data engineering systems using <strong>Apache Spark and Hadoop</strong> for large-scale distributed ingestion and processing.</>
        ]
    }
];

function ExperienceTimeline() {
    return (
        <section id="experience" className="experience-section section-divider">
            <div className="section-wrapper">
                <div className="section-head">
                    <span className="section-index">01 / Experience</span>
                    <h2 className="section-title">Work Experience</h2>
                    <p className="section-desc">
                        Six years building distributed backend systems, cloud automation, and search relevance infrastructure.
                    </p>
                </div>

                <div className="experience-list">
                    {EXPERIENCES.map((exp) => (
                        <article key={exp.id} className="experience-row-card">
                            <div className="experience-meta-col">
                                <div className="exp-company-head">
                                    <div className="exp-icon-box" aria-hidden="true">
                                        {exp.icon}
                                    </div>
                                    <div className="exp-title-block">
                                        <h3 className="company-name">{exp.company}</h3>
                                        <p className="role-title">{exp.role}</p>
                                    </div>
                                </div>

                                <div className="exp-meta-details">
                                    <span className="exp-period">{exp.period}</span>
                                    <span className="exp-location">{exp.location}</span>
                                </div>
                            </div>

                            <div className="experience-body-col">
                                <ul className="experience-bullets">
                                    {exp.bullets.map((bullet, idx) => (
                                        <li key={idx} className="experience-bullet-item">
                                            <span className="bullet-marker" aria-hidden="true" />
                                            <span className="bullet-text">{bullet}</span>
                                        </li>
                                    ))}
                                </ul>

                                <div className="experience-tags">
                                    {exp.tags.map((tag, i) => (
                                        <span key={i} className="tag-item">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default ExperienceTimeline;
