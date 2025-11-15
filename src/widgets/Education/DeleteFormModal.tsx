import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button
} from '@mui/material';
import { EducationItem } from '../../services/educationService';

interface EducationDeleteConfirmModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  deletingItem: EducationItem | null;
  isDeleting: boolean;
}

export const DeleteConfirmModal = ({
  open,
  onClose,
  onConfirm,
  deletingItem,
  isDeleting
}: EducationDeleteConfirmModalProps) => {
  return (
    <Dialog 
      open={open} 
      onClose={onClose}
    >
      <DialogTitle>Подтверждение удаления</DialogTitle>
      <DialogContent>
        <p>Вы уверены, что хотите удалить обучение:</p>
        <p style={{ fontStyle: 'italic', color: '#666', margin: '10px 0', padding: '8px', background: '#f5f5f5', borderRadius: '4px' }}>
          "{deletingItem?.title}"
        </p>
        <p>С описанием:</p>
        <p style={{ fontStyle: 'italic', color: '#666', margin: '5px 0', padding: '8px', background: '#f5f5f5', borderRadius: '4px' }}>
          "{deletingItem?.description}"
        </p>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={isDeleting}>
          Отмена
        </Button>
        <Button 
          onClick={onConfirm} 
          color="error" 
          variant="contained" 
          disabled={isDeleting}
        >
          {isDeleting ? 'Удаление...' : 'Удалить'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};