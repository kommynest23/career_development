import { useState } from 'react';
import { Icons } from '../../assets/img/Icons';
import styles from './FeedbackCard.module.scss';

type Props = {
  name: string;
  avatar: string;
  position: string;
  text: string;
  className: string;
  onUpdate: (field: string, value: string) => void;
  canEdit?: boolean;
};

function FeedbackCard({ name, avatar, position, text, className, onUpdate, canEdit = false }: Props) {
  const [editingField, setEditingField] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');

  const classList = className.split(' ');
  const firstClass = classList[0];
  const secondClass = classList[1];

  const appliedClasses = [
    styles.feedbackcard,
    firstClass && styles[firstClass],
    secondClass && styles[secondClass]
  ].filter(Boolean).join(' ');

  const getAvatarIcon = (avatarName: string) => {
    return Icons[avatarName as keyof typeof Icons] || Icons.ProfilePicture1;
  };

  const handleDoubleClick = (field: string, currentValue: string) => {
    if (!canEdit) return;
    setEditingField(field);
    setEditValue(currentValue);
  };

  const handleSave = () => {
    if (editingField && editValue.trim()) {
      onUpdate(editingField, editValue.trim());
    }
    setEditingField(null);
    setEditValue('');
  };

  const handleCancel = () => {
    setEditingField(null);
    setEditValue('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  const editableStyle = canEdit ? styles.editable : styles.nonEditable;

  return (
    <div className={appliedClasses}>
      <div className={styles['feedbackcard__header']}>
        <img 
          className={styles['feedbackcard__img']}
          src={getAvatarIcon(avatar)}
          alt={`Фото ${name}`}
        />
        <div className={styles['feedbackcard__description']}>
          {editingField === 'name' ? (
            <input
              className={styles.editInput}
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onBlur={handleSave}
              onKeyPress={handleKeyPress}
              autoFocus
            />
          ) : (
            <div 
              className={`${styles['feedbackcard__name']} ${editableStyle}`}
              onDoubleClick={() => handleDoubleClick('name', name)}
            >
              {name}
            </div>
          )}

          {editingField === 'description' ? (
            <input
              className={styles.editInput}
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onBlur={handleSave}
              onKeyPress={handleKeyPress}
              autoFocus
            />
          ) : (
            <div 
              className={`${styles['feedbackcard__position']} ${editableStyle}`}
              onDoubleClick={() => handleDoubleClick('description', position)}
            >
              {position}
            </div>
          )}
        </div>
      </div>

      {editingField === 'text' ? (
        <textarea
          className={styles.editTextarea}
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onBlur={handleSave}
          onKeyPress={handleKeyPress}
          autoFocus
          rows={4}
        />
      ) : (
        <div 
          className={`${styles['feedbackcard__text']} ${editableStyle}`}
          onDoubleClick={() => handleDoubleClick('text', text)}
        >
          {text}
        </div>
      )}
    </div>
  )
}

export default FeedbackCard;