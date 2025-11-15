import { useState } from 'react';
import { Icons } from '../../assets/img/Icons';
import styles from './BenefitCard.module.scss';

type Props = {
  img: keyof typeof Icons;
  alt: string;
  text: string;
  index: number;
  onUpdate?: (newText: string) => void;
  onDelete?: () => void;
  canEdit?: boolean;
};

function BenefitCard({ img, alt, text, index, onUpdate, onDelete, canEdit = false }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(text);
  const IconSrc = Icons[img];

  const handleDoubleClick = () => {
    if (!canEdit) return;
    setIsEditing(true);
    setEditValue(text);
  };

  const handleSave = () => {
    if (editValue.trim() && onUpdate) {
      onUpdate(editValue.trim());
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditValue(text);
    setIsEditing(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onDelete && window.confirm('Вы уверены, что хотите удалить это преимущество?')) {
      onDelete();
    }
  };

  let lastTap = 0;

  const handleTouch = () => {
    if (!canEdit) return;
    const now = Date.now();
    const timeSinceLastTap = now - lastTap;
    if (timeSinceLastTap < 300 && timeSinceLastTap > 0) {
      handleDoubleClick();
    }
    lastTap = now;
  };


  const editableStyle = canEdit ? styles.editable : '';

  return (
    <div
      className={styles.benefit}
      data-index={index + 1}
    >
      {canEdit && onDelete && (
        <button 
          className={styles.deleteButton}
          onClick={handleDelete}
          title="Удалить преимущество"
        >
          ×
        </button>
      )}
      
      <img 
        className={styles['benefit__image']}
        src={IconSrc}
        alt={alt}
      />
      <div className={styles['benefit__text-wrapper']}>
        {isEditing ? (
          <textarea
            className={styles.editTextarea}
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyPress}
            autoFocus
            rows={3}
          />
        ) : (
        <div
          className={`${styles['benefit__text']} ${editableStyle}`}
          onDoubleClick={handleDoubleClick}
          onTouchStart={handleTouch}
        >
          {text}
        </div>
        )}
      </div>
    </div>
  );
}

export default BenefitCard;