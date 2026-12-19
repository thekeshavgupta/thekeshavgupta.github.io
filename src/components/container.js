import Navbar from './Navbar';
import Hero from './Hero';
import ExperienceTimeline from './ExperienceTimeline';
import SkillsBento from './SkillsBento';
import EducationShowcase from './EducationShowcase';
import ResearchTimeline from './ResearchTimeline';
import ProjectsSlider from './ProjectsSlider';
import CloudflareTools from './CloudflareTools';
import Footer from './footer';
import Snowfall from './Snowfall';

function Container() {
    return (
        <div className="portfolio-app-root">
            <Snowfall />
            <Navbar />
            <main>
                <Hero />
                <ExperienceTimeline />
                <SkillsBento />
                <EducationShowcase />
                <ResearchTimeline />
                <ProjectsSlider />
                <CloudflareTools />
            </main>
            <Footer />
        </div>
    );
}

export default Container;
