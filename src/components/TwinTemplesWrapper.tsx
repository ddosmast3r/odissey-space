'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import TwinTemplesServerContent from './TwinTemplesServerContent';

export default function TwinTemplesWrapper() {
  const { language } = useLanguage();
  
  return <TwinTemplesServerContent language={language} />;
}