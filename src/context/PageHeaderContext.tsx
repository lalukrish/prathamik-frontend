"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type Breadcrumb = { label: string; href?: string };

export type PageHeaderConfig = {
  title: string;
  description?: string;
  breadcrumbs?: Breadcrumb[];
  showBack?: boolean;
  backHref?: string; // optional — falls back to router.back()
  actions?: ReactNode;
} | null;

type PageHeaderContextValue = {
  header: PageHeaderConfig;
  setHeader: (h: PageHeaderConfig) => void;
};

const PageHeaderContext = createContext<PageHeaderContextValue | null>(null);

export function PageHeaderProvider({ children }: { children: ReactNode }) {
  const [header, setHeader] = useState<PageHeaderConfig>(null);
  return (
    <PageHeaderContext.Provider value={{ header, setHeader }}>
      {children}
    </PageHeaderContext.Provider>
  );
}

export function usePageHeaderContext() {
  const ctx = useContext(PageHeaderContext);
  if (!ctx) throw new Error("usePageHeaderContext must be used within PageHeaderProvider");
  return ctx;
}