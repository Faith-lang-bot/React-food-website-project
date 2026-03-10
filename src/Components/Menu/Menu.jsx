import React from 'react'
import styles from "./Menu.module.css"

function Menu() {
  const menus = [
    {
      title:"Gourmet Platter",
      description:"Chef's special selection of fine appetizers",
      category:"Appetizers",
      image:"https://images.unsplash.com/photo-1543353071-873f17a7a088?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwcmVzdGF1cmFudCUyMGZvb2QlMjBwbGF0ZWR8ZW58MXx8fHwxNzcyOTgzMTM3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      price:"$24"
    },

     {
      title:"Artisan Pastar",
      description:"Handmade pasta with authentic Italian herbs",
      category:"Main Course",
      image:"https://images.unsplash.com/photo-1609166639722-47053ca112ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMGl0YWxpYW4lMjBjdWlzaW5lfGVufDF8fHx8MTc3Mjg5MTQ4MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      price:"$28"
    },

     {
      title:"Prime Grilled Steak",
      description:"Premium cut beef with seasonal vegetables",
      category:"Main Course",
      image:"https://images.unsplash.com/photo-1693422660544-014dd9f3ef73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmlsbGVkJTIwc3RlYWslMjBkaW5uZXJ8ZW58MXx8fHwxNzcyOTQ1NjYwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      price:"$45"
    },

     {
      title:"Garden Fresh Salad",
      description:"Crisp greens with house vinaigrette",
      category:"Salads",
      image: "https://images.unsplash.com/photo-1620019989479-d52fcedd99fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHNhbGFkJTIwYm93bHxlbnwxfHx8fDE3NzI5MDU0NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      price:"$16"
    },

     {
      title:"Chocolate Delight",
      description:"Decadent chocolate creation with berries",
      category:"Desserts",
      image: "https://images.unsplash.com/photo-1736840334919-aac2d5af73e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBkZXNzZXJ0JTIwY2FrZXxlbnwxfHx8fDE3NzI5MjQyMTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      price:"$12"
    },

     {
      title:"Fresh Seafood",
      description:"Catch of the day with citrus herbs",
      category:"Main Course",
      image: "https://images.unsplash.com/photo-1737141499770-cd5eda86410d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWFmb29kJTIwcGxhdGUlMjByZXN0YXVyYW50fGVufDF8fHx8MTc3Mjk4MzEzOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      price:"$38"
    },

  ];
return (
  <section id="menu" className={styles.menuContainer}>
    <div className={styles.menuWrapper}>
      <div className={styles.menuHeader}>
        <h1 className={styles.menuTitle}>Our Menu</h1>
        <p className={styles.menuDescription}>Carefully crafted dishes for every palate</p>
      </div>
      
      <div className={styles.menuContent}>
        {menus.map((menu, index) => (
          <div className={styles.menuItem} key={index}>
            <div className={styles.imageContainer}>
              <img src={menu.image} alt={menu.title} className={styles.menuImage} />
            </div>
            
            <div className={styles.itemInfo}>
              <div className={styles.titlePrice}>
                <h2>{menu.title}</h2>
                <span className={styles.price}>{menu.price}</span>
              </div>
              <p className={styles.description}>{menu.description}</p>
              <span className={styles.categoryTag}>{menu.category}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>

  );
}

export default Menu