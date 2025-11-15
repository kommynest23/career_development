import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  IconButton,
  Typography
} from '@mui/material';
import { useState, useEffect } from 'react';
import { AboutUsData, UpdateAboutUsRequest } from '../../services/aboutUsService';
import { Icons } from '../../assets/img/Icons';

interface AboutUsEditModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (data: UpdateAboutUsRequest) => Promise<void>;
  aboutData: AboutUsData | null;
}

const availableIcons = [
  { key: 'Responsibility', label: 'Ответственность' },
  { key: 'Care', label: 'Забота' },
  { key: 'Goal', label: 'Целеустремленность' },
  { key: 'Staff', label: 'Команда' },
  { key: 'Development', label: 'Развитие' },
];

const AboutUsEditModal = ({
  open,
  onClose,
  onSave,
  aboutData
}: AboutUsEditModalProps) => {
  const [description, setDescription] = useState('');
  const [companyValues, setCompanyValues] = useState<Array<{
    id: number;
    title: string;
    position: number;
    iconKey: string;
  }>>([]);
  const [selectedValueIndex, setSelectedValueIndex] = useState<number>(0);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (aboutData) {
      setDescription(aboutData.description);
      
      const valuesWithIcons = aboutData.companyValues.map((value, index) => ({
        ...value,
        iconKey: availableIcons[index % availableIcons.length].key
      }));
      
      setCompanyValues(valuesWithIcons);
      setSelectedValueIndex(0);
    }
  }, [aboutData, open]);

  const handleSave = async () => {
    if (!aboutData) return;

    try {
      setIsSaving(true);
      
      const updateData: UpdateAboutUsRequest = {
        description,
        companyValues: companyValues.map(value => ({
          title: value.title,
          position: value.position
        }))
      };

      await onSave(updateData);
    } catch (err) {
      console.error('Ошибка при сохранении:', err);
    } finally {
      setIsSaving(false);
    }
  };

  const handleValueChange = (field: string, value: string | number) => {
    const newValues = [...companyValues];
    newValues[selectedValueIndex] = {
      ...newValues[selectedValueIndex],
      [field]: value
    };
    setCompanyValues(newValues);
  };

  const moveValue = (index: number, direction: 'up' | 'down') => {
    if (
      (direction === 'up' && index === 0) ||
      (direction === 'down' && index === companyValues.length - 1)
    ) {
      return;
    }

    const newValues = [...companyValues];
    const newPosition = direction === 'up' ? index - 1 : index + 1;
    
    [newValues[index], newValues[newPosition]] = [newValues[newPosition], newValues[index]];
    
    newValues.forEach((value, idx) => {
      value.position = idx + 1;
    });

    setCompanyValues(newValues);
    setSelectedValueIndex(newPosition);
  };

  if (!aboutData) return null;

  const selectedValue = companyValues[selectedValueIndex];

  return (
    <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth>
      <DialogTitle>Редактирование раздела "О нас"</DialogTitle>
      <DialogContent>
        <Box sx={{ mt: 2, display: 'flex', flexDirection: 'column', gap: 3 }}>
          <Box>
            <Typography variant="h6" gutterBottom>
              Описание компании
            </Typography>
            <TextField
              fullWidth
              label="Описание компании"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              multiline
              rows={4}
              margin="normal"
            />
          </Box>

          <Box>
            <Typography variant="h6">
              Ценности компании
            </Typography>

            <FormControl fullWidth margin="normal">
              <InputLabel>Выберите ценность для редактирования</InputLabel>
              <Select
                value={selectedValueIndex}
                onChange={(e) => setSelectedValueIndex(Number(e.target.value))}
                label="Выберите ценность для редактирования"
              >
                {companyValues.map((value, index) => (
                  <MenuItem key={value.id} value={index}>
                    {value.title} (Позиция: {value.position})
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {selectedValue && (
              <Box sx={{ p: 2, border: '1px solid #e0e0e0', borderRadius: 1, mt: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                  <Typography variant="h6">
                    Редактирование: {selectedValue.title}
                  </Typography>
                  <Box>
                    <IconButton 
                      onClick={() => moveValue(selectedValueIndex, 'up')}
                      disabled={selectedValueIndex === 0}
                      title="Переместить вверх"
                    >
                      ↑
                    </IconButton>
                    <IconButton 
                      onClick={() => moveValue(selectedValueIndex, 'down')}
                      disabled={selectedValueIndex === companyValues.length - 1}
                      title="Переместить вниз"
                    >
                      ↓
                    </IconButton>
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                  <TextField
                    label="Название ценности"
                    value={selectedValue.title}
                    onChange={(e) => handleValueChange('title', e.target.value)}
                    sx={{ flex: 1, minWidth: 200 }}
                    margin="normal"
                  />

                  <TextField
                    label="Позиция"
                    type="number"
                    value={selectedValue.position}
                    onChange={(e) => handleValueChange('position', parseInt(e.target.value) || 1)}
                    sx={{ width: 100 }}
                    margin="normal"
                    slotProps={{
                      htmlInput: {
                        min: 1
                      }
                    }}
                  />
                </Box>

                <Box sx={{ mt: 2 }}>
                  <Typography variant="body2" gutterBottom>
                    Предпросмотр:
                  </Typography>
                  <Box 
                    sx={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: 2,
                      p: 2,
                      border: '1px solid #f0f0f0',
                      borderRadius: 1,
                      backgroundColor: '#fafafa'
                    }}
                  >
                    <img 
                      src={Icons[selectedValue.iconKey as keyof typeof Icons]} 
                      alt={selectedValue.title}
                      style={{ width: 40, height: 40, flexShrink: 0 }}
                    />
                    <Typography 
                      variant="body1" 
                      sx={{ 
                        wordBreak: 'break-word',
                        overflow: 'hidden',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        lineHeight: 1.4,
                        maxHeight: '2.8em'
                      }}
                    >
                      {selectedValue.title}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            )}
          </Box>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={isSaving}>
          Отмена
        </Button>
        <Button 
          onClick={handleSave} 
          variant="contained" 
          disabled={isSaving || !description.trim() || companyValues.some(v => !v.title.trim())}
        >
          {isSaving ? 'Сохранение...' : 'Сохранить все изменения'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AboutUsEditModal;