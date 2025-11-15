import styles from './InfiniteLine.module.scss';

const items = [
  "✦",
  "официальное трудоустройство с 1 дня",
  "✦",
  "Зарплата во время стажировки",
  "✦",
  "Отпускные и больничные",
  "✦",
  "Официальное трудоустройство с 1 дня",
  "✦",
  "Зарплата во время стажировки",
  "✦",
  "Работаем с 2022 года"
];

const InfiniteLine = () => {
  return (
    <div className={styles['infinite-line-wrapper']}>
      <div className={styles['gradient-line-back']}></div>
      <div className={styles['scroller-container']}>
        <div className={styles['scroller-content']}>
          {[...items, ...items].map((text, index) => (
            <span
              key={index}
              className={styles['scroller-item']}
            >
              {text}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InfiniteLine;