import { ExternalLink } from 'lucide-react'

const Projects = () => {
    const projects = [
        {
            title: 'AmbientRx',
            date: 'Jan 2026 – Present',
            tech: ['IoT', 'Embedded Systems', 'Sensing'],
            details: [
                'Designing an IoT-based ambient medication storage system with temperature (±0.5 °C), humidity (1%), and light sensing.',
                'Developing a low-power embedded architecture featuring a 3.7–4.2 V Li-ion supply, 3.3 V buck and 5 V boost regulation, SPI LCD interface, and Wi-Fi alerts.',
                'Real-time sensing and control with <30 s sampling, medication-specific thresholds, and automatic inventory updates.'
            ]
        },
        {
            title: 'Piezoelectric Chip for Wireless Hearing Aid',
            date: 'Jan 2024 – May 2024',
            tech: ['VLSI', 'Chip Design', 'Low Power'],
            details: [
                'Designed a compact, low-power piezoelectric chip for a wireless hearing aid, optimizing full-system layout for a 450um 3x4 SDR at a 130 nm node.',
                'Integrated chip and system for a wireless communication interface of 1mW, for hearing aid battery operation with minimum noise and interference.'
            ]
        },
        {
            title: 'Warning System for Forest Fire detection',
            date: 'Aug 2023 – Nov 2023',
            tech: ['IoT', 'LoRa', 'Python', 'Sensors'],
            details: [
                'Engineered a low-power remote IoT node with fire detection sensors and LoRa-based communication, achieving 98% fire detection accuracy.',
                'Built a high-fidelity Wi-Fi/LoRa gateway with node-based synchronization to synthesize detailed logging datasets.',
                'Analyzed datasets to establish threshold level triggers for fire detection, aiming for minimum latency.',
                'Published: Jain, A. (2023). Prognostic System for Forest Fire Prediction.'
            ]
        }
    ]

    return (
        <section id="projects" className="section">
            <div className="container">
                <h2>Projects</h2>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '24px'
                }}>
                    {projects.map((project, index) => (
                        <div key={index} className="card">
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'flex-start',
                                marginBottom: '16px'
                            }}>
                                <h3 style={{ fontSize: '1.4rem' }}>{project.title}</h3>
                            </div>

                            <div style={{ marginBottom: '16px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                {project.date}
                            </div>

                            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
                                {project.tech.map((t, i) => (
                                    <span key={i} style={{
                                        fontSize: '0.8rem',
                                        padding: '4px 12px',
                                        borderRadius: '16px',
                                        background: 'rgba(0, 242, 234, 0.1)',
                                        color: 'var(--accent-primary)',
                                        border: '1px solid rgba(0, 242, 234, 0.2)'
                                    }}>
                                        {t}
                                    </span>
                                ))}
                            </div>

                            <ul style={{
                                listStyle: 'disc',
                                paddingLeft: '20px',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '8px',
                                fontSize: '0.95rem',
                                color: 'var(--text-secondary)'
                            }}>
                                {project.details.map((detail, dIndex) => (
                                    <li key={dIndex}>{detail}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Projects
