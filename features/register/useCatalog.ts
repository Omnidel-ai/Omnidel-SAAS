"use client";

import { useCallback, useEffect, useState } from "react";
import type { Catalog } from "@/types/catalog";
import { registerService } from "./service";

/** The plans on sale. Both are null while they load; `reload` tries again after an error. */
export function useCatalog() {
  const [catalog, setCatalog] = useState<Catalog | null>(null);
  const [error, setError] = useState<string | null>(null);
  const reload = useCallback(() => {
    setError(null);
    registerService.catalog().then(setCatalog, (e: Error) => setError(e.message));
  }, []);
  useEffect(reload, [reload]);
  return { catalog, error, reload };
}
