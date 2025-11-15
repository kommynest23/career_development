import { useState, useEffect } from 'react';
import { Review, UpdateReviewData } from '../services/reviewService';
import reviewService from '../services/reviewService';

export const useReviews = () => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      setError(null);
      const reviewsData = await reviewService.getReviews();
      setReviews(reviewsData);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Ошибка при загрузке отзывов');
    } finally {
      setLoading(false);
    }
  };

  const updateReview = async (id: number, reviewData: UpdateReviewData) => {
    try {
      const updatedReview = await reviewService.updateReview(id, reviewData);
      setReviews(prev => prev.map(review => 
        review.id === id ? updatedReview : review
      ));
      return updatedReview;
    } catch (err: any) {
      throw new Error(err.response?.data?.message || 'Ошибка при обновлении отзыва');
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  return {
    reviews,
    loading,
    error,
    refetch: fetchReviews,
    updateReview,
  };
};