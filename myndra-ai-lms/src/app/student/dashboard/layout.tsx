// app/student/dashboard/layout.tsx
import Dashboard from "../../../components/home/Dashboard";

export default function StudentDashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <Dashboard /> 
      <main>{children}</main>
    </div>
  );
}