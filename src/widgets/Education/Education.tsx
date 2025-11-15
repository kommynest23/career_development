import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { educationService, EducationItem, CreateEducationRequest } from '../../services/educationService';
import { RootState } from '../../store';
import styles from './Education.module.scss';
import { Icons } from '../../assets/img/Icons';
import CustomBtn from "../../shared/components/CustomButton/CustomButton";
import EditFormModal from './EditFormModal';
import { DeleteConfirmModal } from './DeleteFormModal';
import Person_1 from '/person_1.png'
import Person_2 from '/person_2.png'
import Person_3 from '/person_3.png'
import Person_4 from '/person_4.png'
import Person_5 from '/person_5.png'
import Person_6 from '/person_6.png'

function Education() {
  const [items, setItems] = useState<EducationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<EducationItem | null>(null);
  const [deletingItem, setDeletingItem] = useState<EducationItem | null>(null);
  
  const [formData, setFormData] = useState<CreateEducationRequest>({
    title: '',
    description: '',
    position: 0
  });
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);

  const images = [Person_1, Person_2, Person_3, Person_4, Person_5, Person_6]

  useEffect(() => {
    loadEducations();
  }, [])

  const loadEducations = async () => {
    try {
      setLoading(true);
      const educationData = await educationService.getEducations();
      setItems(educationData);
    } catch (err) {
      console.error('Ошибка при загрузке данных обучения:', err);
      setError('Не удалось загрузить данные обучения');
    } finally {
      setLoading(false);
    }
  };

    const openAddModal = () => {
    setFormData({ title: '', description: '', position: 0 });
    setIsAddModalOpen(true);
  };

  const openEditModal = (item: EducationItem) => {
    setEditingItem(item);
    setFormData({
      title: item.title,
      description: item.description,
      position: item.position
    });
    setIsEditModalOpen(true);
  };

  const openDeleteModal = (item: EducationItem) => {
    setDeletingItem(item);
    setIsDeleteModalOpen(true);
  };

  const closeAllModals = () => {
    setIsAddModalOpen(false);
    setIsEditModalOpen(false);
    setIsDeleteModalOpen(false);
    setEditingItem(null);
    setDeletingItem(null);
    setFormData({ title: '', description: '', position: 0 });
  };

  const handleSave = async (formDataToSave: CreateEducationRequest) => {
    try {
      setIsSaving(true);
      if (editingItem) {
        await educationService.updateEducation(editingItem.id, formDataToSave);
      } else {
        await educationService.createEducation(formDataToSave);
      }
      await loadEducations();
      closeAllModals();
    } catch (err) {
      console.error('Ошибка при сохранении:', err);
      alert('Ошибка при сохранении обучения');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deletingItem) return;
    
    try {
      setIsDeleting(true);
      await educationService.deleteEducation(deletingItem.id);
      await loadEducations();
      closeAllModals();
    } catch (err) {
      console.error('Ошибка при удалении:', err);
      alert('Ошибка при удалении обучения');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    if (name === 'position') {
      if (value === '') {
        setFormData(prev => ({ ...prev, [name]: 0 }));
        return;
      }
      
      const numericValue = parseInt(value);
      
      if (isNaN(numericValue)) {
        return; 
      }
      
      if (numericValue < 0) return;
      
      setFormData(prev => ({ ...prev, [name]: numericValue }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  if (loading) {
    return (
      <div id="education" className={styles.education}>
        <div className={styles.loadingMessage}>Загрузка данных...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div id="education" className={styles.education}>
        <div className={styles.errorMessage}>{error}</div>
      </div>
    );
  }

  const sortedItems = items.sort((a, b) => a.position - b.position);

  return (
    <>
      <div id="education" className={styles['education']}>
        <div className={styles['education__title']}>
          Обучение
          {isAuthenticated && (
            <div className={styles.addButton}>
              <CustomBtn text='Добавить' onClick={openAddModal} />
            </div>
          )}
        </div>
        <div className={styles['education__content']}>
          {sortedItems.map((item, index) => {
            const styleIndex = (index % 6) + 1;
            
            return (
              <div key={item.id} className={styles['education__item']}>
                <div
                  className={`${styles['education__content__card']} ${styles[`card--${styleIndex}`]} ${(index + 1) % 2 === 0 ? styles['card--even'] : ''}`}
                >
                  <img 
                    className={styles['education__content__card__image']}
                    src={images[index % images.length]} 
                    alt={'person'}
                    draggable={false}
                    style={{userSelect: 'none'}}
                  />
                  <div className={styles['education__content__card__info']}>
                    <div className={styles['education__content__card__info__title']}>
                      {item.title}
                    </div>
                    <div className={styles['education__content__card__info__description']}>
                      {item.description}
                    </div>
                    <button
                      className={`${styles['education__content__card__info__button']} ${styles[`button--${styleIndex}`]}`}
                    >
                      Заполнить анкету
                    </button>
                  </div>
                </div>
                {isAuthenticated && (
                  <div className={styles.actions}>
                    <div
                      className={styles.editIcon}
                      onClick={() => openEditModal(item)}
                      title="Редактировать"
                    >
                      <img 
                        src={Icons.Pencil} 
                        alt="Редактировать" 
                        className={styles.icon} 
                      />
                    </div>
                    <div
                      className={styles.deleteIcon}
                      onClick={() => openDeleteModal(item)}
                      title="Удалить"
                    >
                      <img 
                        src={Icons.Trash} 
                        alt="Удалить" 
                        className={styles.icon}
                      />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
      <EditFormModal
        open={isAddModalOpen || isEditModalOpen}
        onClose={closeAllModals}
        onSave={handleSave}
        editingItem={editingItem}
        formData={formData}
        onFormChange={handleFormChange}
        isSaving={isSaving}
      />

      <DeleteConfirmModal
        open={isDeleteModalOpen}
        onClose={closeAllModals}
        onConfirm={handleDelete}
        deletingItem={deletingItem}
        isDeleting={isDeleting}
      />
    </>
  );
}

export default Education