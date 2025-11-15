import { useState } from 'react';
import { Icons } from '../../assets/img/Icons';
import CustomButton from '../../shared/components/CustomButton/CustomButton';
import styles from './AddBenefitModal.module.scss';

interface AddBenefitModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (text: string, icon: keyof typeof Icons) => void;
}

const availableIcons: { key: keyof typeof Icons; label: string }[] = [
  { key: 'Library', label: 'Библиотека' },
  { key: 'Clock', label: 'Часы' },
  { key: 'Person', label: 'Персона' },
  { key: 'BriefCaseCheck', label: 'Портфель' },
  { key: 'Check', label: 'Галочка' },
  { key: 'PersonEdit', label: 'Редактирование' },
  { key: 'Event', label: 'Событие' },
  { key: 'Coffee', label: 'Кофе' },
  { key: 'Smile', label: 'Смайл' },
  { key: 'ArrowGrowth', label: 'Рост' }
];

function AddBenefitModal({ isOpen, onClose, onAdd }: AddBenefitModalProps) {
  const [text, setText] = useState('');
  const [selectedIcon, setSelectedIcon] = useState<keyof typeof Icons>('Check');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text.trim(), selectedIcon);
      setText('');
      setSelectedIcon('Check');
      onClose();
    }
  };

  const handleClose = () => {
    setText('');
    setSelectedIcon('Check');
    onClose();
  };

  const handleAddClick = () => {
    if (text.trim()) {
      onAdd(text.trim(), selectedIcon);
      setText('');
      setSelectedIcon('Check');
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay} onClick={handleClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <h2 className={styles.modalTitle}>Добавить преимущество</h2>
        
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="benefit-text" className={styles.label}>
              Текст преимущества:
            </label>
            <textarea
              id="benefit-text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              className={styles.textarea}
              placeholder="Введите текст преимущества..."
              rows={3}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="icon-select" className={styles.label}>
              Выберите иконку:
            </label>
            <select
              id="icon-select"
              value={selectedIcon}
              onChange={(e) => setSelectedIcon(e.target.value as keyof typeof Icons)}
              className={styles.select}
            >
              {availableIcons.map((icon) => (
                <option key={icon.key} value={icon.key}>
                  {icon.label}
                </option>
              ))}
            </select>
            
            <div className={styles.iconPreview}>
              <img
                src={Icons[selectedIcon]}
                alt={availableIcons.find(icon => icon.key === selectedIcon)?.label || 'Иконка'}
                className={styles.previewImage}
              />
              <span className={styles.previewText}>
                {availableIcons.find(icon => icon.key === selectedIcon)?.label}
              </span>
            </div>
          </div>

          <div className={styles.modalActions}>
            <CustomButton
              text="Отмена"
              onClick={handleClose}
              component="default"
              className={styles.cancelButton}
            />
            <CustomButton
              text="Добавить"
              onClick={handleAddClick}
              component="default"
              className={styles.addButton}
            />
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddBenefitModal;