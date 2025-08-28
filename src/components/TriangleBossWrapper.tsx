'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import TriangleBossServerContent from './TriangleBossServerContent';

export default function TriangleBossWrapper() {
  const { language } = useLanguage();
  
  return <TriangleBossServerContent language={language} />;
}