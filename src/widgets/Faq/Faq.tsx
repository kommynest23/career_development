import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import styles from './Faq.module.scss';
import { faqService, FaqItem, CreateFaqRequest } from '../../services/faqService';
import { RootState } from '../../store';
import { Icons } from '../../assets/img/Icons';
import CustomBtn from "../../shared/components/CustomButton/CustomButton";
import EditFormModal from './EditFormModal';
import { DeleteConfirmModal } from './DeleteFormModal';

function Faq() {
  const [openQuestions, setOpenQuestions] = useState<Set<number>>(new Set());
  const [isButtonHovered, setIsButtonHovered] = useState(false);
  const [questions, setQuestions] = useState<FaqItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState<FaqItem | null>(null);
  const [deletingQuestion, setDeletingQuestion] = useState<FaqItem | null>(null);
  
  const [formData, setFormData] = useState<CreateFaqRequest>({
    question: '',
    answer: '',
    position: 0
  });
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);

  useEffect(() => {
    loadFaqs();
  }, []);

  const loadFaqs = async () => {
    try {
      setLoading(true);
      const faqData = await faqService.getFaqs();
      setQuestions(faqData);
    } catch (err) {
      console.error('Ошибка при загрузке вопросов:', err);
      setError('Не удалось загрузить вопросы');
    } finally {
      setLoading(false);
    }
  };

  const toggleQuestion = (id: number) => {
    const newOpenQuestions = new Set(openQuestions);
    if (newOpenQuestions.has(id)) {
      newOpenQuestions.delete(id);
    } else {
      newOpenQuestions.add(id);
    }
    setOpenQuestions(newOpenQuestions);
  };

  const openAddModal = () => {
    setFormData({ question: '', answer: '', position: 0 });
    setIsAddModalOpen(true);
  };

  const openEditModal = (question: FaqItem) => {
    setEditingQuestion(question);
    setFormData({
      question: question.question,
      answer: question.answer,
      position: question.position
    });
    setIsEditModalOpen(true);
  };

  const openDeleteModal = (question: FaqItem) => {
    setDeletingQuestion(question);
    setIsDeleteModalOpen(true);
  };

  const closeAllModals = () => {
    setIsAddModalOpen(false);
    setIsEditModalOpen(false);
    setIsDeleteModalOpen(false);
    setEditingQuestion(null);
    setDeletingQuestion(null);
    setFormData({ question: '', answer: '', position: 0 });
  };

  const handleSave = async (formDataToSave: CreateFaqRequest) => {
    try {
      setIsSaving(true);
      if (editingQuestion) {
        await faqService.updateFaq(editingQuestion.id, formDataToSave);
      } else {
        await faqService.createFaq(formDataToSave);
      }
      await loadFaqs();
      closeAllModals();
    } catch (err) {
      console.error('Ошибка при сохранении:', err);
      alert('Ошибка при сохранении вопроса');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deletingQuestion) return;
    
    try {
      setIsDeleting(true);
      await faqService.deleteFaq(deletingQuestion.id);
      await loadFaqs();
      closeAllModals();
    } catch (err) {
      console.error('Ошибка при удалении:', err);
      alert('Ошибка при удалении вопроса');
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
      <div id="faq" className={styles.faq}>
        <div className={styles.loadingMessage}>Загрузка вопросов...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div id="faq" className={styles.faq}>
        <div className={styles.errorMessage}>{error}</div>
      </div>
    );
  }

  return (
    <>
      <div id="faq" className={styles['faq']}>
        <div className={styles['faq__form']}>
          <div className={styles['faq__form__title']}>
            Остались какие-то вопросы?
          </div>
          <div className={styles['faq__form__description']}>
            Если у вас остались вопросы, вы можете указать свою почту и мы свяжемся с вами.
            Мы с радостью поможем вам!
          </div>
          <div className={`${styles['faq__form__input']} ${isButtonHovered ? styles['gradient-border'] : ''}`}>
            <input
              type="email"
              placeholder="Напишите ваш Email"
              className={styles['faq__form__input__field']}
            />
            <button 
              className={styles['faq__form__input__button']}
              onMouseEnter={() => setIsButtonHovered(true)}
              onMouseLeave={() => setIsButtonHovered(false)}
            >
              Отправить
            </button>
          </div>
        </div>
        <div className={styles['faq__questions']}>
          {questions
            .sort((a, b) => a.position - b.position)
            .map((q) => {
              const isOpen = openQuestions.has(q.id);
              
              return (
                <div key={q.id} className={styles['faq__questions__item']}>
                  <div
                    className={styles['faq__questions__item__header']}
                    onClick={() => toggleQuestion(q.id)}
                  >
                    <span className={styles['faq__questions__item__question']}>
                      {q.question}
                    </span>
                    <div className={styles.actions}>
                      {isAuthenticated && (
                        <>
                          <div
                            className={styles.editIcon}
                            onClick={(e) => {
                              e.stopPropagation();
                              openEditModal(q);
                            }}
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
                            onClick={(e) => {
                              e.stopPropagation();
                              openDeleteModal(q);
                            }}
                            title="Удалить"
                          >
                            <img 
                              src={Icons.Trash} 
                              alt="Удалить" 
                              className={styles.icon}
                            />
                          </div>
                        </>
                      )}
                      <button
                        className={`${styles['faq__questions__item__toggle']} ${isOpen ? styles['open'] : ''}`}
                      >
                        {isOpen ? '−' : '+'}
                      </button>
                    </div>
                  </div>
                  {isOpen && (
                    <div className={styles['faq__questions__item__answer']}>
                      {q.answer}
                    </div>
                  )}
                </div>
              );
            })}
          {isAuthenticated && (
            <div className={styles.adminPanel}>
              <CustomBtn text='Добавить вопрос' onClick={openAddModal}></CustomBtn>
            </div>
          )}
        </div>
      </div>

      <EditFormModal
        open={isAddModalOpen || isEditModalOpen}
        onClose={closeAllModals}
        onSave={handleSave}
        editingQuestion={editingQuestion}
        formData={formData}
        onFormChange={handleFormChange}
        isSaving={isSaving}
      />

      <DeleteConfirmModal
        open={isDeleteModalOpen}
        onClose={closeAllModals}
        onConfirm={handleDelete}
        deletingQuestion={deletingQuestion}
        isDeleting={isDeleting}
      />
    </>
  );
}

export default Faq;