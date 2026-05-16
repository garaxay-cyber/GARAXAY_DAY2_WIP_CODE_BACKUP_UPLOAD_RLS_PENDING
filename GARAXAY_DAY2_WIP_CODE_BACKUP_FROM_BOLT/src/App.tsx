import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/app/ProtectedRoute';
import AppLayout from './components/app/AppLayout';

// Public pages
import HomePage from './pages/public/HomePage';
import GalleryPage from './pages/public/GalleryPage';
import CataloguePage from './pages/public/CataloguePage';
import CustomOrderPage from './pages/public/CustomOrderPage';
import ContactPage from './pages/public/ContactPage';

// Auth
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

// Internal app pages
import DashboardPage from './pages/app/DashboardPage';
import LeadsPage from './pages/app/LeadsPage';
import CustomersPage from './pages/app/CustomersPage';
import OrdersPage from './pages/app/OrdersPage';
import WorkshopPage from './pages/app/WorkshopPage';
import TasksPage from './pages/app/TasksPage';
import InventoryPage from './pages/app/InventoryPage';
import LogisticsPage from './pages/app/LogisticsPage';
import FinancePage from './pages/app/FinancePage';
import ReportsPage from './pages/app/ReportsPage';
import SettingsPage from './pages/app/SettingsPage';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/catalogue" element={<CataloguePage />} />
          <Route path="/custom-order" element={<CustomOrderPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Internal app routes (protected) */}
          <Route
            path="/app"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <Navigate to="/app/dashboard" replace />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/app/dashboard"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <DashboardPage />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/app/leads"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <LeadsPage />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/app/customers"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <CustomersPage />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/app/orders"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <OrdersPage />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/app/workshop"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <WorkshopPage />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/app/tasks"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <TasksPage />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/app/inventory"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <InventoryPage />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/app/logistics"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <LogisticsPage />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/app/finance"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <FinancePage />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/app/reports"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <ReportsPage />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/app/settings"
            element={
              <ProtectedRoute>
                <AppLayout>
                  <SettingsPage />
                </AppLayout>
              </ProtectedRoute>
            }
          />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
