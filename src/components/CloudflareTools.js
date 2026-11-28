import { useState } from 'react';
import './CloudflareTools.css';
import {
    FaGlobeAmericas,
    FaTerminal,
    FaBolt,
    FaExternalLinkAlt,
    FaCopy,
    FaCheck
} from 'react-icons/fa';

const CLOUDFLARE_TOOLS = [
    {
        id: 'braice',
        name: 'Braice',
        subtitle: 'Global hazard & telemetry radar',
        url: 'https://braice.pages.dev',
        domain: 'braice.pages.dev',
        icon: <FaGlobeAmericas size={17} />,
        description:
            'Real-time geospatial command deck tracking earthquakes, wildfires, cyclones, floods, and volcanic eruptions worldwide. Aggregates open scientific telemetry from USGS, NASA EONET, and NOAA into one responsive map with live magnitude, depth, and stream metrics.',
        tags: ['USGS & NOAA Feeds', 'NASA EONET', 'Geospatial Map', 'Live Telemetry']
    },
    {
        id: 'charli',
        name: 'Charli',
        subtitle: 'Unicode & byte-level text workbench',
        url: 'https://charli.pages.dev',
        domain: 'charli.pages.dev',
        icon: <FaTerminal size={17} />,
        description:
            'Inspects what plain text editors hide. Dissects Unicode code points, UTF-8/UTF-16 byte layouts, and grapheme clusters; flags invisible zero-width characters and mixed-script homoglyphs; runs LCS visual diffs plus SMS (GSM-7/UCS-2), URL (RFC 3986), and JSON (RFC 8259) checks completely in browser memory.',
        tags: ['Unicode & UTF-8/16', 'Homoglyph Detection', 'LCS Visual Diff', '100% Client-Side']
    },
    {
        id: 'chocopuff',
        name: 'ChocoPuff',
        subtitle: 'Direct-to-ATS job discovery engine',
        url: 'https://chocopuff.pages.dev',
        domain: 'chocopuff.pages.dev',
        icon: <FaBolt size={17} />,
        description:
            'Cuts straight past noisy job aggregators. Parses target company lists from CSV or multi-sheet Excel (.xlsx) files locally in browser RAM, detects underlying ATS portals, and links directly to official engineering openings with zero server ingestion or signups.',
        tags: ['CSV & Multi-Sheet XLSX', 'ATS Detection', 'Direct Apply Links', 'Zero Ingestion']
    }
];

function CloudflareTools() {
    const [copiedId, setCopiedId] = useState(null);

    const handleCopyUrl = (id, url) => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(url).catch(() => {});
        }
        setCopiedId(id);
        setTimeout(() => {
            setCopiedId((prev) => (prev === id ? null : prev));
        }, 1800);
    };

    return (
        <section id="tools" className="tools-section section-divider">
            <div className="section-wrapper">
                <div className="section-head">
                    <span className="section-index">06 / Tools</span>
                    <h2 className="section-title">Tools &amp; Utilities</h2>
                    <p className="section-desc">
                        Browser-native tools for global hazard telemetry, character forensics, and direct job discovery — fast, private, and zero-account.
                    </p>
                </div>

                <div className="tools-grid">
                    {CLOUDFLARE_TOOLS.map((tool) => {
                        const isCopied = copiedId === tool.id;
                        return (
                            <article key={tool.id} className="tool-card">
                                <div className="tool-card-head">
                                    <div className="tool-icon-wrap" aria-hidden="true">
                                        {tool.icon}
                                    </div>
                                    <div className="tool-heading-text">
                                        <div className="tool-title-row">
                                            <h3 className="tool-name">{tool.name}</h3>
                                            <span className="tool-domain-tag">{tool.domain}</span>
                                        </div>
                                        <p className="tool-subtitle">{tool.subtitle}</p>
                                    </div>
                                </div>

                                <p className="tool-desc">{tool.description}</p>

                                <div className="tool-tags-wrap">
                                    {tool.tags.map((tag, idx) => (
                                        <span key={idx} className="tag-item">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <div className="tool-card-footer">
                                    <a
                                        href={tool.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn-primary tool-launch-btn"
                                    >
                                        <span>Open App</span>
                                        <FaExternalLinkAlt size={11} />
                                    </a>

                                    <button
                                        type="button"
                                        className={`btn-outline tool-copy-btn ${isCopied ? 'copied' : ''}`}
                                        onClick={() => handleCopyUrl(tool.id, tool.url)}
                                        aria-label={`Copy ${tool.name} URL`}
                                        title={isCopied ? 'Copied URL' : `Copy ${tool.url}`}
                                    >
                                        {isCopied ? <FaCheck size={12} /> : <FaCopy size={12} />}
                                        <span>{isCopied ? 'Copied' : 'Copy'}</span>
                                    </button>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default CloudflareTools;
