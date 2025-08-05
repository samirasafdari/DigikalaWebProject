import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../Header/Header';
import Navbar from '../Navbar/Navbar';
import Carousel from '../Carousel/Carousel';
import CategoryMenu from '../CategoryMenu/CategoryMenu';
import Sidebar from '../Sidebar/Sidebar';
import Footer from '../Footer/Footer';
import styles from './Layout.module.css';

const Layout = () => (
  <div className={styles.container}>
    <Header />
    <Navbar />
    <Carousel />
    <CategoryMenu />
    <main className={styles.mainContent}>
      <aside className={styles.sidebar}>
        <Sidebar />
      </aside>
      <section className={styles.products}>
           <Outlet />
      </section>
    </main>
    <Footer />
  </div>
);

export default Layout;