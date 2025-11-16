import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppLayout } from "./components/layout/AppLayout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import QueueManagement from "./pages/QueueManagement";
import Organizations from "./pages/Organizations";
import AddOrganization from "./pages/AddOrganization";
import CustomerManagement from "./pages/CustomerManagement";
import RevenueReports from "./pages/RevenueReports";
import BillingPayments from "./pages/BillingPayments";
import Branches from "./pages/Branches";
import StaffManagement from "./pages/StaffManagement";
import Analytics from "./pages/Analytics";
import SettingsLayout from "./pages/settings/SettingsLayout";
import GeneralSettings from "./pages/settings/GeneralSettings";
import ApplicationSettings from "./pages/settings/ApplicationSettings";
import DeveloperSettings from "./pages/settings/DeveloperSettings";
import NotificationSettings from "./pages/settings/NotificationSettings";
import QueueSettings from "./pages/settings/QueueSettings";
import BrandTheme from "./pages/settings/BrandTheme";
import TokenSettings from "./pages/settings/TokenSettings";
import FeedbackSettings from "./pages/settings/FeedbackSettings";
import UserManagement from "./pages/UserManagement";
import Subscriptions from "./pages/Subscriptions";
import CreateSubscriptionPlan from "./pages/CreateSubscriptionPlan";
import CounterManagement from "./pages/CounterManagement";
import Reports from "./pages/Reports";
import CustomerInsights from "./pages/CustomerInsights";
import Preferences from "./pages/Preferences";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import ManageDisplay from "./pages/ManageDisplay";
import ViewEmployeeDetails from "./pages/ViewEmployeeDetails";
import UpdateEmployeeDetails from "./pages/UpdateEmployeeDetails";
import AddEmployeeDetails from "./pages/AddEmployeeDetails";
import AssignCounter from "./pages/AssignCounter";
import ManageCounter from "./pages/ManageCounter";
import ViewDepartmentDetails from "./pages/ViewDepartmentDetails";
import TeamPerformance from "./pages/TeamPerformance";
import EmployeePerformanceDetails from "./pages/EmployeePerformanceDetails";
import OperationScreen from "./pages/OperationScreen";
import Feedback from "./pages/Feedback";
import PaymentSuccess from "./pages/PaymentSuccess";
import PaymentCancel from "./pages/PaymentCancel";
import AddBranch from "./pages/AddBranch";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<Login />} />
          <Route path="/app" element={<AppLayout />}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="operation-screen" element={<OperationScreen />} />
            <Route path="queues" element={<QueueManagement />} />
            <Route path="organizations" element={<Organizations />} />
            <Route path="organizations/add" element={<AddOrganization />} />
            <Route path="customers" element={<CustomerManagement />} />
            <Route path="revenue" element={<RevenueReports />} />
            <Route path="billing" element={<BillingPayments />} />
            <Route path="branches" element={<Branches />} />
            <Route path="branches/add" element={<AddBranch />} />
            <Route path="staff" element={<UserManagement />} />
            <Route path="staff/add" element={<AddEmployeeDetails />} />
            <Route path="staff/view" element={<ViewEmployeeDetails />} />
            <Route path="staff/edit" element={<UpdateEmployeeDetails />} />
            <Route path="roster" element={<StaffManagement />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="counters" element={<CounterManagement />} />
            <Route path="reports" element={<Reports />} />
            <Route path="settings" element={<SettingsLayout />}>
              <Route path="general" element={<GeneralSettings />} />
              <Route path="application" element={<ApplicationSettings />} />
              <Route path="developer" element={<DeveloperSettings />} />
              <Route path="notifications" element={<NotificationSettings />} />
              <Route path="queue" element={<QueueSettings />} />
              <Route path="brand" element={<BrandTheme />} />
              <Route path="tokens" element={<TokenSettings />} />
              <Route path="feedback" element={<FeedbackSettings />} />
            </Route>
            <Route path="subscriptions" element={<Subscriptions />} />
            <Route path="subscriptions/create-plan" element={<CreateSubscriptionPlan />} />
            <Route path="insights" element={<CustomerInsights />} />
            <Route path="customer-insights" element={<CustomerInsights />} />
            <Route path="preferences" element={<Preferences />} />
            <Route path="display" element={<ManageDisplay />} />
            <Route path="assign-counter" element={<AssignCounter />} />
            <Route path="manage-counter" element={<ManageCounter />} />
            <Route path="department/view" element={<ViewDepartmentDetails />} />
            <Route path="team-performance" element={<TeamPerformance />} />
            <Route path="employee/performance" element={<EmployeePerformanceDetails />} />
            <Route path="feedback" element={<Feedback />} />
          </Route>
          <Route path="/payment/success" element={<PaymentSuccess />} />
          <Route path="/payment/cancel" element={<PaymentCancel />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
