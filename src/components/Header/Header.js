import React from 'react';
import styles from './Header.module.css';
import logoImg from '../../assets/full-horizontal.svg';

const Header = () => (
  <header className={styles.header}>
    <div className={styles.logo}>
      <img src={logoImg} alt="Logo" />
    </div>
    <div className={styles.search}>
      <input type="text" placeholder="جستجو در دیجی‌کالا..." />
      <button>🔍</button>
    </div>
    <div className={styles.actions}>
      <button>ورود</button>
      <button>سبد خرید</button>
    </div>
  </header>
);

export default Header;
