import apiClient from '../network/connection';
import { Icons } from '../assets/img/Icons';

export interface BenefitFromServer {
  id: number;
  description: string;
  position: number;
}

export interface Benefit {
  id: number;
  img: keyof typeof Icons;
  alt: string;
  text: string;
  position?: number;
}

const benefitMapping: { [key: string]: { img: keyof typeof Icons; alt: string } } = {
  "Доступная библиотека обучающих курсов по hard и soft": { 
    img: 'Library', 
    alt: 'Библиотека' 
  },
  "Гибкий график работы 10/10 (удаленка/коворкинг)": { 
    img: 'Clock', 
    alt: 'График' 
  },
  "Куратор на протяжении всего обучения": { 
    img: 'Person', 
    alt: 'Куратор' 
  },
  "Работа с наставником над реальными проектами": { 
    img: 'BriefCaseCheck', 
    alt: 'Проекты' 
  },
  "Возможность пройти произв. практику": { 
    img: 'Check', 
    alt: 'Возможность' 
  },
  "Возможность написать диплом с научным руководителем": { 
    img: 'PersonEdit', 
    alt: 'Научный руководитель' 
  },
  "Корпоративные мероприятия": { 
    img: 'Event', 
    alt: 'Корпоративные мероприятия' 
  },
  "Доступный ДМС. Спортивные секции, Тренажерный зал": { 
    img: 'Coffee', 
    alt: 'Бонусы' 
  },
  "Дружный коллектив": { 
    img: 'Smile', 
    alt: 'Дружный коллектив' 
  },
  "Карьерный рост после обучения": { 
    img: 'ArrowGrowth', 
    alt: 'Карьерный рост' 
  }
};

const getBenefitMapping = (description: string): { img: keyof typeof Icons; alt: string } => {
  return benefitMapping[description] || { 
    img: 'Check',
    alt: 'Преимущество' 
  };
};

class benefitsService {
  async getAllBenefits(): Promise<Benefit[]> {
    try {
      const response = await apiClient.get<BenefitFromServer[]>('/benefits');
      
      const sortedData = response.data.sort((a, b) => a.position - b.position);
      
      const benefits: Benefit[] = sortedData.map((item) => {
        const mapping = getBenefitMapping(item.description);
        
        return {
          id: item.id,
          text: item.description,
          img: mapping.img,
          alt: mapping.alt,
          position: item.position
        };
      });
      
      return benefits;
    } catch (error) {
      console.error('Error fetching benefits:', error);
      throw error;
    }
  }

  async getBenefitById(id: number): Promise<Benefit> {
    try {
      const response = await apiClient.get<BenefitFromServer>(`/benefits/${id}`);
      const item = response.data;
      
      const mapping = getBenefitMapping(item.description);
      
      return {
        id: item.id,
        text: item.description,
        img: mapping.img,
        alt: mapping.alt,
        position: item.position
      };
    } catch (error) {
      console.error(`Error fetching benefit ${id}:`, error);
      throw error;
    }
  }

  async updateBenefit(id: number, benefitData: Partial<BenefitFromServer>): Promise<BenefitFromServer> {
    try {
      const response = await apiClient.put<BenefitFromServer>(`/benefits/${id}`, benefitData);
      return response.data;
    } catch (error) {
      console.error(`Error updating benefit ${id}:`, error);
      throw error;
    }
  }

  async updateBenefitText(id: number, newText: string): Promise<Benefit> {
    try {
      const updatedBenefit = await this.updateBenefit(id, { description: newText });
      
      const mapping = getBenefitMapping(updatedBenefit.description);
      
      return {
        id: updatedBenefit.id,
        text: updatedBenefit.description,
        img: mapping.img,
        alt: mapping.alt,
        position: updatedBenefit.position
      };
    } catch (error) {
      console.error(`Error updating benefit text ${id}:`, error);
      throw error;
    }
  }

  async createBenefit(benefitData: Omit<BenefitFromServer, 'id'>): Promise<BenefitFromServer> {
    try {
      const response = await apiClient.post<BenefitFromServer>('/benefits', benefitData);
      return response.data;
    } catch (error) {
      console.error('Error creating benefit:', error);
      throw error;
    }
  }

  async createBenefitWithMapping(text: string, position: number): Promise<Benefit> {
    try {
      const newBenefit = await this.createBenefit({ 
        description: text, 
        position 
      });
      
      const mapping = getBenefitMapping(newBenefit.description);
      
      return {
        id: newBenefit.id,
        text: newBenefit.description,
        img: mapping.img,
        alt: mapping.alt,
        position: newBenefit.position
      };
    } catch (error) {
      console.error('Error creating benefit:', error);
      throw error;
    }
  }

  async deleteBenefit(id: number): Promise<void> {
    try {
      await apiClient.delete(`/benefits/${id}`);
    } catch (error) {
      console.error(`Error deleting benefit ${id}:`, error);
      throw error;
    }
  }
}

export const BenefitsService = new benefitsService();