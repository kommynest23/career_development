import apiClient from '../network/connection';

export interface EducationItem {
  id: number;
  title: string;
  description: string;
  position: number;
}

export interface CreateEducationRequest {
  title: string;
  description: string;
  position: number;
}

export const educationService = {
  async getEducations(): Promise<EducationItem[]> {
    const response = await apiClient.get('/education');
    return response.data;
  },

  async createEducation(educationData: CreateEducationRequest): Promise<EducationItem> {
    const response = await apiClient.post('/education', educationData);
    return response.data;
  },

  async updateEducation(id: number, educationData: CreateEducationRequest): Promise<EducationItem> {
    const response = await apiClient.put(`/education/${id}`, educationData);
    return response.data;
  },

  async deleteEducation(id: number): Promise<void> {
    await apiClient.delete(`/education/${id}`);
  }
};

