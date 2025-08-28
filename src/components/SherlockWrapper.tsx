'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import SherlockServerContent from './SherlockServerContent';

export default function SherlockWrapper() {
  const { language } = useLanguage();
  
  return <SherlockServerContent language={language} />;
}