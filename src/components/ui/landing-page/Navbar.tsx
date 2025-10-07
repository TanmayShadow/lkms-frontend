import React,{useState} from 'react';
import style from '@/pages/LandingPage/LandingPage.module.css';
import { useNavigate } from 'react-router-dom';

const Navbar: React.FC = () => {
  const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className={style.navbar} style={{background: "rgba(255, 255, 255, 0.1)", boxShadow: "none"}}>
      <div className={style['nav-container']}>
        <div className={style.logo}>KshitijEdu</div>
        <ul className={`${style['nav-menu']} ${menuOpen ? style.open : ''}`}>
  <li><a href="#features" className={style['nav-link']} onClick={() => setMenuOpen(false)}>Features</a></li>
  {/* <li><a href="#pricing" className={style['nav-link']} onClick={() => setMenuOpen(false)}>Pricing</a></li> */}
  {/* <li><a href="#about" className={style['nav-link']} onClick={() => setMenuOpen(false)}>About</a></li> */}
  <li><a href="/login" className={style['nav-link']} onClick={() => {setMenuOpen(false);}}>Login</a></li>
  <li><button className={style['cta-button']} onClick={() => {setMenuOpen(false);navigate("/register");}}>Get Started</button></li>
</ul>
        <button
          className={style['mobile-menu-toggle']}
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle menu"
        >
          <i className="fas fa-bars"></i>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;