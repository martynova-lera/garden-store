import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import styles from './Header.module.css';
// Импортируем картинки
import leftImage from '../../assets/images/plant.png';
import cartIcon from '../../assets/images/icon.png'; // правая картинка - это иконка корзины

const Header = () => {
  const cartItems = useSelector(state => state.cart.items);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        {/* Левая картинка */}
        <div className={styles.sideImage}>
          <img src={leftImage} alt="Garden decoration" />
        </div>
        
        {/* Навигация по центру */}
        <nav className={styles.nav}>
          <Link to="/" className={styles.navLink}>Main Page</Link>
          <Link to="/categories" className={styles.navLink}>Categories</Link>
          <Link to="/products" className={styles.navLink}>All products</Link>
          <Link to="/sales" className={styles.navLink}>All sales</Link>
        </nav>
        
        {/* Правая картинка - ИКОНКА КОРЗИНЫ (кликабельная) */}
        <Link to="/cart" className={styles.cartContainer}>
          <div className={styles.cartIconWrapper}>
            <img src={cartIcon} alt="Shopping cart" className={styles.cartImage} />
            {totalItems > 0 && (
              <span className={styles.cartCount}>{totalItems}</span>
            )}
          </div>
        </Link>
      </div>
    </header>
  );
};

export default Header;