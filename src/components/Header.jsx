import { useState, useEffect } from 'react'
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react'
import '../index.css'

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const navLinks = [
        { name: 'About', href: '#hero' },
        { name: 'Experience', href: '#experience' },
        { name: 'Projects', href: '#projects' },
        { name: 'Skills', href: '#skills' },
        { name: 'Education', href: '#education' },
    ]

    return (
        <header style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            zIndex: 1000,
            backdropFilter: 'blur(10px)',
            backgroundColor: isScrolled ? 'rgba(5, 5, 5, 0.8)' : 'transparent',
            borderBottom: isScrolled ? '1px solid var(--border-light)' : 'none',
            transition: 'var(--transition-normal)'
        }}>
            <div className="container" style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                height: '80px'
            }}>
                <a href="#" style={{ fontSize: '1.5rem', fontWeight: 700, letterSpacing: '-0.5px' }}>
                    Anushka<span className="gradient-text">.</span>
                </a>

                {/* Desktop Nav */}
                <nav className="desktop-nav" style={{ display: window.innerWidth > 768 ? 'flex' : 'none', gap: '32px' }}>
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            style={{
                                fontSize: '0.9rem',
                                color: 'var(--text-secondary)',
                                fontWeight: 500,
                                transition: 'color 0.2s'
                            }}
                            onMouseEnter={(e) => e.target.style.color = 'var(--text-primary)'}
                            onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}
                        >
                            {link.name}
                        </a>
                    ))}
                </nav>

                <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                    <a href="https://linkedin.com/in/anushka-jain-758306208" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)' }}>
                        <Linkedin size={20} />
                    </a>
                    <a href="mailto:anushkaj@seas.upenn.edu" style={{ color: 'var(--text-secondary)' }}>
                        <Mail size={20} />
                    </a>
                </div>
            </div>
        </header>
    )
}

export default Header
