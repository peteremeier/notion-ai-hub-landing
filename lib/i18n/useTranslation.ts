import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from './translations';

export function useTranslation() {
  const { language } = useLanguage();
  const lang = language || 'en';

  const t = (key: string): string =>
    translations[lang]?.[key] ?? translations['en']?.[key] ?? key;

  return { t, language: lang };
}
