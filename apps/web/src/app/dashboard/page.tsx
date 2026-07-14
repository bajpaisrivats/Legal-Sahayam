'use client';

import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function DashboardPage() {
  const { t } = useTranslation();
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    if (!token) {
      window.location.href = '/login';
      return;
    }
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      setUser({ name: payload.name || 'User', email: payload.sub });
    } catch {
      window.location.href = '/login';
    }
  }, []);

  if (!user) return null;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-2">
        {t('welcome_back', 'Welcome back')}, {user.name}
      </h1>
      <p className="text-gray-600 mb-8">{t('dashboard_desc', 'What would you like to do today?')}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <a
          href="/chat"
          className="bg-white border rounded-lg p-6 hover:shadow-md transition-shadow"
        >
          <div className="text-2xl mb-2">💬</div>
          <h3 className="font-semibold">{t('legal_chat', 'Legal Chat')}</h3>
          <p className="text-sm text-gray-600 mt-1">{t('chat_desc', 'Get AI-powered legal guidance')}</p>
        </a>
        <a
          href="/documents/analyze"
          className="bg-white border rounded-lg p-6 hover:shadow-md transition-shadow"
        >
          <div className="text-2xl mb-2">📄</div>
          <h3 className="font-semibold">{t('analyze_doc', 'Analyze Document')}</h3>
          <p className="text-sm text-gray-600 mt-1">{t('analyze_desc', 'Upload and analyze legal documents')}</p>
        </a>
        <a
          href="/documents/generate"
          className="bg-white border rounded-lg p-6 hover:shadow-md transition-shadow"
        >
          <div className="text-2xl mb-2">✍️</div>
          <h3 className="font-semibold">{t('generate_doc', 'Generate Document')}</h3>
          <p className="text-sm text-gray-600 mt-1">{t('generate_desc', 'Create complaint letters, notices, and more')}</p>
        </a>
        <a
          href="/search"
          className="bg-white border rounded-lg p-6 hover:shadow-md transition-shadow"
        >
          <div className="text-2xl mb-2">🔍</div>
          <h3 className="font-semibold">{t('search_law', 'Search Law')}</h3>
          <p className="text-sm text-gray-600 mt-1">{t('search_desc', 'Look up Acts, Sections, and provisions')}</p>
        </a>
      </div>
    </div>
  );
}
