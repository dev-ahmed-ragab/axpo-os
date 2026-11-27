import type { Metadata } from "next";

import { HotelHeader } from "./_components/hotel-header";
import { HotelHousekeeping } from "./_components/hotel-housekeeping";
import { HotelKpis } from "./_components/hotel-kpis";
import { HotelReservationsTable } from "./_components/hotel-reservations-table/hotel-reservations-table";
import { HotelRoomGrid } from "./_components/hotel-room-grid";

export const metadata: Metadata = {
  title: "Hotel & Hospitality Operations with shadcn/ui",
  description:
    "Explore an enterprise hotel cockpit featuring interactive room & floor inventory, housekeeping turnover queues, occupancy KPIs, and guest reservations ledger.",
  alternates: {
    canonical: "/dashboard/hotel",
  },
};

export default function HotelDashboardPage() {
  return (
    <div className="@container/main flex flex-col gap-4 md:gap-6">
      <HotelHeader />
      <HotelKpis />

      {/* Main Operations Grid: Room & Floor Grid & Housekeeping Queue */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12 md:gap-6">
        <div className="xl:col-span-8">
          <HotelRoomGrid />
        </div>
        <div className="xl:col-span-4">
          <HotelHousekeeping />
        </div>
      </div>

      {/* Full-width Guest Stays & Reservations Ledger */}
      <HotelReservationsTable />
    </div>
  );
}
