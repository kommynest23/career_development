import {useState, useRef, useEffect, useCallback} from 'react'
import FeedbackCard from './FeedbackCard'
import { useReviews } from '../../hooks/useReviews'
import { useAuth } from '../../hooks/useAuth'
import {Icons} from '../../assets/img/Icons'
import styles from './Feedback.module.scss'

function Feedback() {
  const { reviews, loading, error, updateReview } = useReviews();
  const { isAdmin } = useAuth();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [readyToRotate, setReadyToRotate] = useState(true);
  const [barWidth, setBarWidth] = useState(0);
  const barRef = useRef<HTMLDivElement | null>(null);
  const resizeObserverRef = useRef<ResizeObserver | null>(null);

  const cardsToShow = 3;
  const numOfSlides = Math.ceil(reviews.length / cardsToShow);

  const progressBarRef = useCallback((node: HTMLDivElement | null) => {
    if (node) {
      barRef.current = node;
      
      if (resizeObserverRef.current) {
        resizeObserverRef.current.disconnect();
      }

      const updateWidth = () => {
        const width = node.getBoundingClientRect().width;
        if (width > 0 && width !== barWidth) {
          setBarWidth(width);
        }
      };
      
      updateWidth();
      
      const ro = new ResizeObserver((entries) => {
        for (const entry of entries) {
          const newWidth = entry.contentRect.width;
          if (newWidth > 0) {
            setBarWidth(newWidth);
          }
        }
      });
      
      ro.observe(node);
      resizeObserverRef.current = ro;
    } else {
      if (resizeObserverRef.current) {
        resizeObserverRef.current.disconnect();
        resizeObserverRef.current = null;
      }
    }
  }, [barWidth]);

  useEffect(() => {
    const handleResize = () => {
      if (barRef.current) {
        const width = barRef.current.getBoundingClientRect().width;
        if (width > 0) {
          setBarWidth(width);
        }
      }
    };
    
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    if (reviews.length > 0 && barRef.current) {
      const timer = setTimeout(() => {
        const width = barRef.current?.getBoundingClientRect().width;
        if (width && width > 0) {
          setBarWidth(width);
        }
      }, 100);
      
      return () => clearTimeout(timer);
    }
  }, [reviews.length]);

  const filledPx = numOfSlides > 0 
    ? Math.min(barWidth, (barWidth / numOfSlides) * (currentIndex + 1))
    : 0;

  const scrollLeft = () => {
    if (currentIndex === 0) return;
    setReadyToRotate(false);
    setTimeout(() => {
      setCurrentIndex(prev => Math.max(prev - 1, 0));
      setTimeout(() => {
        setReadyToRotate(true);
      }, 300);
    }, 200);
  };

  const scrollRight = () => {
    if (currentIndex === numOfSlides - 1) return;
    setReadyToRotate(false);
    setTimeout(() => {
      setCurrentIndex(prev => Math.min(prev + 1, numOfSlides - 1));
      setTimeout(() => {
        setReadyToRotate(true);
      }, 300);
    }, 200);
  };

  const handleUpdateReview = async (reviewId: number, field: string, value: string) => {
    try {
      await updateReview(reviewId, { [field]: value });
    } catch (error) {
      console.error('Ошибка при обновлении отзыва:', error);
    }
  };

  const cardClasses = [
    'feedbackcard_first',
    'feedbackcard_second',
    'feedbackcard_third',
  ];

  const showProgressBar = reviews.length > cardsToShow;

  if (loading) {
    return (
      <div id="feedback" className={styles.feedback}>
        <div className={styles['feedback__title']}>Отзывы</div>
        <div className={styles.loading}>Загрузка отзывов...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div id="feedback" className={styles.feedback}>
        <div className={styles['feedback__title']}>Отзывы</div>
        <div className={styles.error}>Не удалось загрузить отзывы</div>
      </div>
    );
  }

  if (reviews.length === 0) {
    return (
      <div id="feedback" className={styles.feedback}>
        <div className={styles['feedback__title']}>Отзывы</div>
        <div className={styles.empty}>Отзывов пока нет</div>
      </div>
    );
  }

  const cards = reviews.map((review, ind) => {
    const start = currentIndex * cardsToShow;
    const end = start + cardsToShow - 1;

    const isFirstVisible = ind === start;
    const isLastVisible = ind === end;

    let rotateClass = '';
    if (readyToRotate) {
      if (isFirstVisible) rotateClass = 'feedbackcard_rotated-left';
      else if (isLastVisible) rotateClass = 'feedbackcard_rotated-right';
    }
    
    return (
      <FeedbackCard 
        key={review.id}
        name={review.name}
        avatar={review.avatar}
        position={review.description}
        text={review.text}
        className={`${cardClasses[ind % 3]} ${rotateClass}`}
        onUpdate={(field, value) => handleUpdateReview(review.id, field, value)}
        canEdit={isAdmin}
      />
    );
  });

  return (
    <div id="feedback" className={styles.feedback}>
      <div className={styles['feedback__title']}>Отзывы</div>

      <div className={styles['feedback__viewport']}>
        <div className={styles['feedback__cards']}
             style={{
               transform: `translateX(-${(100 / numOfSlides) * currentIndex}%)`,
               width: `${100 * numOfSlides}%`
             }}
        >
          {cards}
        </div>
      </div>
      
      <div className={styles['feedback__control']}>
        <div className={styles['feedback__arrow']}
             onClick={scrollLeft}>
          <img 
            className={styles['feedback__image']}
            src={Icons.LittleArrowLeft}
            alt={"left arrow"}
          />
        </div>

        {showProgressBar && (
          <div className={styles['feedback__container']}>
            <div className={styles['feedback__progressbar']} ref={progressBarRef}>
              <div className={styles['feedback__progressbar_filled']}
                   style={{
                     width: `${filledPx}px`
                   }}></div>
            </div>
          </div>
        )}

        <div className={styles['feedback__arrow']}
             onClick={scrollRight}>
          <img 
            className={styles['feedback__image']}
            src={Icons.LittleArrowRight}
            alt={"right arrow"}
          />
        </div>
      </div>
    </div>
  )
}

export default Feedback;