import { Calendar, Briefcase } from 'lucide-react'

const Experience = () => {
    const experiences = [
        {
            company: 'Nvidia',
            role: 'Hardware Intern - VLSI Physical Design Team',
            date: 'Jan 2024 – Jul 2024',
            description: [
                'Performed partition-level Power, Performance, and Area (PPA) analysis on a 5 nm chip, using Nvidia’s custom flow across multiple versions of Cadence Innovus.',
                'Collaborated with Cadence Representatives to identify critical tool bugs.',
                'Achieved 40% area reduction on a partition at 94% utilization through floorplan-level optimizations and custom pin placement.',
                'Utilised logic grouping and static timing analysis to achieve 30% improvement on critical paths (MMMC).',
                'Automated PPA report parsing and comparisons with in-house tooling using Python scripts, accelerating analysis cycles on TSMC 5 nm designs.'
            ]
        },
        {
            company: 'Tata Advanced Systems Limited',
            role: 'Research Summer Intern',
            date: 'Jun 2022 – Jul 2022',
            description: [
                'Conducted circuit simulations, prototyping and testing of PCB designs, reducing debugging time by 30% and enabling integration into functional systems within 3-week cycles.',
                'Designed and developed 2-layer PCBs using KiCad, optimizing routing and signal integrity, achieving >95% first-pass manufacturing success.'
            ]
        }
    ]

    return (
        <section id="experience" className="section">
            <div className="container">
                <h2>Experience</h2>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                    {experiences.map((exp, index) => (
                        <div key={index} className="card" style={{ position: 'relative', borderLeft: '4px solid var(--accent-primary)' }}>
                            <div style={{ marginBottom: '16px' }}>
                                <h3 style={{ fontSize: '1.5rem', marginBottom: '4px' }}>{exp.company}</h3>
                                <h4 style={{ fontSize: '1.2rem', color: 'var(--accent-primary)', marginBottom: '8px' }}>{exp.role}</h4>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                    <Calendar size={14} />
                                    <span>{exp.date}</span>
                                </div>
                            </div>

                            <ul style={{ listStyle: 'disc', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                {exp.description.map((item, i) => (
                                    <li key={i} style={{ color: 'var(--text-secondary)' }}>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Experience
