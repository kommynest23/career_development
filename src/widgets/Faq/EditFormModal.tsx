import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box
} from '@mui/material';
import { FaqItem, CreateFaqRequest } from '../../services/faqService';

interface EditFormModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (formData: CreateFaqRequest) => Promise<void>;
  editingQuestion?: FaqItem | null;
  formData: CreateFaqRequest;
  onFormChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  isSaving: boolean;
}

const EditFormModal = ({
  open,
  onClose,
  onSave,
  editingQuestion,
  formData,
  onFormChange,
  isSaving
}: EditFormModalProps) => {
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
        {editingQuestion ? 'Редактирование вопроса' : 'Добавление вопроса'}
      </DialogTitle>
      <DialogContent>
        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
          <TextField
            fullWidth
            label="Вопрос"
            name="question"
            value={formData.question}
            onChange={onFormChange}
            margin="normal"
            required
          />
          <TextField
            fullWidth
            label="Ответ"
            name="answer"
            value={formData.answer}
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
          disabled={isSaving || !formData.question || !formData.answer}
        >
          {isSaving ? 'Сохранение...' : (editingQuestion ? 'Сохранить' : 'Добавить')}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditFormModal;