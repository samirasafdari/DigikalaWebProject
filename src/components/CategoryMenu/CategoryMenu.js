import React from 'react';
import styles from './CategoryMenu.module.css';

const cats = ['کالای دیجیتال','پوشاک','زیبایی','کتاب','ورزش'];

const CategoryMenu = () => (
  <div className={styles.menu}>
    {cats.map((c, i) => (
      <div key={i} className={styles.item}>{c}</div>
    ))}
  </div>
);

export default CategoryMenu;
