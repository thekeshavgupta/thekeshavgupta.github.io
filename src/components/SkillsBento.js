import { useState, useMemo } from 'react';
import './SkillsBento.css';
import {
    FaCloud,
    FaBrain,
    FaDatabase,
    FaCode
} from 'react-icons/fa';

const PILLARS = [
    {
        id: 'cloud',
        title: 'Backend, Cloud & DevOps',
        subtitle: 'Enterprise cloud platforms, containers & CI/CD',
        icon: <FaCloud size={17} />,
        coreSkills: [
            'Amazon Web Services (AWS)',
            'Microsoft Azure',
            'Spring Boot',
            'Docker',
            'CI/CD Pipelines',
            'Git'
        ],
        otherSkills: [
            'AWS Step Functions',
            'AWS CDK',
            'AWS EMR & SNS',
            'Azure DevOps (ADO)',
            'Azure Key Vault',
            'Azure Managed Identity'
        ]
    },
    {
        id: 'ai',
        title: 'AI / ML & Deep Learning',
        subtitle: 'Neural architectures, NLP, clustering & optimization',
        icon: <FaBrain size={17} />,
        coreSkills: [
            'PyTorch',
            'Machine Learning',
            'Deep Learning',
            'DBSCAN & K-Means'
        ],
        otherSkills: [
            'Natural Language Processing',
            'Contrastive Learning (IRIS)',
            'Information Bottleneck (VIBE)',
            'Computer Vision (YOLO & OpenCV)',
            'Optimization Theory (BALM)',
            'Adaptive Regularization (AIR)'
        ]
    },
    {
        id: 'data',
        title: 'Databases & Architecture',
        subtitle: 'Distributed storage, reliability & system design',
        icon: <FaDatabase size={17} />,
        coreSkills: [
            'PostgreSQL',
            'Azure Cosmos DB',
            'AWS DynamoDB',
            'Redis',
            'Memcached'
        ],
        otherSkills: [
            'Distributed Systems',
            'Microservices Architecture',
            'Object-Oriented Design',
            'SOLID Principles',
            'ACID Properties',
            'Apache Spark & Hadoop',
            'Observability & Telemetry'
        ]
    },
    {
        id: 'languages',
        title: 'Languages & Core Systems',
        subtitle: 'Multi-paradigm engineering, query engines & UI',
        icon: <FaCode size={17} />,
        coreSkills: [
            'Python',
            'Java',
            'C++',
            'C# (.NET)',
            'TypeScript',
            'SQL'
        ],
        otherSkills: [
            'Kotlin (JWO Microservices)',
            'Scala (EMR Pipelines)',
            'Kusto Query Language (KQL)',
            'HTML / CSS / React',
            'High-Throughput Concurrency',
            'RESTful API Design'
        ]
    }
];

function SkillsBento() {
    const [selectedTab, setSelectedTab] = useState('all');

    const displayedPillars = useMemo(() => {
        if (selectedTab === 'all') return PILLARS;
        return PILLARS.filter(pillar => pillar.id === selectedTab);
    }, [selectedTab]);

    const totalSkillsCount = useMemo(() => {
        return PILLARS.reduce((sum, p) => sum + p.coreSkills.length + p.otherSkills.length, 0);
    }, []);

    return (
        <section id="skills" className="skills-section section-divider">
            <div className="section-wrapper">
                <div className="section-head">
                    <span className="section-index">02 / Technical Skills</span>
                    <h2 className="section-title">Engineering Stack</h2>
                    <p className="section-desc">
                        Core languages, distributed infrastructure, and machine learning frameworks used in production.
                    </p>
                </div>

                <div className="skills-filter-bar" role="tablist" aria-label="Skills filter">
                    <button
                        type="button"
                        className={`skills-tab-pill ${selectedTab === 'all' ? 'active' : ''}`}
                        onClick={() => setSelectedTab('all')}
                        role="tab"
                        aria-selected={selectedTab === 'all'}
                    >
                        <span>All</span>
                        <span className="tab-count-badge">{totalSkillsCount}</span>
                    </button>
                    {PILLARS.map(p => (
                        <button
                            key={p.id}
                            type="button"
                            className={`skills-tab-pill ${selectedTab === p.id ? 'active' : ''}`}
                            onClick={() => setSelectedTab(p.id)}
                            role="tab"
                            aria-selected={selectedTab === p.id}
                        >
                            <span>{p.title.split('&')[0].trim()}</span>
                            <span className="tab-count-badge">{p.coreSkills.length + p.otherSkills.length}</span>
                        </button>
                    ))}
                </div>

                <div className={`skills-symmetrical-grid ${displayedPillars.length === 1 ? 'single-card' : ''}`}>
                    {displayedPillars.map((pillar) => (
                        <div key={pillar.id} className="skill-pillar-card">
                            <div className="pillar-header">
                                <div className="pillar-title-wrap">
                                    <div className="pillar-icon-box" aria-hidden="true">
                                        {pillar.icon}
                                    </div>
                                    <div className="pillar-text-group">
                                        <h3 className="pillar-title">{pillar.title}</h3>
                                        <p className="pillar-subtitle">{pillar.subtitle}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="pillar-body">
                                <div className="skill-tier-block">
                                    <span className="tier-label">Primary</span>
                                    <div className="tier-chips-cloud">
                                        {pillar.coreSkills.map((skill, idx) => (
                                            <span key={idx} className="tag-item tag-item-accent">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="skill-tier-block">
                                    <span className="tier-label">Tooling &amp; Ecosystem</span>
                                    <div className="tier-chips-cloud">
                                        {pillar.otherSkills.map((skill, idx) => (
                                            <span key={idx} className="tag-item">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default SkillsBento;
