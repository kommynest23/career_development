import apiClient from '../network/connection';

export interface ContactsData {
  phoneNumber: string;
  telegram: string;
  email: string;
}

export const contactsService = {
  async getContacts(): Promise<ContactsData> {
    const response = await apiClient.get('/contacts');
    return response.data;
  },

  async updateContacts(contactsData: ContactsData): Promise<ContactsData> {
    const response = await apiClient.put('/contacts', contactsData);
    return response.data;
  },

  async deleteContacts(): Promise<void> {
    await apiClient.delete('/contacts');
  }
};

