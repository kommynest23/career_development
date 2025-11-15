import { useState } from 'react';
import { Icons } from '../../assets/img/Icons';
import styles from './Header.module.scss';
import CustomBtn from "../../shared/components/CustomButton/CustomButton";


function HeaderContent() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleLinkClick = () => {
    //e.preventDefault();
    console.log('Заполнение анкеты!');
    closeMenu();
  };

  return (
      <div className={styles.header}>
        <button
            className={styles['header__burger']}
            onClick={toggleMenu}
            aria-label="Открыть меню"
            aria-expanded={isMenuOpen}
        >
          <span className={styles['header__burger-line']}></span>
          <span className={styles['header__burger-line']}></span>
          <span className={styles['header__burger-line']}></span>
        </button>

        <div className={styles['header__logo']} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <img
            src={Icons.Logo}
            alt="Logo"
            draggable="false"
            onContextMenu={(e) => e.preventDefault()}
            className={styles['header__logo__img']}
          />
        </div>
        <div className={`${styles['header__content']} ${isMenuOpen ? styles['header__content--open'] : ''}`}>
          <div className={styles['header__content-inner']}>
            <a
                className={styles['header__content__text']}
                href="#about"
                onClick={handleLinkClick}
            >
              О нас
            </a>
            <a
                className={styles['header__content__text']}
                href="#education"
                onClick={handleLinkClick}
            >
              Обучение
            </a>
            <a
                className={styles['header__content__text']}
                href='#benefits'
                onClick={handleLinkClick}
            >
              Наши преимущества
            </a>
            <a
                className={styles['header__content__text']}
                href='#partners'
                onClick={handleLinkClick}
            >
              Наши партнеры
            </a>
            <a
                className={styles['header__content__text']}
                href='#feedback'
                onClick={handleLinkClick}
            >
              Отзывы
            </a>
            <a
                className={styles['header__content__text']}
                href='#faq'
                onClick={handleLinkClick}
            >
              FAQ
            </a>
            <CustomBtn text='Заполнить анкету' onClick={handleLinkClick} component='header'></CustomBtn>
          </div>
        </div>
      </div>
  )
}

export default HeaderContent;