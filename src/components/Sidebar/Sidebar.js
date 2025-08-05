import React from 'react';
import styles from './Sidebar.module.css';

const filters = ['دسته‌بندی','برند','قیمت','امتیاز'];

const Sidebar = () => (
  <div className={styles.sidebar}>
    {filters.map((f, i) => (
      <div key={i} className={styles.filterGroup}>
        <h4>{f}</h4>
        {/* inputs/radio/checkbox اینجا اضافه کنید */}
      </div>
    ))}
  </div>
);

export default Sidebar;
