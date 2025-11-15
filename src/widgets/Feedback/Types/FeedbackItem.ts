import {Icons} from '../../../assets/img/Icons'

export interface FeedbackItem {
  id: number;
  img: keyof typeof Icons;
  alt: string;
  name: string;
  position: string;
  text: string;
}