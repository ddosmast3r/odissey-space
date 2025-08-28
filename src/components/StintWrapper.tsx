'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import StintServerContent from './StintServerContent';

export default function StintWrapper() {
  const { language } = useLanguage();
  
  return <StintServerContent language={language} />;
}