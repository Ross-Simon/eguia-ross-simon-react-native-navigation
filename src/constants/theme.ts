import { Theme } from '../types';

export const lightTheme: Theme = {
  mode: 'light',
  colors: {
    background: '#F5F5F0',        
    card: '#FFFFFF',               
    text: '#1A1A1A',               
    subText: '#5A5A5A',            
    primary: '#3E5641',            
    border: '#D0D0C8',             
    danger: '#800000',             
    success: '#3E5641',           
  },
};

export const darkTheme: Theme = {
  mode: 'dark',
  colors: {
    background: '#1A1A1A',         
    card: '#252525',               
    text: '#F0F0F0',               
    subText: '#A0A0A0',            
    primary: '#3E5641',            
    border: '#3A3A3A',             
    danger: '#A24857',             
    success: '#3E5641',            
  },
};