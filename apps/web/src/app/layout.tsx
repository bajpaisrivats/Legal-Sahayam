import './globals.css';
import { LanguageToggle } from '@/components/LanguageToggle';
import { Providers } from './providers';

export const metadata = {
  title: 'Legal Sahayam — AI-Powered Legal Assistant',
  description: 'Understand Indian law. Get guidance. Generate documents.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Providers>
          <header className="border-b bg-white">
            <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
              <a href="/" className="text-xl font-bold text-primary-700">
                Legal Sahayam
              </a>
              <nav className="flex items-center gap-4">
                <LanguageToggle />
                <a href="/login" className="text-sm text-gray-600 hover:text-gray-900">
                  Sign In
                </a>
                <a
                  href="/signup"
                  className="text-sm bg-primary-600 text-white px-4 py-1.5 rounded-md hover:bg-primary-700"
                >
                  Sign Up
                </a>
              </nav>
            </div>
          </header>
          <main className="flex-1">{children}</main>
          <footer className="border-t bg-white py-4 text-center text-xs text-gray-500">
            This is general legal information, not a substitute for professional legal advice.
          </footer>
        </Providers>
      </body>
    </html>
  );
}
