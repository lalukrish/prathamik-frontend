"use client";

import { useEffect } from "react";
import { usePageHeaderContext, type PageHeaderConfig } from "@/context/PageHeaderContext";

export function usePageHeader(config: Exclude<PageHeaderConfig, null>) {
  const { setHeader } = usePageHeaderContext();

  useEffect(() => {
    setHeader(config);
    return () => setHeader(null); // clears when page unmounts
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config.title, config.description, JSON.stringify(config.breadcrumbs), config.showBack, config.backHref]);
}