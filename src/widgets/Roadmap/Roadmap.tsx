import Roadmap_pic from '/roadmap.png';
import styles from './Roadmap.module.scss';

function Roadmap() {
  //TODO: Убрать картинку карты....

  return (
    <>
      <div className={styles['roadmap']}>
        <div className={styles['roadmap__title--main']}>
          Дорожная карта
        </div>
        <div className={styles['roadmap__title--sub']}>
          стажера
        </div>
        <div className={styles['roadmap__map']}>
          <img
            src={Roadmap_pic}
            alt={'roadmap'}
            draggable={false}
            style={{userSelect: 'none'}}>
          </img>
        </div>
        <div className={styles['roadmap__checkpoints']}>
          <div className={styles['roadmap__checkpoints__deadline']}>
            Итого: 12 месяцев
          </div>
          <div className={styles['roadmap__checkpoints__steps']}>
            <div className={`${styles['step']} ${styles[`step1`]}`}>
            <span>
              Шаг 1
              <br></br>
              1-3 мес.
            </span>
            </div>
            <div className={`${styles['step']} ${styles[`step2`]}`}>
            <span>
              Шаг 2
              <br></br>
              4-9 мес.
            </span>
            </div>
            <div className={`${styles['step']} ${styles[`step3`]}`}>
            <span>
              Шаг 3
              <br></br>
              10-12 мес.
            </span>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Roadmap