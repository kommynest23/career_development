import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box
} from '@mui/material';
import { useState } from 'react';
import { MainInfoItem } from '../../services/headerInfoService';

interface DeleteFormHeaderInfoProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  deletingItem: MainInfoItem | null;
}

const DeleteFormHeaderInfo = ({
  open,
  onClose,
  onConfirm,
  deletingItem
}: DeleteFormHeaderInfoProps) => {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleConfirm = async () => {
    try {
      setIsDeleting(true);
      await onConfirm();
    } catch (err) {
      console.error('Ошибка при удалении:', err);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Подтверждение удаления</DialogTitle>
      <DialogContent>
        <Typography>
          Вы уверены, что хотите удалить показатель:
        </Typography>
        <Box 
          sx={{ 
            p: 2, 
            my: 2, 
            border: '1px solid #e0e0e0', 
            borderRadius: 1,
            backgroundColor: '#fafafa'
          }}
        >
          <Typography variant="h6" sx={{ color: '#1127EB', fontWeight: 'bold', textAlign: 'center' }}>
            {deletingItem?.value}
          </Typography>
          <Typography variant="body1" sx={{ textAlign: 'center' }}>
            {deletingItem?.name}
          </Typography>
        </Box>
        <Typography variant="body2" color="text.secondary">
          Это действие нельзя отменить. Показатель будет полностью удален из системы.
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={isDeleting}>
          Отмена
        </Button>
        <Button 
          onClick={handleConfirm} 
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

export default DeleteFormHeaderInfo;