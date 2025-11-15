import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import styles from './HeaderInfo.module.css';
import HeaderImg from '/Group_177.png';
import CustomBtn from "../../shared/components/CustomButton/CustomButton";
import { headerInfoService, HeaderInfoData, MainInfoItem } from '../../services/headerInfoService';
import { RootState } from '../../store';
import { Icons } from '../../assets/img/Icons';
import EditFormHeaderInfo from './EditFormHeaderInfo';
import DeleteFormHeaderInfo from './DeleteFormHeaderInfo';

function HeaderInfo() {
  const [headerData, setHeaderData] = useState<HeaderInfoData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deletingItem, setDeletingItem] = useState<MainInfoItem | null>(null);

  const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);

  useEffect(() => {
    loadHeaderInfo();
  }, []);

  const loadHeaderInfo = async () => {
    try {
      setLoading(true);
      const data = await headerInfoService.getHeaderInfo();
      setHeaderData(data);
    } catch (err) {
      console.error('Ошибка при загрузке данных хедера:', err);
      setError('Не удалось загрузить данные');
    } finally {
      setLoading(false);
    }
  };

  const handleApplyClick = () => {
    console.log('Заявка отправлена!');
  };

  const openEditModal = () => {
    setIsEditModalOpen(true);
  };

  const closeEditModal = () => {
    setIsEditModalOpen(false);
  };

  const openDeleteModal = (item: MainInfoItem) => {
    setDeletingItem(item);
    setIsDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeletingItem(null);
  };

  const handleSave = async (updateData: HeaderInfoData) => {
    try {
      await headerInfoService.updateHeaderInfo({
        description: updateData.description
      });

      for (const item of updateData.info) {
        if (item.id < 0) {
          await headerInfoService.createInfoItem({
            name: item.name,
            value: item.value,
            position: item.position
          });
        } else {
          await headerInfoService.updateInfoItem(item.id, {
            name: item.name,
            value: item.value,
            position: item.position
          });
        }
      }

      await loadHeaderInfo();
      closeEditModal();
    } catch (err) {
      console.error('Ошибка при сохранении:', err);
      alert('Ошибка при сохранении данных');
      throw err;
    }
  };

  const handleDelete = async () => {
    if (!deletingItem) return;

    try {
      await headerInfoService.deleteInfoItem(deletingItem.id);
      await loadHeaderInfo();
      closeDeleteModal();
    } catch (err) {
      console.error('Ошибка при удалении:', err);
      alert('Ошибка при удалении показателя');
      throw err;
    }
  };

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.loadingMessage}>Загрузка данных...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.container}>
        <div className={styles.errorMessage}>{error}</div>
      </div>
    );
  }

  if (!headerData) {
    return (
      <div className={styles.container}>
        <div className={styles.errorMessage}>Данные не найдены</div>
      </div>
    );
  }

  const sortedInfo = [...headerData.info].sort((a, b) => a.position - b.position);

  return (
    <>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.headerTitle}>
            <span style={{color: '#1127EB'}}>
              Стань частью IT:
              <br/>
            </span>
            обучение и работа в одной компании!
          </div>
          
          <div className={styles.headerSubtitle}>
            <span style={{display: 'inline-block', width: '100%'}}>
              {headerData.description}
            </span>
            {isAuthenticated && (
              <div className={styles.headerActions}>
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
              </div>
            )}
          </div>
          
          <img src={HeaderImg} alt="" className={styles.mobileImage} />
          
          <div className={styles.headerStatisticsCard}>
            <div className={styles.headerList}>
              {sortedInfo.map((item) => (
                <div key={item.id} className={styles.listCont}>
                  <span className={styles.bigText}>{item.value}</span>
                  <span className={styles.smallText}>{item.name}</span>
                  {isAuthenticated && (
                    <div 
                      className={styles.deleteIcon}
                      onClick={() => openDeleteModal(item)}
                      title="Удалить показатель"
                    >
                      <img 
                        src={Icons.Trash} 
                        alt="Удалить" 
                        className={styles.icon} 
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
            <CustomBtn text="Подать заявку" onClick={handleApplyClick} component="headerInfo"></CustomBtn>
          </div>
        </div>
      </div>

      <EditFormHeaderInfo
        open={isEditModalOpen}
        onClose={closeEditModal}
        onSave={handleSave}
        headerData={headerData}
      />

      <DeleteFormHeaderInfo
        open={isDeleteModalOpen}
        onClose={closeDeleteModal}
        onConfirm={handleDelete}
        deletingItem={deletingItem}
      />
    </>
  );
}

export default HeaderInfo;