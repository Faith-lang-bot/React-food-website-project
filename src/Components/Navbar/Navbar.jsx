import React, { useState } from 'react';
import { Menu, X } from "lucide-react";
import styles from "./Navbar.module.css";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const scrollToSection = (id) => {
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }

    setIsMenuOpen(false);
  };

  return (
    <section className={styles.navbarSection}>
      <div className={styles.navbar}>
        
        <div className={styles.navbarTitle}>
          <h1>Savory</h1>
        </div>

        <ul className={`${styles.navMenu} ${isMenuOpen ? styles.navMenuOpen : ""}`}>
          <li onClick={() => scrollToSection("home")}>Home</li>
          <li onClick={() => scrollToSection("menu")}>Menu</li>
          <li onClick={() => scrollToSection("about")}>About</li>
          <li onClick={() => scrollToSection("contact")}>Contact</li>
        </ul>

        <div className={styles.navbarIcons} onClick={toggleMenu}>
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </div>

      </div>
    </section>
  );
}

export default Navbar;