import React, { useRef, useState } from 'react';
import { useGetCategoriesQuery } from '../../store/api/productsApi';
import mapImage from '../../assets/images/map.png';
import socials1 from '../../assets/images/socials-1.png';
import socials2 from '../../assets/images/socials-2.png';
import styles from './CategoriesPage.module.css';

const CategoriesPage = () => {
  const { data: categories, isLoading, error } = useGetCategoriesQuery();
  const [currentIndex, setCurrentIndex] = useState(0);
  const sliderRef = useRef(null);

  if (isLoading) return <div className={styles.loading}>Loading categories...</div>;
  if (error) return <div className={styles.error}>Error loading categories</div>;

  // Функции для слайдера
  const nextSlide = () => {
    if (currentIndex < categories.length - 4) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };


  return (
    <div className={styles.categoriesPage}>
      {/* Заголовок как на HomePage */}
      <section className={styles.categoriesHeader}>
        <div className={styles.headerContainer}>
          <h2 className={styles.categoriesTitle}>Categories</h2>
          <div className={styles.headerDivider}></div>
          <button className={styles.allCategoriesBtn}>All Categories</button>
        </div>
      </section>

      {/* Слайдер категорий */}
      <section className={styles.categoriesSlider}>
        <button 
          className={`${styles.sliderButton} ${styles.prevButton} ${currentIndex === 0 ? styles.disabled : ''}`}
          onClick={prevSlide}
          disabled={currentIndex === 0}
        >
          ‹
        </button>
        
        <div className={styles.sliderContainer} ref={sliderRef}>
          <div 
            className={styles.sliderTrack}
            style={{ transform: `translateX(-${currentIndex * 25}%)` }}
          >
            {categories.map(category => (
              <div key={category.id} className={styles.categoryCard}>
                <div className={styles.categoryImageContainer}>
                  <img 
                    src={`http://localhost:3333${category.image}`}
                    alt={category.title}
                    className={styles.categoryImage}
                  />
                </div>
                <div className={styles.categoryInfo}>
                  <h3 className={styles.categoryName}>{category.title}</h3>
                  <button className={styles.viewProductsBtn}>View Products</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button 
          className={`${styles.sliderButton} ${styles.nextButton} ${currentIndex >= categories.length - 4 ? styles.disabled : ''}`}
          onClick={nextSlide}
          disabled={currentIndex >= categories.length - 4}
        >
          ›
        </button>
      </section>

      {/* Счетчик слайдов */}
      <div className={styles.sliderCounter}>
        {currentIndex + 1} / {Math.max(1, categories.length - 3)}
      </div>

      {/* Contacts секция */}
      <section className={styles.contactsSection}>
        <div className={styles.contactsWrapper}>
          <h2 className={styles.contactsTitle}>Contacts</h2>
          
          <div className={styles.contactsGrid}>
            {/* ЛЕВЫЙ СТОЛБИК - длинные блоки */}
            <div className={`${styles.contactsColumn} ${styles.contactsLeft}`}>
              <div className={styles.contactBlock}>
                <h3 className={styles.contactLabel}>Phone</h3>
                <p className={styles.contactValue}>+7 (499) 350-66-04</p>
              </div>
              
              <div className={styles.contactBlock}>
                <h3 className={styles.contactLabel}>Address</h3>
                <p className={styles.contactValue}>Dubininskaya Ulitsa, 96, Moscow, Russia, 115093</p>
              </div>
            </div>

            {/* ПРАВЫЙ СТОЛБИК - короткие блоки */}
            <div className={`${styles.contactsColumn} ${styles.contactsRight}`}>
              <div className={styles.contactBlock}>
                <h3 className={styles.contactLabel}>Socials</h3>
                <div className={styles.socialsContainer}>
                  <img src={socials1} alt="Social 1" className={styles.socialIconImg} />
                  <img src={socials2} alt="Social 2" className={styles.socialIconImg} />
                </div>
              </div>
              
              <div className={styles.contactBlock}>
                <h3 className={styles.contactLabel}>Working hours</h3>
                <p className={styles.contactValue}>24 hours a day</p>
              </div>
            </div>
          </div>

          {/* Карта */}
          <div className={styles.mapContainer}>
            <img src={mapImage} alt="Map" className={styles.mapImage} />
          </div>
        </div>
      </section>
    </div>
  );
};

export default CategoriesPage;