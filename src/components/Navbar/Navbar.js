import React from 'react';
import styles from './Navbar.module.css';

const items = ['کالای دیجیتال','مد و پوشاک','سوپرمارکت','زیبایی و سلامت','خانه و آشپزخانه'];

const Navbar = () => (
  <nav className={styles.navbar}>
    <ul>
      {items.map((item, idx) => (
        <li key={idx}><a href="#">{item}</a></li>
      ))}
    </ul>
  </nav>
);

export default Navbar;
