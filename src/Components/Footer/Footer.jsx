import React from 'react';
import styles from "./Footer.module.css";
import { Facebook, Instagram, Twitter } from "lucide-react";

function Footer() {
  // Helper function to handle smooth scrolling
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className={styles.footerContainer}>
      <div className={styles.footerWrapper}>
        <div className={styles.footerGrid}>
          
          {/* Column 1: Brand */}
          <div className={styles.footerBrand}>
            <h1 className={styles.footerTitle} onClick={() => scrollToSection("home")}>
              Savory
            </h1>
            <p className={styles.footerDescription}>
              Experience culinary excellence with every visit. Where passion meets flavor.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className={styles.footerLinks}>
            <h4>Quick Links</h4>
            <ul>
              <li onClick={() => scrollToSection("home")}>Home</li>
              <li onClick={() => scrollToSection("menu")}>Menu</li>
              <li onClick={() => scrollToSection("about")}>About</li>
              <li onClick={() => scrollToSection("contact")}>Contact</li>
            </ul>
          </div>

          {/* Column 3: Socials */}
          <div className={styles.footerSocials}>
            <h4>Follow Us</h4>
            <div className={styles.socialIcons}>
              <a href="https://facebook.com" target="_blank" rel="noreferrer">
                <Facebook size={24} className={styles.icon} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer">
                <Instagram size={24} className={styles.icon} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer">
                <Twitter size={24} className={styles.icon} />
              </a>
            </div>
          </div>
        </div>

        <div className={styles.footerCopyright}>
          <p>© {new Date().getFullYear()} Savory Restaurant. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;