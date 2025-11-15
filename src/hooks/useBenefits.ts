import { useState, useEffect } from 'react';
import { Benefit, BenefitsService } from '../services/benefitsService';

export const useBenefits = () => {
  const [benefits, setBenefits] = useState<Benefit[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBenefits = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await BenefitsService.getAllBenefits();
      setBenefits(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch benefits');
    } finally {
      setLoading(false);
    }
  };

  const fetchBenefitById = async (id: number): Promise<Benefit | null> => {
    try {
      const benefit = await BenefitsService.getBenefitById(id);
      return benefit;
    } catch (err) {
      console.error('Error fetching benefit:', err);
      return null;
    }
  };

  const updateBenefit = async (id: number, newText: string): Promise<void> => {
    try {
      const updatedBenefit = await BenefitsService.updateBenefitText(id, newText);
      
      setBenefits(prevBenefits => 
        prevBenefits.map(benefit => 
          benefit.id === id ? updatedBenefit : benefit
        )
      );
    } catch (err) {
      console.error('Error updating benefit:', err);
      throw err;
    }
  };

  const createBenefit = async (text: string): Promise<void> => {
    try {
      const nextPosition = benefits.length > 0 
        ? Math.max(...benefits.map(b => b.position || 0)) + 1 
        : 1;

      const newBenefit = await BenefitsService.createBenefitWithMapping(text, nextPosition);
      
      setBenefits(prevBenefits => [...prevBenefits, newBenefit]);
    } catch (err) {
      console.error('Error creating benefit:', err);
      throw err;
    }
  };

  const deleteBenefit = async (id: number): Promise<void> => {
    try {
      await BenefitsService.deleteBenefit(id);
      
      setBenefits(prevBenefits => prevBenefits.filter(benefit => benefit.id !== id));
    } catch (err) {
      console.error('Error deleting benefit:', err);
      throw err;
    }
  };

  useEffect(() => {
    fetchBenefits();
  }, []);

  return {
    benefits,
    loading,
    error,
    refetch: fetchBenefits,
    getBenefitById: fetchBenefitById,
    updateBenefit,
    createBenefit,
    deleteBenefit
  };
};