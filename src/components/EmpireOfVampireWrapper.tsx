'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import EmpireOfVampireServerContent from './EmpireOfVampireServerContent';

export default function EmpireOfVampireWrapper() {
  const { language } = useLanguage();
  
  return <EmpireOfVampireServerContent language={language} />;
}