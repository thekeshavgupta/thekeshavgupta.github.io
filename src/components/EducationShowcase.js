import './EducationShowcase.css';
import { FaGraduationCap, FaUniversity } from 'react-icons/fa';

const EDUCATIONS = [
    {
        id: 'utaustin',
        degree: 'M.S. in Artificial Intelligence',
        school: 'The University of Texas at Austin',
        period: 'Jan 2024 – Dec 2025',
        location: 'Austin, TX, USA',
        gpa: 'GPA 3.63 / 4.00',
        icon: <FaGraduationCap size={18} />,
        description:
            'Focused on distributed machine learning, deep architectures, gradient curvature dynamics, and adaptive regularization in neural networks.',
        coursework: ['Distributed ML', 'Deep Architectures', 'Optimization Theory', 'Generative AI', 'Computer Vision']
    },
    {
        id: 'thapar',
        degree: 'B.E. in Computer Engineering',
        school: 'Thapar Institute of Engineering & Technology',
        period: 'Jul 2016 – Jul 2020',
        location: 'Patiala, India',
        gpa: 'CGPA 9.41 / 10.00 · First Class',
        icon: <FaUniversity size={17} />,
        description:
            'Core foundation in concurrent systems, algorithms, operating systems, and distributed design. Published image watermarking research in Springer Nature.',
        coursework: ['Algorithms & DS', 'Distributed Systems', 'Databases', 'Operating Systems', 'Computer Networks']
    }
];

function EducationShowcase() {
    return (
        <section id="education" className="education-section section-divider">
            <div className="section-wrapper">
                <div className="section-head">
                    <span className="section-index">03 / Education</span>
                    <h2 className="section-title">Academic Background</h2>
                    <p className="section-desc">
                        Graduate specialization in Artificial Intelligence built on core computer engineering fundamentals.
                    </p>
                </div>

                <div className="edu-grid">
                    {EDUCATIONS.map((edu) => (
                        <article key={edu.id} className="edu-card">
                            <div className="edu-card-top">
                                <div className="edu-icon-box" aria-hidden="true">
                                    {edu.icon}
                                </div>
                                <div className="edu-meta-right">
                                    <span className="edu-period">{edu.period}</span>
                                    <span className="edu-location">{edu.location}</span>
                                </div>
                            </div>

                            <div className="edu-title-block">
                                <h3 className="edu-degree-name">{edu.degree}</h3>
                                <p className="edu-school-name">{edu.school}</p>
                            </div>

                            <div className="edu-gpa-line">
                                <span className="tag-item tag-item-accent">{edu.gpa}</span>
                            </div>

                            <p className="edu-summary-text">{edu.description}</p>

                            <div className="edu-coursework-pills">
                                {edu.coursework.map((course, idx) => (
                                    <span key={idx} className="tag-item">
                                        {course}
                                    </span>
                                ))}
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default EducationShowcase;
