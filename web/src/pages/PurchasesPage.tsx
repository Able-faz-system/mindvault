import React from "react";
import { PurchasesDashboard } from "../components/PurchasesDashboard.js";

export interface PurchasesPageProps {
  initialWallet: string;
}

export default function PurchasesPage({ initialWallet }: PurchasesPageProps) {
  return <PurchasesDashboard initialWallet={initialWallet} />;
}
