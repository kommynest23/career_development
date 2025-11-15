import apiClient from '../network/connection';

export interface Review {
  id: number;
  name: string;
  avatar: string;
  description: string;
  text: string;
  jobTitle: string;
  position: number;
}

export interface UpdateReviewData {
  name?: string;
  avatar?: string;
  description?: string;
  text?: string;
  jobTitle?: string;
  position?: number;
}

let cachedReviews: Review[] = [];

export const reviewService = {
  async getReviews(): Promise<Review[]> {
    try {
      const response = await apiClient.get<Review[]>('/reviews');
      cachedReviews = response.data;
      return response.data;
    } catch (error) {
      console.error('Ошибка получения отзывов:', error);
      throw error;
    }
  },

  async updateReview(id: number, reviewData: UpdateReviewData): Promise<Review> {
    try {
      let currentReview = cachedReviews.find(review => review.id === id);
      
      if (!currentReview) {
        await this.getReviews();
        currentReview = cachedReviews.find(review => review.id === id);
        
        if (!currentReview) {
          throw new Error(`Отзыв с ${id} не найден`);
        }
      }

      const fullData = {
        name: reviewData.name ?? currentReview.name,
        avatar: reviewData.avatar ?? currentReview.avatar,
        description: reviewData.description ?? currentReview.description,
        text: reviewData.text ?? currentReview.text,
        jobTitle: reviewData.jobTitle ?? currentReview.jobTitle,
        position: reviewData.position ?? currentReview.position
      };
      
      const response = await apiClient.put<Review>(`/reviews/${id}`, fullData);
      
      const updatedReview = response.data;
      cachedReviews = cachedReviews.map(review => 
        review.id === id ? updatedReview : review
      );
      
      return updatedReview;
      
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Ошибка при обновлении отзыва');
    }
  },
};

export default reviewService;