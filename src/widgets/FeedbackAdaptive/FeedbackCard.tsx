import { useState, useRef } from 'react';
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

function FeedbackCardMobile({ name, avatar, position, text, className, onUpdate, canEdit = false }: Props) {
  const [editingField, setEditingField] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');
  const lastTapRef = useRef<number>(0);
  const tapTimeoutRef = useRef<NodeJS.Timeout>();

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

  const handleDoubleTap = (field: string, currentValue: string, event: React.TouchEvent) => {
    if (!canEdit) return;
    
    const currentTime = new Date().getTime();
    const tapLength = currentTime - lastTapRef.current;
    
    if (tapTimeoutRef.current) {
      clearTimeout(tapTimeoutRef.current);
    }
    
    if (tapLength < 300 && tapLength > 0) {
      event.preventDefault();
      setEditingField(field);
      setEditValue(currentValue);
      lastTapRef.current = 0;
    } else {
      lastTapRef.current = currentTime;
      tapTimeoutRef.current = setTimeout(() => {
        lastTapRef.current = 0;
      }, 300);
    }
  };

  const handleEditStart = (field: string, currentValue: string, event: React.MouseEvent | React.TouchEvent) => {
    if (!canEdit) return;
    
    if ('touches' in event) {
      handleDoubleTap(field, currentValue, event);
    } else {
      setEditingField(field);
      setEditValue(currentValue);
    }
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
              onDoubleClick={(e) => handleEditStart('name', name, e)}
              onTouchEnd={(e) => handleEditStart('name', name, e)}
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
              onDoubleClick={(e) => handleEditStart('description', position, e)}
              onTouchEnd={(e) => handleEditStart('description', position, e)}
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
          rows={3}
        />
      ) : (
        <div 
          className={`${styles['feedbackcard__text']} ${editableStyle}`}
          onDoubleClick={(e) => handleEditStart('text', text, e)}
          onTouchEnd={(e) => handleEditStart('text', text, e)}
        >
          {text}
        </div>
      )}
    </div>
  )
}

export default FeedbackCardMobile;