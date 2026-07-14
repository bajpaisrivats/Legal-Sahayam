import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      welcome: 'Welcome to Legal Sahayam',
      get_started: 'Get Started',
      sign_in: 'Sign In',
      sign_up: 'Sign Up',
      password: 'Password',
      signing_in: 'Signing in...',
      no_account: "Don't have an account?",
      create_account: 'Create Account',
      full_name: 'Full Name',
      phone_optional: 'Phone (optional)',
      creating: 'Creating account...',
      has_account: 'Already have an account?',
      welcome_back: 'Welcome back',
      dashboard_desc: 'What would you like to do today?',
      legal_chat: 'Legal Chat',
      chat_desc: 'Get AI-powered legal guidance',
      analyze_doc: 'Analyze Document',
      analyze_desc: 'Upload and analyze legal documents',
      generate_doc: 'Generate Document',
      generate_desc: 'Create complaint letters, notices, and more',
      search_law: 'Search Law',
      search_desc: 'Look up Acts, Sections, and provisions',
      language: 'Language',
    },
  },
  hi: {
    translation: {
      welcome: 'लीगल सहायम में आपका स्वागत है',
      get_started: 'शुरू करें',
      sign_in: 'साइन इन',
      sign_up: 'साइन अप',
      password: 'पासवर्ड',
      signing_in: 'साइन इन हो रहा है...',
      no_account: 'खाता नहीं है?',
      create_account: 'खाता बनाएं',
      full_name: 'पूरा नाम',
      phone_optional: 'फ़ोन (वैकल्पिक)',
      creating: 'खाता बनाया जा रहा है...',
      has_account: 'पहले से खाता है?',
      welcome_back: 'आपका स्वागत है',
      dashboard_desc: 'आज आप क्या करना चाहेंगे?',
      legal_chat: 'कानूनी चैट',
      chat_desc: 'AI-संचालित कानूनी मार्गदर्शन प्राप्त करें',
      analyze_doc: 'दस्तावेज़ का विश्लेषण करें',
      analyze_desc: 'कानूनी दस्तावेज़ अपलोड और विश्लेषण करें',
      generate_doc: 'दस्तावेज़ बनाएं',
      generate_desc: 'शिकायत पत्र, नोटिस और अधिक बनाएं',
      search_law: 'कानून खोजें',
      search_desc: 'अधिनियम, धाराएं और प्रावधान खोजें',
      language: 'भाषा',
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
});

export default i18n;
