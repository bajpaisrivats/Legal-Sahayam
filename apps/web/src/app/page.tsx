'use client';

import { useTranslation } from 'react-i18next';

const features = [
  { title: 'Legal Chat', description: 'Describe your situation and get AI-powered legal guidance grounded in Indian law.', icon: '💬' },
  { title: 'Analyze Documents', description: 'Upload contracts, notices, or agreements for clause-by-clause plain-language analysis.', icon: '📄' },
  { title: 'Generate Documents', description: 'Create complaint letters, RTI applications, legal notices, and more.', icon: '✍️' },
  { title: 'Search Law', description: 'Look up Acts, Sections, and IPC/BNS provisions with plain explanations.', icon: '🔍' },
];

export default function HomePage() {
  const { t } = useTranslation();

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          {t('welcome', 'Welcome to Legal Sahayam')}
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Your AI-powered assistant for understanding Indian law. Get clear, grounded legal
          information and generate the documents you need — all in one place.
        </p>
        <div className="mt-8 flex gap-4 justify-center">
          <a
            href="/signup"
            className="bg-primary-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-700"
          >
            {t('get_started', 'Get Started')}
          </a>
          <a
            href="/login"
            className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-50"
          >
            {t('sign_in', 'Sign In')}
          </a>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {features.map((feature) => (
          <div key={feature.title} className="bg-white border rounded-lg p-6 hover:shadow-md transition-shadow">
            <div className="text-3xl mb-3">{feature.icon}</div>
            <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
            <p className="text-sm text-gray-600">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
