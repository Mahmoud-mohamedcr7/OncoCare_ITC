import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import { ToastProvider } from "./context/ToastContext";
import ActivityPage from "./pages/ActivityPage";
import AppointmentsPage from "./pages/AppointmentsPage";
import AssistantPage from "./pages/AssistantPage";
import CareTeamPage from "./pages/CareTeamPage";
import EmergencyPage from "./pages/EmergencyPage";
import IndexModelPage from "./pages/IndexModelPage";
import MedicationsPage from "./pages/MedicationsPage";
import MessagesPage from "./pages/MessagesPage";
import NotificationsPage from "./pages/NotificationsPage";
import OverviewPage from "./pages/OverviewPage";
import RecordsPage from "./pages/RecordsPage";
import RemindersPage from "./pages/RemindersPage";
import SettingsPage from "./pages/SettingsPage";
import SymptomsPage from "./pages/SymptomsPage";
import TreatmentPage from "./pages/TreatmentPage";

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<OverviewPage />} />
            <Route path="/index.html" element={<OverviewPage />} />

            <Route path="/treatment" element={<TreatmentPage />} />
            <Route path="/treatment.html" element={<TreatmentPage />} />

            <Route path="/medications" element={<MedicationsPage />} />
            <Route path="/medications.html" element={<MedicationsPage />} />

            <Route path="/appointments" element={<AppointmentsPage />} />
            <Route path="/appointments.html" element={<AppointmentsPage />} />

            <Route path="/symptoms" element={<SymptomsPage />} />
            <Route path="/symptoms.html" element={<SymptomsPage />} />

            <Route path="/records" element={<RecordsPage />} />
            <Route path="/records.html" element={<RecordsPage />} />

            <Route path="/assistant" element={<AssistantPage />} />
            <Route path="/assistant.html" element={<AssistantPage />} />

            <Route path="/emergency" element={<EmergencyPage />} />
            <Route path="/emergency.html" element={<EmergencyPage />} />

            <Route path="/care-team" element={<CareTeamPage />} />
            <Route path="/care-team.html" element={<CareTeamPage />} />

            <Route path="/messages" element={<MessagesPage />} />
            <Route path="/messages.html" element={<MessagesPage />} />

            <Route path="/notifications" element={<NotificationsPage />} />
            <Route path="/notifications.html" element={<NotificationsPage />} />

            <Route path="/index-model" element={<IndexModelPage />} />
            <Route path="/index-model.html" element={<IndexModelPage />} />

            <Route path="/activity" element={<ActivityPage />} />
            <Route path="/activity.html" element={<ActivityPage />} />

            <Route path="/reminders" element={<RemindersPage />} />
            <Route path="/reminders.html" element={<RemindersPage />} />

            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/settings.html" element={<SettingsPage />} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </ToastProvider>
    </BrowserRouter>
  );
}
