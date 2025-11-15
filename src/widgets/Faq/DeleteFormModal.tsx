import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button
} from '@mui/material';
import { FaqItem } from '../../services/faqService';

interface DeleteConfirmModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  deletingQuestion: FaqItem | null;
  isDeleting: boolean;
}

export const DeleteConfirmModal = ({
  open,
  onClose,
  onConfirm,
  deletingQuestion,
  isDeleting
}: DeleteConfirmModalProps) => {
  return (
    <Dialog 
      open={open} 
      onClose={onClose}
    >
      <DialogTitle>Подтверждение удаления</DialogTitle>
      <DialogContent>
        <p>Вы уверены, что хотите удалить вопрос:</p>
        <p style={{ fontStyle: 'italic', color: '#666', margin: '10px 0', padding: '8px', background: '#f5f5f5', borderRadius: '4px' }}>
          "{deletingQuestion?.question}"
        </p>
        <p>С ответом:</p>
        <p style={{ fontStyle: 'italic', color: '#666', margin: '5px 0', padding: '8px', background: '#f5f5f5', borderRadius: '4px' }}>
          "{deletingQuestion?.answer}"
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