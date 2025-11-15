import ValueCard from './ValueCard'
import styles from './MainContent.module.scss'
import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { aboutUsService, AboutUsData, UpdateAboutUsRequest } from '../../services/aboutUsService';
import { RootState } from '../../store';
import { Icons } from '../../assets/img/Icons';
import AboutUsEditModal from './AboutUsEditModal';

function MainContent() {
  const [aboutData, setAboutData] = useState<AboutUsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);

  useEffect(() => {
    loadAboutUs();
  }, []);

  const loadAboutUs = async () => {
    try {
      setLoading(true);
      const data = await aboutUsService.getAboutUs();
      setAboutData(data);
    } catch (err) {
      console.error('Ошибка при загрузке данных о компании:', err);
      setError('Не удалось загрузить данные о компании');
    } finally {
      setLoading(false);
    }
  };

  const openEditModal = () => {
    setIsEditModalOpen(true);
  };

  const closeEditModal = () => {
    setIsEditModalOpen(false);
  };

  const handleSave = async (updateData: UpdateAboutUsRequest) => {
    try {
      const updatedData = await aboutUsService.updateAboutUs(updateData);
      setAboutData(updatedData);
      closeEditModal();
    } catch (err) {
      console.error('Ошибка при сохранении:', err);
      alert('Ошибка при сохранении данных');
      throw err;
    }
  };

  if (loading) {
    return (
      <div id="about" className={styles.aboutus}>
        <div className={styles.loadingMessage}>Загрузка данных...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div id="about" className={styles.aboutus}>
        <div className={styles.errorMessage}>{error}</div>
      </div>
    );
  }

  if (!aboutData) {
    return (
      <div id="about" className={styles.aboutus}>
        <div className={styles.errorMessage}>Данные не найдены</div>
      </div>
    );
  }

  const sortedValues = [...aboutData.companyValues].sort((a, b) => a.position - b.position);

  return (
    <>
      <div id="about" className={styles.aboutus}>
        <div className={styles['aboutus__content']}>
          <div className={styles['aboutus__header']}>
            <div className={styles['aboutus__title']}>
              О нас
            </div>
            {isAuthenticated && (
              <div 
                className={styles.editIcon}
                onClick={openEditModal}
                title="Редактировать раздел"
              >
                <img 
                  src={Icons.Pencil} 
                  alt="Редактировать" 
                  className={styles.icon} 
                />
              </div>
            )}
          </div>
          
          <p className={styles['aboutus__text']}>
            {aboutData.description}
          </p>
          
          <div className={styles['aboutus__title']}>
            Ценности компании
          </div>
          
          <div className={styles['aboutus__cards']}>
            {sortedValues.map((value, index) => (
              <ValueCard 
                key={value.id}
                title={value.title}
                iconKey={getIconKeyByPosition(value.position)}
                className={`grid-position-${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      <AboutUsEditModal
        open={isEditModalOpen}
        onClose={closeEditModal}
        onSave={handleSave}
        aboutData={aboutData}
      />
    </>
  );
}

function getIconKeyByPosition(position: number): string {
  const iconKeys = [
    'Responsibility', 'Care', 'Goal', 'Staff', 'Development'
  ];
  return iconKeys[(position - 1) % iconKeys.length];
}

export default MainContent