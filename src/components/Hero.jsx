import { ArrowRight, Download } from 'lucide-react'
import { motion } from 'framer-motion'

const Hero = () => {
    return (
        <section id="hero" className="section" style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            paddingTop: '120px'
        }}>
            <div className="container">
                <div style={{
                    maxWidth: '800px',
                }}>
                    <h3 className="gradient-text" style={{
                        fontSize: '1.2rem',
                        fontWeight: 600,
                        letterSpacing: '2px',
                        textTransform: 'uppercase',
                        marginBottom: '24px'
                    }}>
                        Hello, I am
                    </h3>
                    <h1 style={{
                        fontSize: 'clamp(3rem, 8vw, 5rem)',
                        lineHeight: 1.1,
                        marginBottom: '24px'
                    }}>
                        Anushka Jain
                    </h1>
                    <p style={{
                        fontSize: 'clamp(1.2rem, 2vw, 1.5rem)',
                        color: 'var(--text-secondary)',
                        marginBottom: '48px',
                        maxWidth: '600px'
                    }}>
                        Master's Student in Electrical & Computer Engineering at UPenn.
                        <br />
                        Specializing in <span style={{ color: 'var(--text-primary)' }}>Hardware, VLSI, and IoT Systems</span>.
                    </p>

                    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                        <a href="/Anushka_Jain_Resume.pdf" target="_blank" className="btn btn-primary">
                            <Download size={18} />
                            Resume
                        </a>
                        <a href="#projects" className="btn btn-outline">
                            View Projects
                            <ArrowRight size={18} />
                        </a>
                    </div>
                </div>
            </div>

            {/* Decorative Background Element */}
            <div style={{
                position: 'absolute',
                top: '20%',
                right: '-10%',
                width: '600px',
                height: '600px',
                background: 'radial-gradient(circle, rgba(0, 242, 234, 0.05) 0%, rgba(5, 5, 5, 0) 70%)',
                borderRadius: '50%',
                zIndex: -1,
                pointerEvents: 'none'
            }}></div>
        </section>
    )
}

export default Hero
