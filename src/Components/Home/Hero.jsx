import React from 'react';
import styles from "./Hero.module.css";

function Hero() {
  // Function to handle smooth scrolling to sections
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className={styles.heroContainer}>
      <div className={styles.heroWrapper}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Experience Culinary Excellence</h1>
          <p className={styles.heroDescription}>
            Discover the finest flavors crafted with passion and served with<br/>
            elegance
          </p>
        </div>

        <div className={styles.heroBtns}>
          {/* Added onClick to scroll to the "menu" section */}
          <button 
            className={styles.primaryBtn} 
            onClick={() => scrollToSection("menu")}
          >
            View Menu
          </button>
          
          {/* You can also link this to your "contact" or "reservation" section */}
          <button 
            className={styles.secondaryBtn}
            onClick={() => scrollToSection("contact")}
          >
            Reserve Table
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;