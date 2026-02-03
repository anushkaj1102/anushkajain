import { GraduationCap } from 'lucide-react'

const Education = () => {
    const education = [
        {
            school: 'University of Pennsylvania',
            degree: 'Master of Science in Electrical and Computer Engineering',
            date: 'Aug 2024 – May 2026',
            coursework: 'IoT Edge Computing, Computer Architecture, Chips Design and Measurement, VLSI Integrated Circuits'
        },
        {
            school: 'Birla Institute of Technology and Science, Pilani',
            degree: 'Bachelor of Engineering in Electronics and Instrumentation Engineering',
            date: 'Aug 2020 – Aug 2024',
            coursework: 'Digital Design, Transducers and Measurements Systems, Power Electronics'
        }
    ]

    return (
        <section id="education" className="section">
            <div className="container">
                <h2>Education</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    {education.map((edu, index) => (
                        <div key={index} className="card" style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
                            <div style={{
                                background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                                padding: '12px',
                                borderRadius: '12px',
                                color: '#000',
                                display: 'none', // hidden on mobile mostly, simplified
                            }} className="edu-icon">
                                <GraduationCap size={24} />
                            </div>

                            <div style={{ flex: 1 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '8px' }}>
                                    <h3 style={{ fontSize: '1.4rem', margin: 0 }}>{edu.school}</h3>
                                    <span style={{
                                        color: 'var(--accent-primary)',
                                        fontWeight: 500,
                                        backgroundColor: 'rgba(56, 189, 248, 0.1)',
                                        padding: '4px 12px',
                                        borderRadius: '20px',
                                        fontSize: '0.9rem'
                                    }}>{edu.date}</span>
                                </div>

                                <h4 style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '12px', fontWeight: 400 }}>
                                    {edu.degree}
                                </h4>

                                <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}>
                                    <strong style={{ color: 'var(--text-secondary)' }}>Relevant Coursework:</strong> {edu.coursework}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Education
