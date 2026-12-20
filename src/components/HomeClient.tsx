"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import ChargeZoneHome from "@/components/ChargeZoneHome";

const FranchiseModal = dynamic(() => import("@/components/FranchiseModal"), {
  ssr: false,
});

export default function HomeClient() {
  const [franchiseModalOpen, setFranchiseModalOpen] = useState(false);
  const [selectedCity] = useState("Kochi");

  return (
    <main className="min-h-screen bg-white text-neutral-700 selection:bg-[#00b4d8] selection:text-white">
      <ChargeZoneHome onOpenFranchiseModal={() => setFranchiseModalOpen(true)} />
      {franchiseModalOpen && (
        <FranchiseModal
          isOpen={franchiseModalOpen}
          onClose={() => setFranchiseModalOpen(false)}
          selectedCity={selectedCity}
        />
      )}
    </main>
  );
}
