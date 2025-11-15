import apiClient from '../network/connection';

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
  position: number;
}

export interface CreateFaqRequest {
  question: string;
  answer: string;
  position: number;
}

export const faqService = {
  async getFaqs(): Promise<FaqItem[]> {
    const response = await apiClient.get('/faq');
    return response.data;
  },

  async createFaq(faqData: CreateFaqRequest): Promise<FaqItem> {
    const response = await apiClient.post('/faq', faqData);
    return response.data;
  },

  async updateFaq(id: number, faqData: CreateFaqRequest): Promise<FaqItem> {
    const response = await apiClient.put(`/faq/${id}`, faqData);
    return response.data;
  },

  async deleteFaq(id: number): Promise<void> {
    await apiClient.delete(`/faq/${id}`);
  }
};