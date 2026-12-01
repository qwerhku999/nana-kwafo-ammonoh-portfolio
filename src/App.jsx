
import { lazy, Suspense, useCallback, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Core shell components
import Preloader from './components/Preloader';
import Layout from './components/Layout';
import Hero from './components/Hero';

const About = lazy(() => import('./components/About'));
const Work = lazy(() => import('./components/Work'));
const Skills = lazy(() => import('./components/Skills'));
const Contact = lazy(() => import('./components/Contact'));

export default function App() {
  const [isPreloaderDone, setIsPreloaderDone] = useState(
    () => typeof window !== 'undefined' && sessionStorage.getItem('preloaderDone') === 'true'
  );

  const handlePreloaderLoaded = useCallback(() => {
    setIsPreloaderDone(true);
  }, []);

  return (
    <BrowserRouter>
      <Preloader onLoaded={handlePreloaderLoaded} />

      <Suspense
        fallback={
          <div role="status" aria-live="polite">
            Loading section...
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<Layout isPreloaderDone={isPreloaderDone} />}>
            <Route index element={<Hero />} />
            <Route path="about" element={<About />} />
            <Route path="work" element={<Work />} />
            <Route path="skills" element={<Skills />} />
            <Route path="timeline" element={<Navigate to="/about" replace />} />
            <Route path="contact" element={<Contact />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
