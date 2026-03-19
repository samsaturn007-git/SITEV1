import { useEffect } from 'react';
import { LoaderCircle } from 'lucide-react';
import { resolveAppLoginUrl } from '../lib/app-url';

export default function AppLoginRedirect() {
  useEffect(() => {
    let isActive = true;

    async function redirectToAppLogin() {
      const loginUrl = await resolveAppLoginUrl();

      if (isActive) {
        window.location.replace(loginUrl);
      }
    }

    redirectToAppLogin();

    return () => {
      isActive = false;
    };
  }, []);

  return (
    <main className="min-h-screen flex items-center justify-center bg-background px-6">
      <div className="max-w-md text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent-primary/10 text-accent-primary mb-6">
          <LoaderCircle className="w-8 h-8 animate-spin" />
        </div>
        <h1 className="text-3xl font-bold text-primary mb-3">Opening Equator</h1>
        <p className="text-secondary leading-relaxed">
          Redirecting you to the application login page.
        </p>
      </div>
    </main>
  );
}
