import React from 'react'
import styles from "./About.module.css"
import { Award, Clock, Heart, Users } from "lucide-react"

function About() {

  const awards = [
    {
      title: "Award Winning",
      description: "Recognized for culinary excellence and innovation",
      icon: Award,
      color: "#ea580c",
      iconBg: "#ffedd5"
    },

    {
      title: "Fresh Daily",
      description: "Ingredients sourced fresh every morning",
      icon: Clock,
      color: "#ea580c",
      iconBg: "#ffedd5"
    },

    {
      title: "Made with love",
      description: "Every dish prepared with passion and care",
      icon: Heart,
      color: "#ea580c",
      iconBg: "#ffedd5"
    },

    {
      title: "Expert Chefs",
      description: "Team of experienced culinary professionals",
      icon: Users,
      color: "#ea580c",
      iconBg: "#ffedd5"
    }
  ];

  return (
    <section id="about" className={styles.aboutContainer}>
      <div className={styles.aboutWrapper}>

        <div className={styles.aboutHeader}>
          <h1 className={styles.aboutTitle}>About Savory</h1>
          <p className={styles.aboutDescription}>
            We believe in creating memorable dining experiences through exceptional food,
            warm<br/>
            hospitality, and an inviting atmosphere. Since our opening,
            we've been committed to<br/>
            bringing you the finest culinary creations.
          </p>
        </div>

        <div className={styles.aboutContent}>
          {awards.map((award, index) => {

            const Icon = award.icon;

            return (
              <div className={styles.aboutItem} key={index}>
                <div
                  className={styles.initialBox}
                  style={{ backgroundColor: award.iconBg }}
                >
                  <Icon size={24} color={award.color} />
                </div>

                <h2>{award.title}</h2>
                <p>{award.description}</p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default About;