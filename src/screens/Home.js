import PortfolioHeader from '../components/portfolio/PortfolioHeader';
import PortfolioHero from '../components/portfolio/PortfolioHero';
import WorkSection from '../components/portfolio/WorkSection';
import CareerSection from '../components/portfolio/CareerSection';
import ProjectsSection from '../components/portfolio/ProjectsSection';
import PortfolioFooter from '../components/portfolio/PortfolioFooter';
import usePortfolioLanguage from '../hooks/usePortfolioLanguage';

export default function Home() {
  const { content, language, chooseLanguage, mainRef, footerRef } = usePortfolioLanguage();

  return (
    <>
      <PortfolioHeader nav={content.nav} language={language} chooseLanguage={chooseLanguage} />
      <main id="inicio" className="shell" ref={mainRef}>
        <PortfolioHero hero={content.hero} />
        <WorkSection work={content.work} />
        <CareerSection career={content.career} locale={content.locale} />
        <ProjectsSection projects={content.projects} />
      </main>
      <PortfolioFooter footer={content.footer} footerRef={footerRef} />
    </>
  );
}
