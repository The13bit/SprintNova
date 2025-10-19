'use client';

import { ProtectedRoute } from '@/components/ProtectedRoute';
import MedalTallyAndStandingsDashboard from '../../components/analytics/MedalTallyAndStandingsDashboard';
import Chatbot from '@/components/Chatbot';

export default function AnalyticsPage() {
  return (
    <ProtectedRoute>
    <main className="min-h-screen">
      <MedalTallyAndStandingsDashboard />
    </main>
    <Chatbot/>
    </ProtectedRoute>
  );
}
