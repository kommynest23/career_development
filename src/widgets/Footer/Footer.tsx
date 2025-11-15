import {Icons} from '../../assets/img/Icons'
import styles from './Footer.module.scss'
import { contactsService, ContactsData } from '../../services/contactsService';
import { RootState } from '../../store';
import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import ContactsEditModal from './ContactsEditModal';

function Footer() {
  const [contacts, setContacts] = useState<ContactsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);

  const navigation = ['О нас', 'Обучение', 'Наши преимущества', 'Наши партнеры', 'Отзывы', 'FAQ'];
  const links = [
    'Кейсы',
    'Вакансии',
    'Условия сотрудничества',
    'ИНН',
    'Реквизиты',
    'Политика конфиденциальности'
  ];

  useEffect(() => {
    loadContacts();
  }, []);

  const loadContacts = async () => {
    try {
      setLoading(true);
      const contactsData = await contactsService.getContacts();
      setContacts(contactsData);
    } catch (err) {
      console.error('Ошибка при загрузке контактов:', err);
      setError('Не удалось загрузить контакты');
    } finally {
      setLoading(false);
    }
  };

   const handlePhoneClick = () => {
    if (contacts?.phoneNumber) {
      window.open(`tel:${contacts.phoneNumber}`, '_self');
    }
  };

  const handleTelegramClick = () => {
    if (contacts?.telegram) {
      let telegramUrl = contacts.telegram;
      if (!telegramUrl.startsWith('http') && !telegramUrl.startsWith('@')) {
        telegramUrl = `https://t.me/${telegramUrl}`;
      } else if (telegramUrl.startsWith('@')) {
        telegramUrl = `https://t.me/${telegramUrl.substring(1)}`;
      }
      window.open(telegramUrl, '_blank');
    }
  };

  const handleEmailClick = () => {
    if (contacts?.email) {
      window.open(`mailto:${contacts.email}`, '_self');
    }
  };

  const openEditModal = () => {
    setIsEditModalOpen(true);
  };

  const closeEditModal = () => {
    setIsEditModalOpen(false);
  };

  const handleSaveContacts = async (data: ContactsData) => {
    try {
      const updatedContacts = await contactsService.updateContacts(data);
      setContacts(updatedContacts);
      closeEditModal();
    } catch (err) {
      console.error('Ошибка при сохранении контактов:', err);
      alert('Ошибка при сохранении контактов');
      throw err;
    }
  };

  if (loading) {
    return (
      <div className={styles.footer}>
        <div className={styles.loadingMessage}>Загрузка контактов...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.footer}>
        <div className={styles.errorMessage}>{error}</div>
      </div>
    );
  }

  return (
    <>
      <div className={styles['footer']}>
        <div className={styles['footer__items']}>
          <span className={styles['footer__items__title']}>Навигация</span>
          <div className={styles['footer__items__container']}>
            <div className={styles['footer__items__container__text']}>
              {navigation.map((text, i) => (
                <div
                  key={i}
                  className={styles['grid-item']}
                >
                  {text}
                </div>
              ))}
            </div>
            <div className={styles['footer__items__container__links']}>
              {links.map((text, i) => (
                <div
                  key={i}
                  className={styles['grid-item']}
                >
                  {text}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className={styles.footer__socials}>
          {isAuthenticated && (
            <div 
              className={styles.editIcon}
              onClick={openEditModal}
              title="Редактировать контакты"
            >
              <img 
                src={Icons.Pencil} 
                alt="Редактировать" 
                className={styles.icon} 
              />
            </div>
          )}

          <img 
            className={styles.footer__socials__item}
            src={Icons.PHONE}
            alt={'phone'}
            draggable={false}
            style={{userSelect: 'none', cursor: contacts?.phoneNumber ? 'pointer' : 'default'}}
            onClick={handlePhoneClick}
          />
          <img 
            className={styles.footer__socials__item}
            src={Icons.TELEGRAM}
            alt={'telegram'}
            draggable={false}
            style={{userSelect: 'none', cursor: contacts?.telegram ? 'pointer' : 'default'}}
            onClick={handleTelegramClick}
          />
          <img 
            className={styles.footer__socials__item}
            src={Icons.EMAIL}
            alt={'email'}
            draggable={false}
            style={{userSelect: 'none', cursor: contacts?.email ? 'pointer' : 'default'}}
            onClick={handleEmailClick}
          />
      </div>
      </div>
      <ContactsEditModal
        open={isEditModalOpen}
        onClose={closeEditModal}
        onSave={handleSaveContacts}
        contactsData={contacts}
      />
    </>
  )
}

export default Footer