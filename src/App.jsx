import { useState } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { Toaster } from 'sonner';
import { ThemeProvider } from './context/ThemeContext';
import { CursorProvider } from './context/CursorContext';
import { CustomCursor } from './animations/CustomCursor';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { Loader } from './components/ui/Loader';
import { AppRouter } from './routes';

function App() {
  const [loading, setLoading] = useState(true);

  useSmoothScroll();

  return (
    <HelmetProvider>
      <ThemeProvider>
        <CursorProvider>
          {loading && <Loader onComplete={() => setLoading(false)} />}
          <CustomCursor />
          <AppRouter />
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: '#0F172A',
                color: '#fff',
                border: '1px solid rgba(255,255,255,0.05)',
              },
            }}
          />
        </CursorProvider>
      </ThemeProvider>
    </HelmetProvider>
  );
}

export default App;
