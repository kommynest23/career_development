import { useState } from "react";
import BenefitCard from './BenefitCard';
import CustomButton from '../../shared/components/CustomButton/CustomButton';
import AddBenefitModal from './AddBenefitModal';
import { useAuth } from '../../hooks/useAuth';
import { useBenefits } from '../../hooks/useBenefits';
import { Icons } from '../../assets/img/Icons';
import styles from './MainContent.module.scss';

function MainContent() {
  const { benefits, loading, error, refetch, updateBenefit, createBenefit, deleteBenefit } = useBenefits();
  const { isAdmin } = useAuth();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const cardsToShow = 5;

  const handleUpdateBenefit = async (benefitId: number, newText: string) => {
    try {
      await updateBenefit(benefitId, newText);
    } catch (error) {
      console.error('Ошибка при обновлении преимущества:', error);
    }
  };

  const handleDeleteBenefit = async (benefitId: number) => {
    try {
      await deleteBenefit(benefitId);
    } catch (error) {
      console.error('Ошибка при удалении преимущества:', error);
    }
  };

  const handleAddBenefit = async (text: string, icon: keyof typeof Icons) => {
    try {
      await createBenefit(text);
      setCurrentIndex(0);
    } catch (error) {
      console.error('Ошибка при добавлении преимущества:', error);
    }
  };

  const scrollLeft = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  const scrollRight = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, benefits.length - cardsToShow));
  };

  const cards = benefits.map((ben, index) => {
    return (
      <BenefitCard 
        key={ben.id}
        img={ben.img}
        alt={ben.alt}
        text={ben.text}
        index={index}
        onUpdate={(newText) => handleUpdateBenefit(ben.id, newText)}
        onDelete={isAdmin ? () => handleDeleteBenefit(ben.id) : undefined}
        canEdit={isAdmin}
      />
    );
  });

  const maxIndex = Math.max(0, benefits.length - cardsToShow);
  
  const translateX = benefits.length > 0 ? (-100 / benefits.length) * currentIndex : 0;

  if (loading) {
    return (
      <div className={styles.benefits}>
        <div className={styles.benefitsHeader}>
          <div className={styles['benefits__title']}>
            Наши преимущества
          </div>
          {isAdmin && (
            <CustomButton
              text="Добавить"
              onClick={() => setIsAddModalOpen(true)}
              component="default"
            />
          )}
        </div>
        <div className={styles.loading}>Загрузка...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.benefits}>
        <div className={styles.benefitsHeader}>
          <div className={styles['benefits__title']}>
            Наши преимущества
          </div>
          {isAdmin && (
            <CustomButton
              text="Добавить"
              onClick={() => setIsAddModalOpen(true)}
              component="default"
            />
          )}
        </div>
        <div className={styles.error}>
          Ошибка: {error}
          <button onClick={refetch}>Попробовать снова</button>
        </div>
      </div>
    );
  }

  if (benefits.length === 0) {
    return (
      <div className={styles.benefits}>
        <div className={styles.benefitsHeader}>
          <div className={styles['benefits__title']}>
            Наши преимущества
          </div>
          {isAdmin && (
            <CustomButton
              text="Добавить"
              onClick={() => setIsAddModalOpen(true)}
              component="default"
            />
          )}
        </div>
        <div className={styles.empty}>Преимущества не найдены</div>
      </div>
    );
  }

  return (
    <div id="benefits" className={styles.benefits}>
      <div className={styles.benefitsHeader}>
        <div className={styles['benefits__title']}>
          Наши преимущества
        </div>
        {isAdmin && (
          <CustomButton
            text="Добавить"
            onClick={() => setIsAddModalOpen(true)}
            component="default"
          />
        )}
      </div>
      
      <div className={styles['benefits__content']}>
        <div
          className={styles['benefits__arrow_left']}
          onClick={scrollLeft}
          style={{ opacity: currentIndex === 0 ? 0.5 : 1, cursor: currentIndex === 0 ? 'not-allowed' : 'pointer' }}
        >
          <img 
            className={styles['benefits__arrow_image']}
            src={Icons.ArrowLeft}
            alt="left"
          />
        </div>
        <div className={styles['benefits__viewport']}>
          <div
            className={styles['benefits__cards']}
            style={{
              transform: `translateX(${translateX}%)`
            }}
          >
            {cards}
          </div>
        </div>
        <div
          className={styles['benefits__arrow_right']}
          onClick={scrollRight}
          style={{ opacity: currentIndex >= maxIndex ? 0.5 : 1, cursor: currentIndex >= maxIndex ? 'not-allowed' : 'pointer' }}
        >
          <img 
            className={styles['benefits__arrow_image']}
            src={Icons.ArrowRight}
            alt="right"
          />
        </div>
      </div>

      <AddBenefitModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddBenefit}
      />
    </div>
  );
}

export default MainContent;