"use client";

import React, { createContext, useContext, useState } from "react";
import type { ProductItem, WeaveType } from "@/data/catalog";

export interface ProjectInquiryPreset {
  scale?: "Residential Patio / Home" | "Resort / Hotel / Commercial Fit-Out" | "Custom Design Fabrication";
  weave?: WeaveType | "Undecided / Recommend";
  productName?: string;
  fiberTone?: string;
}

interface AtelierContextValue {
  inspectedProduct: ProductItem | null;
  openSpecDrawer: (product: ProductItem) => void;
  closeSpecDrawer: () => void;
  projectDrawerOpen: boolean;
  projectPreset: ProjectInquiryPreset | null;
  openProjectDrawer: (preset?: ProjectInquiryPreset) => void;
  closeProjectDrawer: () => void;
  commissionProduct: (
    product: ProductItem,
    weave: WeaveType,
    fiberTone: string
  ) => void;
}

const AtelierContext = createContext<AtelierContextValue | undefined>(undefined);

export function AtelierProvider({ children }: { children: React.ReactNode }) {
  const [inspectedProduct, setInspectedProduct] = useState<ProductItem | null>(
    null
  );
  const [projectDrawerOpen, setProjectDrawerOpen] = useState(false);
  const [projectPreset, setProjectPreset] =
    useState<ProjectInquiryPreset | null>(null);

  const openSpecDrawer = (product: ProductItem) => {
    setProjectDrawerOpen(false);
    setInspectedProduct(product);
  };

  const closeSpecDrawer = () => {
    setInspectedProduct(null);
  };

  const openProjectDrawer = (preset?: ProjectInquiryPreset) => {
    setInspectedProduct(null);
    setProjectPreset(preset ?? null);
    setProjectDrawerOpen(true);
  };

  const closeProjectDrawer = () => {
    setProjectDrawerOpen(false);
  };

  const commissionProduct = (
    product: ProductItem,
    weave: WeaveType,
    fiberTone: string
  ) => {
    setInspectedProduct(null);
    setProjectPreset({
      scale: product.categories.includes("Hospitality & Resort")
        ? "Resort / Hotel / Commercial Fit-Out"
        : "Residential Patio / Home",
      weave,
      productName: product.name,
      fiberTone,
    });
    setProjectDrawerOpen(true);
  };

  return (
    <AtelierContext.Provider
      value={{
        inspectedProduct,
        openSpecDrawer,
        closeSpecDrawer,
        projectDrawerOpen,
        projectPreset,
        openProjectDrawer,
        closeProjectDrawer,
        commissionProduct,
      }}
    >
      {children}
    </AtelierContext.Provider>
  );
}

export function useAtelier() {
  const ctx = useContext(AtelierContext);
  if (!ctx) {
    throw new Error("useAtelier must be used inside AtelierProvider");
  }
  return ctx;
}

