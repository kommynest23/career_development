import { Icons } from '../../assets/img/Icons';
import styles from './ValueCard.module.scss'

type Props = {
  iconKey?: string;
  title: string;
  className?: string;
  onEdit?: () => void;
  onDelete?: () => void;
  showActions?: boolean;
};

function ValueCard({ iconKey = 'Development', title, className, onEdit, onDelete, showActions }: Props) {
  const IconSrc = Icons[iconKey as keyof typeof Icons] || Icons.Development;

  return (
    <div className={`${styles.value} ${className || ''}`}>
      {showActions && (
        <div className={styles.actions}>
          <div
            className={styles.editIcon}
            onClick={(e) => {
              e.stopPropagation();
              onEdit?.();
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
              onDelete?.();
            }}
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
      <img 
        className={styles['value__image']}
        src={IconSrc}
        alt={title}
      />
      <div className={styles['value__title']}>{title}</div>
    </div>
  )
}

export default ValueCard