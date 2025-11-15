import apiClient from '../network/connection';

export interface CompanyValue {
  id: number;
  title: string;
  position: number;
}

export interface AboutUsData {
  description: string;
  companyValues: CompanyValue[];
}

export interface UpdateAboutUsRequest {
  description: string;
  companyValues: {
    title: string;
    position: number;
  }[];
}

export const aboutUsService = {
  async getAboutUs(): Promise<AboutUsData> {
    const response = await apiClient.get('/about');
    return response.data;
  },

  async updateAboutUs(aboutData: UpdateAboutUsRequest): Promise<AboutUsData> {
    const response = await apiClient.put('/about', aboutData);
    return response.data;
  }
};