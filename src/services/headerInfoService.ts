import apiClient from '../network/connection';

export interface MainInfoItem {
  id: number;
  name: string;
  value: string;
  position: number;
}

export interface HeaderInfoData {
  description: string;
  info: MainInfoItem[];
}

export interface UpdateHeaderInfoRequest {
  description: string;
}

export const headerInfoService = {
  async getHeaderInfo(): Promise<HeaderInfoData> {
    const response = await apiClient.get('/main');
    return response.data;
  },

  async updateHeaderInfo(headerInfoData: UpdateHeaderInfoRequest): Promise<HeaderInfoData> {
    const response = await apiClient.put('/main', headerInfoData);
    return response.data;
  },

  async updateInfoItem(id: number, infoData: { name: string; value: string; position: number }): Promise<MainInfoItem> {
    const response = await apiClient.put(`/main/info/${id}`, infoData);
    return response.data;
  },

  async deleteInfoItem(id: number): Promise<void> {
    await apiClient.delete(`/main/info/${id}`);
  },

  async createInfoItem(infoData: { name: string; value: string; position: number }): Promise<MainInfoItem> {
    const response = await apiClient.post('/main/info', infoData);
    return response.data;
  },

  async getInfoItems(): Promise<MainInfoItem[]> {
    const response = await apiClient.get('/main/info');
    return response.data;
  }
};
