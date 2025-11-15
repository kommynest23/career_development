import styles from './WeCooperate.module.scss'
import {Icons} from "../../assets/img/Icons";

function WeCooperate() {

  const logos = [
    Icons.ITMO,
    Icons.ETU,
    Icons.POLY,
    Icons.GUAP,
    Icons.VOENMEX,
    Icons.BONCH,
  ]

  const duplicatedLogos = [...logos, ...logos];

  return (
    <div id="partners" className={styles['cooperate']}>
      <div className={styles['cooperate__header']}>
        <div className={styles['cooperate__header__title']}>
          Мы сотрудничаем
        </div>
        <div className={styles['cooperate__header__subTitle']}>
          Какой-то мотивационный красивый текст.Какой-то мотивационный красивый текст Какой-то мотивационный красивый
          текст
        </div>
      </div>
      <div className={styles['cooperate__slider']}>
        <div className={styles['cooperate__slider__container']}>
          {duplicatedLogos.map((logo, index) => (
            <div
              key={`${index}-${logo}`}
              className={styles['cooperate__slider__item']}
            >
              <img src={logo} alt={`Company logo ${index}`}/>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default WeCooperate