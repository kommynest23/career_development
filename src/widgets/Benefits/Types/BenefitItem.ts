import {Icons} from '../../../assets/img/Icons'

export interface BenefitItem {
  id: number;
  img: keyof typeof Icons;
  alt: string;
  text: string;
}