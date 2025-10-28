import {useState} from "react";

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        element?.scrollIntoView({ behavior: 'smooth' });
        setIsMenuOpen(false);
    };

    return (
        <header className="header">
            <div className="container">
                <div className="header-content">
                    <h1 className="logo">KH</h1>
                    <button
                        className="menu-toggle"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? '✕' : '☰'}
                    </button>
                    <nav className={`nav ${isMenuOpen ? 'active' : ''}`}>
                        <button onClick={() => scrollToSection('profile')}>Profile</button>
                        <button onClick={() => scrollToSection('about')}>About</button>
                        <button onClick={() => scrollToSection('education')}>Education</button>
                        <button onClick={() => scrollToSection('skills')}>Skills</button>
                        <button onClick={() => scrollToSection('projects')}>Projects</button>
                        <button onClick={() => scrollToSection('contact')}>Contact</button>
                    </nav>
                </div>
            </div>
        </header>
    );
};
export default Header;