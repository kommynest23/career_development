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
import { HeaderInfoData, MainInfoItem } from '../../services/headerInfoService';

interface EditFormHeaderInfoProps {
  open: boolean;
  onClose: () => void;
  onSave: (data: HeaderInfoData) => Promise<void>;
  headerData: HeaderInfoData | null;
}

const EditFormHeaderInfo = ({
  open,
  onClose,
  onSave,
  headerData
}: EditFormHeaderInfoProps) => {
  const [description, setDescription] = useState('');
  const [infoItems, setInfoItems] = useState<MainInfoItem[]>([]);
  const [selectedItemIndex, setSelectedItemIndex] = useState<number>(0);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (headerData) {
      setDescription(headerData.description);
      const sortedItems = [...headerData.info].sort((a, b) => a.position - b.position);
      setInfoItems(sortedItems);
      setSelectedItemIndex(0);
    }
  }, [headerData, open]);

  const handleSave = async () => {
  if (!headerData) return;

  try {
    setIsSaving(true);
    
    const updateData: HeaderInfoData = {
      description,
      info: infoItems
    };

    await onSave(updateData);
  } catch (err) {
    console.error('Ошибка при сохранении:', err);
  } finally {
    setIsSaving(false);
  }
};

  const handleItemChange = (field: string, value: string | number) => {
    const newItems = [...infoItems];
    newItems[selectedItemIndex] = {
      ...newItems[selectedItemIndex],
      [field]: value
    };
    setInfoItems(newItems);
  };

  const addNewItem = () => {
    const newPosition = Math.max(...infoItems.map(item => item.position), 0) + 1;
    const newId = -Date.now();
    
    setInfoItems([
      ...infoItems,
      {
        id: newId,
        name: 'Новый показатель',
        value: '0+',
        position: newPosition
      }
    ]);
    
    setSelectedItemIndex(infoItems.length);
  };

  const moveItem = (index: number, direction: 'up' | 'down') => {
    if (
      (direction === 'up' && index === 0) ||
      (direction === 'down' && index === infoItems.length - 1)
    ) {
      return;
    }

    const newItems = [...infoItems];
    const newPosition = direction === 'up' ? index - 1 : index + 1;
    
    [newItems[index], newItems[newPosition]] = [newItems[newPosition], newItems[index]];
    
    newItems.forEach((item, idx) => {
      item.position = idx + 1;
    });

    setInfoItems(newItems);
    setSelectedItemIndex(newPosition);
  };

  if (!headerData) return null;

  const selectedItem = infoItems[selectedItemIndex];

  return (
    <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth>
      <DialogTitle>Редактирование раздела "Главная"</DialogTitle>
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
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6">
                Показатели
              </Typography>
              <Button variant="outlined" onClick={addNewItem}>
                Добавить показатель
              </Button>
            </Box>

            <FormControl fullWidth margin="normal">
              <InputLabel>Выберите показатель для редактирования</InputLabel>
              <Select
                value={selectedItemIndex}
                onChange={(e) => setSelectedItemIndex(Number(e.target.value))}
                label="Выберите показатель для редактирования"
              >
                {infoItems.map((item, index) => (
                  <MenuItem key={item.id} value={index}>
                    {item.name} (Значение: {item.value})
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {selectedItem && (
              <Box sx={{ p: 2, border: '1px solid #e0e0e0', borderRadius: 1, mt: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                  <Typography variant="h6">
                    Редактирование: {selectedItem.name}
                  </Typography>
                  <Box>
                    <IconButton 
                      onClick={() => moveItem(selectedItemIndex, 'up')}
                      disabled={selectedItemIndex === 0}
                      title="Переместить вверх"
                    >
                      ↑
                    </IconButton>
                    <IconButton 
                      onClick={() => moveItem(selectedItemIndex, 'down')}
                      disabled={selectedItemIndex === infoItems.length - 1}
                      title="Переместить вниз"
                    >
                      ↓
                    </IconButton>
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                  <TextField
                    label="Название показателя"
                    value={selectedItem.name}
                    onChange={(e) => handleItemChange('name', e.target.value)}
                    sx={{ flex: 1, minWidth: 200 }}
                    margin="normal"
                  />
                  
                  <TextField
                    label="Значение"
                    value={selectedItem.value}
                    onChange={(e) => handleItemChange('value', e.target.value)}
                    sx={{ width: 120 }}
                    margin="normal"
                    placeholder="500+"
                  />

                  <TextField
                    label="Позиция"
                    type="number"
                    value={selectedItem.position}
                    onChange={(e) => handleItemChange('position', parseInt(e.target.value) || 1)}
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
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 1,
                      p: 2,
                      border: '1px solid #f0f0f0',
                      borderRadius: 1,
                      backgroundColor: '#fafafa',
                      maxWidth: 200
                    }}
                  >
                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#1127EB' }}>
                      {selectedItem.value}
                    </Typography>
                    <Typography 
                      variant="body2" 
                      sx={{ 
                        textAlign: 'center',
                        wordBreak: 'break-word'
                      }}
                    >
                      {selectedItem.name}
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
          disabled={isSaving || !description.trim() || infoItems.some(item => !item.name.trim() || !item.value.trim())}
        >
          {isSaving ? 'Сохранение...' : 'Сохранить все изменения'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditFormHeaderInfo;