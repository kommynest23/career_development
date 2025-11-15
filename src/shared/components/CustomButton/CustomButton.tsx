import style from './CustomButton.module.css';

interface CustomButtonProps {
  text: string;
  onClick: () => void;
  className?: string;
  component?: 'headerInfo' | 'header' | 'default';
}

const CustomButton = ({ 
  text, 
  onClick, 
  className = '', 
  component = 'default' 
}: CustomButtonProps) => {

  // Динамически выбираем класс компонента
  const componentClass = style[component] || '';
  
  // Объединяем все классы
  const buttonClasses = `${style.MyBtn} ${componentClass} ${className}`.trim();

  return (
    <button className={buttonClasses} onClick={onClick}>
      {text}
    </button>
  );
};

export default CustomButton;