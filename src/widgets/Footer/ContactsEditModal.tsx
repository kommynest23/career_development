import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box
} from '@mui/material';
import { useState, useEffect } from 'react';
import { ContactsData } from '../../services/contactsService';

interface ContactsEditModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (data: ContactsData) => Promise<void>;
  contactsData: ContactsData | null;
}

const ContactsEditModal = ({
  open,
  onClose,
  onSave,
  contactsData
}: ContactsEditModalProps) => {
  const [formData, setFormData] = useState<ContactsData>({
    phoneNumber: '',
    telegram: '',
    email: ''
  });
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (contactsData) {
      setFormData(contactsData);
    }
  }, [contactsData, open]);

  const handleSave = async () => {
    try {
      setIsSaving(true);
      await onSave(formData);
    } catch (err) {
      console.error('Ошибка при сохранении:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const handleChange = (field: keyof ContactsData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Редактирование контактов</DialogTitle>
      <DialogContent>
        <Box sx={{ mt: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
          <TextField
            fullWidth
            label="Номер телефона"
            value={formData.phoneNumber}
            onChange={(e) => handleChange('phoneNumber', e.target.value)}
            placeholder="+79991234567"
          />
          <TextField
            fullWidth
            label="Telegram"
            value={formData.telegram}
            onChange={(e) => handleChange('telegram', e.target.value)}
            placeholder="username или ссылка"
          />
          <TextField
            fullWidth
            label="Email"
            type="email"
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="example@mail.com"
          />
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={isSaving}>
          Отмена
        </Button>
        <Button 
          onClick={handleSave} 
          variant="contained" 
          disabled={isSaving}
        >
          {isSaving ? 'Сохранение...' : 'Сохранить'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ContactsEditModal;