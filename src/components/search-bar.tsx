"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Locale } from "@/lib/content";
import { availableRegions, formatMoney, listingPath, regionLabels } from "@/lib/content";
import { SearchIcon } from "./icons";

const BUDGETS = [500000, 1500000, 3000000];

export function SearchBar({ locale }: { locale: Locale }) {
  const router = useRouter();
  const [region, setRegion] = useState("");
  const [max, setMax] = useState("");
  const es = locale === "es";

  const labels = es
    ? { region: "Zona", budget: "Presupuesto máximo", all: "Todas", any: "Sin límite", search: "Ver propiedades" }
    : { region: "Area", budget: "Maximum budget", all: "All", any: "No limit", search: "View properties" };

  function submit(event: React.FormEvent) {
    event.preventDefault();
    // Mismos nombres de parámetro que el listado, para que el enlace resultante
    // sea el mismo que produce el buscador de la página de propiedades.
    const params = new URLSearchParams();
    if (region) params.set("region", region);
    if (max) params.set("max", max);
    const query = params.toString();
    router.push(query ? `${listingPath(locale)}?${query}` : listingPath(locale));
  }

  return (
    <form className="search-bar" onSubmit={submit} aria-label={es ? "Buscar propiedades" : "Search properties"}>
      <label>
        <span>{labels.region}</span>
        <select value={region} onChange={(event) => setRegion(event.target.value)}>
          <option value="">{labels.all}</option>
          {availableRegions.map((key) => (
            <option key={key} value={key}>{regionLabels[key][locale]}</option>
          ))}
        </select>
      </label>
      <label>
        <span>{labels.budget}</span>
        <select value={max} onChange={(event) => setMax(event.target.value)}>
          <option value="">{labels.any}</option>
          {BUDGETS.map((budget) => (
            <option key={budget} value={budget}>
              {es ? "Hasta " : "Up to "}{formatMoney(budget, "USD")}
            </option>
          ))}
        </select>
      </label>
      <button className="search-submit" type="submit"><SearchIcon /><span>{labels.search}</span></button>
    </form>
  );
}
