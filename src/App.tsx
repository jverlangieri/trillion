import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import { SidebarProvider } from '@/components/ui/sidebar';
import { Header } from '@/components/layout/Header';
import { AppSidebar } from '@/components/layout/AppSidebar';
import { HomePage } from '@/pages/HomePage';
import { ColorsPage } from '@/pages/ColorsPage';
import { TypographyPage } from '@/pages/TypographyPage';
import { LayoutPage } from '@/pages/LayoutPage';
import { IconsPage } from '@/pages/IconsPage';
import { PopoverTooltipsPage } from '@/pages/PopoverTooltipsPage';
import { AlertsPage } from '@/pages/AlertsPage';
import { BadgesPage } from '@/pages/BadgesPage';
import { FormsPage } from '@/pages/FormsPage';
import { TablesPage } from '@/pages/TablesPage';
import { ButtonsPage } from '@/pages/ButtonsPage';
import { LoadingProgressPage } from '@/pages/LoadingProgressPage';
import { ToastsPage } from '@/pages/ToastsPage';
import { ListGroupPage } from '@/pages/ListGroupPage';
import { DropdownPage } from '@/pages/DropdownPage';
import { CarouselPage } from '@/pages/CarouselPage';
import { CollapsePage } from '@/pages/CollapsePage';
import { ModalsDialogsPage } from '@/pages/ModalsDialogsPage';
import { ChartsPage } from '@/pages/ChartsPage';
import { CardsPage } from '@/pages/CardsPage';
import { InputGroupsPage } from '@/pages/InputGroupsPage';
import { NavigationPage } from '@/pages/NavigationPage';
import { Toaster } from 'sonner';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <Router>
      <SidebarProvider>
        <div className={`min-h-screen bg-background transition-colors duration-300 ${darkMode ? 'dark' : ''}`}>
          <div className="flex h-screen">
            <AppSidebar />
            <div className="flex flex-col flex-1 min-w-0">
              <Header 
                darkMode={darkMode} 
                toggleDarkMode={toggleDarkMode}
              />
              
              <main className="flex-1 overflow-auto">
                <div className="w-full max-w-fit px-6 py-8 mx-auto">
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/colors" element={<ColorsPage />} />
                    <Route path="/typography" element={<TypographyPage />} />
                    <Route path="/layout" element={<LayoutPage />} />
                    <Route path="/icons" element={<IconsPage />} />
                    <Route path="/cards" element={<CardsPage />} />
                    <Route path="/input-groups" element={<InputGroupsPage />} />
                    <Route path="/navigation" element={<NavigationPage />} />
                    <Route path="/forms" element={<FormsPage />} />
                    <Route path="/tables" element={<TablesPage />} />
                    <Route path="/buttons" element={<ButtonsPage />} />
                    <Route path="/loading-progress" element={<LoadingProgressPage />} />
                    <Route path="/popovers-tooltips" element={<PopoverTooltipsPage />} />
                    <Route path="/alerts" element={<AlertsPage />} />
                    <Route path="/badges" element={<BadgesPage />} />
                    <Route path="/toasts" element={<ToastsPage />} />
                    <Route path="/list-group" element={<ListGroupPage />} />
                    <Route path="/dropdown" element={<DropdownPage />} />
                    <Route path="/carousel" element={<CarouselPage />} />
                    <Route path="/collapse" element={<CollapsePage />} />
                    <Route path="/modals-dialogs" element={<ModalsDialogsPage />} />
                    <Route path="/charts" element={<ChartsPage />} />
                  </Routes>
                </div>
              </main>
            </div>
          </div>
          <Toaster position="top-right" />
        </div>
      </SidebarProvider>
    </Router>
  );
}

export default App;