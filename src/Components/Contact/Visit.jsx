import React from 'react';
import styles from "./Visit.module.css";
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

function Visit() {
  const contactInfo = [
    {
      title: "Address",
      icon: MapPin,
      details: ["123 Culinary Street", "Downtown District, NY 10001"]
    },
    {
      title: "Phone",
      icon: Phone,
      details: ["+1 (555) 123-4567"]
    },
    {
      title: "Email",
      icon: Mail,
      details: ["hello@savory.com"]
    },
    {
      title: "Hours",
      icon: Clock,
      details: ["Mon-Fri: 11am - 10pm", "Sat-Sun: 10am - 11pm"]
    }
  ];

  return (
    <section id="contact" className={styles.visitContainer}>
      <div className={styles.visitWrapper}>
        <div className={styles.visitHeader}>
          <h1 className={styles.visitTitle}>Visit Us</h1>
          <p className={styles.visitDescription}>We'd love to serve you</p>
        </div>

        <div className={styles.visitGrid}>
          {/* LEFT COLUMN: CONTACT INFO */}
          <div className={styles.infoColumn}>
            {contactInfo.map((item, index) => {
              const Icon = item.icon;
              return (
                <div className={styles.infoItem} key={index}>
                  <div className={styles.iconBox}>
                    <Icon size={24} color="#ea580c" />
                  </div>
                  <div className={styles.infoText}>
                    <h3>{item.title}</h3>
                    {item.details.map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* RIGHT COLUMN: FORM */}
          <form className={styles.formColumn}>
            <div className={styles.inputGroup}>
              <label>Name</label>
              <input type='text' placeholder='Your name' />
            </div>

            <div className={styles.inputGroup}>
              <label>Email</label>
              <input type='email' placeholder='your@email.com' />
            </div>

            <div className={styles.inputGroup}>
              <label>Message</label>
              <textarea placeholder='Your message or reservation request' rows="5" />
            </div>

            <button type="submit" className={styles.submitBtn}>
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Visit;