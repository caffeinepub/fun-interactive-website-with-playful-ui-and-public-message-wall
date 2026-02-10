import { useState } from 'react';
import HomePage from './pages/HomePage';
import MessageWallPage from './pages/MessageWallPage';
import AboutPage from './pages/AboutPage';
import SiteLayout from './components/layout/SiteLayout';

type Page = 'home' | 'wall' | 'about';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'wall':
        return <MessageWallPage />;
      case 'about':
        return <AboutPage />;
      default:
        return <HomePage />;
    }
  };

  return <SiteLayout currentPage={currentPage} onNavigate={setCurrentPage}>{renderPage()}</SiteLayout>;
}

export default App;
