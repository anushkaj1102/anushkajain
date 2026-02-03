import { Github, Linkedin, Mail } from 'lucide-react'

const Footer = () => {
    return (
        <footer style={{
            backgroundColor: 'var(--bg-secondary)',
            padding: '48px 0',
            borderTop: '1px solid var(--border-light)',
            marginTop: '60px'
        }}>
            <div className="container" style={{ textAlign: 'center' }}>
                <h2 style={{ fontSize: '2rem', marginBottom: '8px' }}>Let's Connect</h2>
                <p style={{ marginBottom: '32px', color: 'var(--text-muted)' }}>
                    Feel free to reach out for collaborations or opportunities.
                </p>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', marginBottom: '32px' }}>
                    <a href="https://linkedin.com/in/anushka-jain-758306208" target="_blank" rel="noopener noreferrer"
                        style={{
                            padding: '12px',
                            backgroundColor: 'var(--bg-card)',
                            borderRadius: '50%',
                            border: '1px solid var(--border-light)',
                            transition: 'all 0.2s'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.borderColor = 'var(--accent-primary)'
                            e.currentTarget.style.color = 'var(--accent-primary)'
                            e.currentTarget.style.transform = 'translateY(-3px)'
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.borderColor = 'var(--border-light)'
                            e.currentTarget.style.color = 'inherit'
                            e.currentTarget.style.transform = 'translateY(0)'
                        }}
                    >
                        <Linkedin size={24} />
                    </a>

                    <a href="mailto:anushkaj@seas.upenn.edu"
                        style={{
                            padding: '12px',
                            backgroundColor: 'var(--bg-card)',
                            borderRadius: '50%',
                            border: '1px solid var(--border-light)',
                            transition: 'all 0.2s'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.borderColor = 'var(--accent-primary)'
                            e.currentTarget.style.color = 'var(--accent-primary)'
                            e.currentTarget.style.transform = 'translateY(-3px)'
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.borderColor = 'var(--border-light)'
                            e.currentTarget.style.color = 'inherit'
                            e.currentTarget.style.transform = 'translateY(0)'
                        }}
                    >
                        <Mail size={24} />
                    </a>
                </div>

                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    © {new Date().getFullYear()} Anushka Jain. Built with React & Vite.
                </p>
            </div>
        </footer>
    )
}

export default Footer
