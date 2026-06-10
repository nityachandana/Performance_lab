import { Navigate, Route, Routes } from 'react-router-dom'
import { MainLayout } from '../layouts/MainLayout'
import { AuthLayout } from '../components/auth/AuthLayout'
import { AboutPage } from '../pages/AboutPage'
import { ForgotPasswordPage } from '../pages/auth/ForgotPasswordPage'
import { LoginPage } from '../pages/auth/LoginPage'
import { OtpVerificationPage } from '../pages/auth/OtpVerificationPage'
import { RegisterPage } from '../pages/auth/RegisterPage'
import { HomePage } from '../pages/HomePage'
import { UserDashboardLayout } from '../pages/dashboard/UserDashboardLayout'
import { DashboardHomePage } from '../pages/dashboard/DashboardHomePage'
import { ProfileSetupPage } from '../pages/dashboard/ProfileSetupPage'
import { ProfilePage } from '../pages/dashboard/profile/ProfilePage'
import { WorkoutPage } from '../pages/dashboard/workout/WorkoutPage'
import { DietPage } from '../pages/dashboard/diet/DietPage'
import { ProgressPage } from '../pages/dashboard/progress/ProgressPage'
import { AdminDashboardLayout } from '../pages/admin/AdminDashboardLayout'
import { AdminHomePage } from '../pages/admin/AdminHomePage'
import { UsersPage } from '../pages/admin/UsersPage'
import { AssignWorkoutPage } from '../pages/admin/AssignWorkoutPage'
import { AssignDietPage } from '../pages/admin/AssignDietPage'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
      </Route>

      <Route path="/" element={<AuthLayout />}>
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
        <Route path="forgot-password" element={<ForgotPasswordPage />} />
        <Route path="verify-otp" element={<OtpVerificationPage />} />
        <Route path="profile-setup" element={<ProfileSetupPage />} />
      </Route>

      {/* User Dashboard Routes */}
      <Route path="/dashboard" element={<UserDashboardLayout />}>
        <Route index element={<DashboardHomePage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="workout" element={<WorkoutPage />} />
        <Route path="diet" element={<DietPage />} />
        <Route path="progress" element={<ProgressPage />} />
      </Route>

      {/* Admin Dashboard Routes */}
      <Route path="/admin" element={<AdminDashboardLayout />}>
        <Route index element={<AdminHomePage />} />
        <Route path="users" element={<UsersPage />} />
        <Route path="assign-workout" element={<AssignWorkoutPage />} />
        <Route path="assign-diet" element={<AssignDietPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}

