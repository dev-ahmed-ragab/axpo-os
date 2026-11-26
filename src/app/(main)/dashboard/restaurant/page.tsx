import type { Metadata } from "next";

import { RestaurantFloorPlan } from "./_components/restaurant-floor-plan";
import { RestaurantHeader } from "./_components/restaurant-header";
import { RestaurantKds } from "./_components/restaurant-kds";
import { RestaurantKpis } from "./_components/restaurant-kpis";
import { RestaurantReservationsTable } from "./_components/restaurant-reservations-table/restaurant-reservations-table";

export const metadata: Metadata = {
  title: "Restaurant & Dining Operations with shadcn/ui",
  description:
    "Explore an enterprise restaurant cockpit featuring interactive table floor plans, kitchen display system (KDS), table turn velocity, and reservations ledger.",
  alternates: {
    canonical: "/dashboard/restaurant",
  },
};

export default function RestaurantDashboardPage() {
  return (
    <div className="@container/main flex flex-col gap-4 md:gap-6">
      <RestaurantHeader />
      <RestaurantKpis />

      {/* Main Operations Grid: Floor Plan & Kitchen Display System */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12 md:gap-6">
        <div className="xl:col-span-7">
          <RestaurantFloorPlan />
        </div>
        <div className="xl:col-span-5">
          <RestaurantKds />
        </div>
      </div>

      {/* Full-width Dining Ledger & Reservations Table */}
      <RestaurantReservationsTable />
    </div>
  );
}
