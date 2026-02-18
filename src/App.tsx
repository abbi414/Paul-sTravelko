import { AppProvider, useAppStore } from './store/store';
import { MainLayout } from './ui/layout/MainLayout';
import { SearchPage } from './ui/pages/SearchPage';
import { ResultsPage } from './ui/pages/ResultsPage';
import { DetailsPage } from './ui/pages/DetailsPage';
import { BookingPage } from './ui/pages/BookingPage';
import { ConfirmationPage } from './ui/pages/ConfirmationPage';

function AppContent() {
  const { state } = useAppStore();

  const renderStep = () => {
    switch (state.currentStep) {
      case 1: return <SearchPage />;
      case 2: return <ResultsPage />;
      case 3: return <DetailsPage />;
      case 4: return <BookingPage />;
      case 5: return <ConfirmationPage />;
      default: return <SearchPage />;
    }
  };

  return (
    <MainLayout>
      {renderStep()}
    </MainLayout>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
