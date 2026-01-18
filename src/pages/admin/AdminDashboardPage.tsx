import KPISection from "../../components/admin/KPISection";
import LatestOrdersTable from "../../components/admin/LatestOrdersTable";
import QuickStats from "../../components/admin/QuickStats";
export default function AdminDashboardPage() {
  return (
    <>
      <h1 className="text-3xl font-bold mb-6 text-gray-800 dark:text-gray-100">
        Dashboard Overview
      </h1>

      <KPISection />

      <LatestOrdersTable />

      <QuickStats />
    </>
  );
}