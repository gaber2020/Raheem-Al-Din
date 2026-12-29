import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { PracticeAreasPage } from './pages/PracticeAreasPage';
import { PracticeAreaDetailPage } from './pages/PracticeAreaDetailPage';
import { TeamPage } from './pages/TeamPage';
import { ConsultationsPage } from './pages/ConsultationsPage';
import { BookPage } from './pages/BookPage';
import { InsightsPage } from './pages/InsightsPage';
import { InsightDetailPage } from './pages/InsightDetailPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/practice-areas" element={<PracticeAreasPage />} />
          <Route path="/practice-areas/:slug" element={<PracticeAreaDetailPage />} />

          {/* Arabic & alias routes for Team */}
          <Route path="/فريق" element={<TeamPage />} />
          <Route path="/team" element={<Navigate to="/فريق" replace />} />

          {/* Arabic & alias routes for Consultations */}
          <Route path="/مشاورات" element={<ConsultationsPage />} />
          <Route path="/consultations" element={<Navigate to="/مشاورات" replace />} />

          <Route path="/book" element={<BookPage />} />
          <Route path="/insights" element={<InsightsPage />} />
          <Route path="/insights/:slug" element={<InsightDetailPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Legal pages */}
          <Route path="/privacy" element={<LegalPage pageKey="privacy" />} />
          <Route path="/terms" element={<LegalPage pageKey="terms" />} />
          <Route path="/إخلاء المسؤولية" element={<LegalPage pageKey="disclaimer" />} />
          <Route path="/إخلاء-المسؤولية" element={<Navigate to="/إخلاء المسؤولية" replace />} />
          <Route path="/disclaimer" element={<Navigate to="/إخلاء المسؤولية" replace />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
