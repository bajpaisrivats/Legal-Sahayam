'use client';

import { useTranslation } from 'react-i18next';
import { SUPPORTED_LANGUAGES } from '@legal-sahayam/shared';

export function LanguageToggle() {
  const { i18n } = useTranslation();

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    i18n.changeLanguage(e.target.value);
  };

  return (
    <select
      value={i18n.language}
      onChange={handleChange}
      className="text-sm border border-gray-300 rounded px-2 py-1 bg-white"
      aria-label="Language"
    >
      {SUPPORTED_LANGUAGES.map((lang) => (
        <option key={lang.code} value={lang.code}>
          {lang.name}
        </option>
      ))}
    </select>
  );
}
