import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box
} from '@mui/material';
import { EducationItem, CreateEducationRequest } from '../../services/educationService';

interface EducationEditFormModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (formData: CreateEducationRequest) => Promise<void>;
  editingItem?: EducationItem | null;
  formData: CreateEducationRequest;
  onFormChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  isSaving: boolean;
}

const EditFormModal = ({
  open,
  onClose,
  onSave,
  editingItem,
  formData,
  onFormChange,
  isSaving
}: EducationEditFormModalProps) => {
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSave(formData);
  };

  return (
    <Dialog 
      open={open} 
      onClose={onClose}
      maxWidth="md"
      fullWidth
    >
      <DialogTitle sx={{ textAlign: 'center' }}>
        {editingItem ? 'Редактирование обучения' : 'Добавление обучения'}
      </DialogTitle>
      <DialogContent>
        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
          <TextField
            fullWidth
            label="Заголовок"
            name="title"
            value={formData.title}
            onChange={onFormChange}
            margin="normal"
            required
          />
          <TextField
            fullWidth
            label="Описание"
            name="description"
            value={formData.description}
            onChange={onFormChange}
            margin="normal"
            multiline
            rows={4}
            required
          />
          <TextField
            fullWidth
            label="Позиция"
            name="position"
            type="number"
            value={formData.position}
            onChange={onFormChange}
            margin="normal"
            slotProps={{
              htmlInput: {
                min: 0,
                step: 1
              }
            }}
            required
          />
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={isSaving}>
          Отмена
        </Button>
        <Button 
          onClick={() => onSave(formData)} 
          variant="contained" 
          disabled={isSaving || !formData.title || !formData.description}
        >
          {isSaving ? 'Сохранение...' : (editingItem ? 'Сохранить' : 'Добавить')}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditFormModal;