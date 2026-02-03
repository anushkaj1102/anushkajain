const Skills = () => {
    const skillCategories = [
        {
            title: 'Programming & Languages',
            skills: ['Verilog', 'Python', 'C++', 'TCL', 'Latex', 'R', 'SQL']
        },
        {
            title: 'Tools & Software',
            skills: ['Cadence Layout Editor', 'Altium', 'KiCad', 'UVM', 'Cadence Innovus', 'Power BI', 'MATLAB (Simulink)', 'Streamlit']
        },
        {
            title: 'Protocols',
            skills: ['I2C', 'SPI', 'UART']
        }
    ]

    return (
        <section id="skills" className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
            <div className="container">
                <h2>Technical Skills</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
                    {skillCategories.map((category, index) => (
                        <div key={index}>
                            <h3 style={{ fontSize: '1.2rem', marginBottom: '16px', color: 'var(--accent-secondary)' }}>
                                {category.title}
                            </h3>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                                {category.skills.map((skill, i) => (
                                    <span key={i} style={{
                                        backgroundColor: 'var(--bg-card)',
                                        border: '1px solid var(--border-light)',
                                        padding: '8px 16px',
                                        borderRadius: '6px',
                                        fontSize: '0.9rem',
                                        color: 'var(--text-primary)',
                                        transition: 'all 0.2s ease',
                                        cursor: 'default'
                                    }}
                                        onMouseEnter={(e) => {
                                            e.target.style.borderColor = 'var(--accent-primary)'
                                            e.target.style.transform = 'translateY(-2px)'
                                        }}
                                        onMouseLeave={(e) => {
                                            e.target.style.borderColor = 'var(--border-light)'
                                            e.target.style.transform = 'translateY(0)'
                                        }}
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Skills
