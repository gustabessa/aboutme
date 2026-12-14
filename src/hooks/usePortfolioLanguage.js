import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import portfolioContent from '../data/portfolioContent';

function getLanguage() {
  return new URLSearchParams(window.location.search).get('lang') === 'en' ? 'en' : 'pt';
}

export default function usePortfolioLanguage() {
  const [language, setLanguage] = useState(getLanguage);
  const previousLanguage = useRef(language);
  const mainRef = useRef(null);
  const footerRef = useRef(null);
  const content = portfolioContent[language];

  useEffect(() => {
    function syncLanguage() {
      setLanguage(getLanguage());
    }
    window.addEventListener('popstate', syncLanguage);
    return () => window.removeEventListener('popstate', syncLanguage);
  }, []);

  useEffect(() => {
    document.documentElement.lang = content.locale;
    document.title = content.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', content.description);
  }, [content]);

  useLayoutEffect(() => {
    if (previousLanguage.current === language) return;
    previousLanguage.current = language;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const animations = [mainRef.current, footerRef.current].map(element =>
      element.animate([{ opacity: 0.55 }, { opacity: 1 }], { duration: 220, easing: 'ease-out' })
    );
    return () => animations.forEach(animation => animation.cancel());
  }, [language]);

  function chooseLanguage(nextLanguage) {
    if (nextLanguage === language) return;

    const url = new URL(window.location.href);
    if (nextLanguage === 'en') {
      url.searchParams.set('lang', 'en');
    } else {
      url.searchParams.delete('lang');
    }
    window.history.pushState(null, '', url);
    setLanguage(nextLanguage);
  }

  return { content, language, chooseLanguage, mainRef, footerRef };
}
