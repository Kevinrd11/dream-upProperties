"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import type { Locale, Property, Region } from "@/lib/content";
import {
  availableRegions, availableTypes, formatMoney, intentLabels, priceInUsd,
  regionLabels, typeLabels,
} from "@/lib/content";
import { CloseIcon, SearchIcon } from "./icons";
import { PropertyCard } from "./property-card";

const PRICE_STEPS = [500000, 750000, 1000000, 1500000, 2000000, 3000000];
type FilterKey = "q" | "region" | "type" | "beds" | "min" | "max" | "intent" | "sort" | "sold";

export function PropertyExplorer({ locale, items }: { locale: Locale; items: Property[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const es = locale === "es";
  const get = useCallback((key: FilterKey) => searchParams.get(key) || "", [searchParams]);

  const setParams = useCallback((changes: Partial<Record<FilterKey, string>>) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(changes).forEach(([key, value]) => value ? params.set(key, value) : params.delete(key));
    const queryString = params.toString();
    router.replace(queryString ? `${pathname}?${queryString}` : pathname, { scroll: false });
  }, [pathname, router, searchParams]);

  const urlQuery = get("q");
  const [query, setQuery] = useState(urlQuery);
  const [syncedQuery, setSyncedQuery] = useState(urlQuery);
  if (urlQuery !== syncedQuery) {
    setSyncedQuery(urlQuery);
    setQuery(urlQuery);
  }

  useEffect(() => {
    if (query === get("q")) return;
    const timer = setTimeout(() => setParams({ q: query }), 350);
    return () => clearTimeout(timer);
  }, [query, get, setParams]);

  const region = get("region");
  const type = get("type");
  const beds = get("beds");
  const min = get("min");
  const max = get("max");
  const intent = get("intent");
  const sort = get("sort") || "featured";
  const showSold = get("sold") === "1";

  const filtered = useMemo(() => {
    const needle = get("q").trim().toLowerCase();
    const result = items.filter((item) => {
      if (!showSold && item.status === "sold") return false;
      if (region && item.region !== region) return false;
      if (type && item.type !== type) return false;
      if (intent && item.intent !== intent) return false;
      if (beds && item.bedrooms < Number(beds)) return false;
      const usd = priceInUsd(item);
      if (min && usd < Number(min)) return false;
      if (max && usd > Number(max)) return false;
      if (needle) {
        const text = [item.title[locale], item.location[locale], item.short[locale], item.description[locale]]
          .join(" ").toLowerCase();
        if (!text.includes(needle)) return false;
      }
      return true;
    });
    return [...result].sort((a, b) =>
      sort === "low" ? priceInUsd(a) - priceInUsd(b)
        : sort === "high" ? priceInUsd(b) - priceInUsd(a)
          : Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }, [beds, get, intent, items, locale, max, min, region, showSold, sort, type]);

  const tx = es ? {
    search: "Buscar por nombre o ubicación", searchHint: "Ej. Hacienda Pinilla",
    region: "Zona", all: "Todas las zonas", sort: "Ordenar", featured: "Relevancia",
    low: "Menor precio", high: "Mayor precio", intent: "Objetivo", type: "Tipo",
    beds: "Dormitorios", any: "Cualquiera", budget: "Presupuesto máximo", noLimit: "Sin límite",
    sold: "Mostrar propiedad vendida", result: "propiedad", results: "propiedades",
    empty: "No hay propiedades con estos criterios.",
    emptyHint: "Quite un filtro o amplíe el presupuesto para ver más opciones.",
    clear: "Limpiar filtros", active: "Filtros activos", remove: "Quitar filtro",
  } : {
    search: "Search by name or location", searchHint: "e.g. Hacienda Pinilla",
    region: "Area", all: "All areas", sort: "Sort", featured: "Relevance",
    low: "Lowest price", high: "Highest price", intent: "Goal", type: "Type",
    beds: "Bedrooms", any: "Any", budget: "Maximum budget", noLimit: "No limit",
    sold: "Show sold property", result: "property", results: "properties",
    empty: "No properties match these criteria.",
    emptyHint: "Remove a filter or increase the budget to see more options.",
    clear: "Clear filters", active: "Active filters", remove: "Remove filter",
  };

  const chips: { key: FilterKey; label: string }[] = [
    get("q") && { key: "q" as const, label: `"${get("q")}"` },
    region && { key: "region" as const, label: regionLabels[region as Region]?.[locale] ?? region },
    type && { key: "type" as const, label: typeLabels[type as Property["type"]]?.[locale] ?? type },
    intent && { key: "intent" as const, label: intentLabels[intent as Property["intent"]]?.[locale] ?? intent },
    beds && { key: "beds" as const, label: `${beds}+ ${tx.beds.toLowerCase()}` },
    min && { key: "min" as const, label: `${formatMoney(Number(min), "USD")}+` },
    max && { key: "max" as const, label: `${es ? "Hasta" : "Up to"} ${formatMoney(Number(max), "USD")}` },
    showSold && { key: "sold" as const, label: tx.sold },
  ].filter(Boolean) as { key: FilterKey; label: string }[];

  const clearAll = () => {
    setQuery("");
    router.replace(pathname, { scroll: false });
  };

  return (
    <>
      <section className="filters" aria-label={es ? "Filtrar propiedades" : "Filter properties"}>
        <div className="filters__primary">
          <label className="filters__search">
            <span>{tx.search}</span>
            <span className="filters__search-field">
              <SearchIcon />
              <input type="search" value={query} placeholder={tx.searchHint} onChange={(event) => setQuery(event.target.value)} />
            </span>
          </label>
          <label>
            <span>{tx.region}</span>
            <select value={region} onChange={(event) => setParams({ region: event.target.value })}>
              <option value="">{tx.all}</option>
              {availableRegions.map((key) => <option key={key} value={key}>{regionLabels[key][locale]}</option>)}
            </select>
          </label>
          <label>
            <span>{tx.sort}</span>
            <select value={sort} onChange={(event) => setParams({ sort: event.target.value === "featured" ? "" : event.target.value })}>
              <option value="featured">{tx.featured}</option>
              <option value="low">{tx.low}</option>
              <option value="high">{tx.high}</option>
            </select>
          </label>
        </div>

        <div className="filters__choices">
          <fieldset>
            <legend>{tx.intent}</legend>
            <div className="choice-chips">
              {(Object.keys(intentLabels) as Property["intent"][]).map((key) => (
                <button
                  type="button"
                  key={key}
                  className={intent === key ? "is-active" : ""}
                  aria-pressed={intent === key}
                  onClick={() => setParams({ intent: intent === key ? "" : key })}
                >
                  {intentLabels[key][locale]}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>{tx.type}</legend>
            <div className="choice-chips">
              {availableTypes.map((key) => (
                <button
                  type="button"
                  key={key}
                  className={type === key ? "is-active" : ""}
                  aria-pressed={type === key}
                  onClick={() => setParams({ type: type === key ? "" : key })}
                >
                  {typeLabels[key][locale]}
                </button>
              ))}
            </div>
          </fieldset>
          <label>
            <span>{tx.beds}</span>
            <select value={beds} onChange={(event) => setParams({ beds: event.target.value })}>
              <option value="">{tx.any}</option>
              {[2, 3, 4, 5].map((number) => <option key={number} value={number}>{number}+</option>)}
            </select>
          </label>
          <label>
            <span>{tx.budget}</span>
            <select value={max} onChange={(event) => setParams({ max: event.target.value })}>
              <option value="">{tx.noLimit}</option>
              {PRICE_STEPS.map((step) => <option key={step} value={step}>{formatMoney(step, "USD")}</option>)}
            </select>
          </label>
          <label className="check-label">
            <input type="checkbox" checked={showSold} onChange={(event) => setParams({ sold: event.target.checked ? "1" : "" })} />
            {tx.sold}
          </label>
        </div>
      </section>

      <div className="results-toolbar">
        <div className="results-head" aria-live="polite">
          <strong>{filtered.length}</strong> {filtered.length === 1 ? tx.result : tx.results}
        </div>
        {chips.length > 0 && <button type="button" className="filters-clear" onClick={clearAll}>{tx.clear}</button>}
      </div>

      {chips.length > 0 && (
        <div className="filter-chips" aria-label={tx.active}>
          {chips.map((chip) => (
            <button
              type="button"
              key={chip.key}
              className="filter-chip"
              onClick={() => {
                if (chip.key === "q") setQuery("");
                setParams({ [chip.key]: "" });
              }}
            >
              {chip.label}<CloseIcon /><span className="sr-only">{tx.remove}</span>
            </button>
          ))}
        </div>
      )}

      {filtered.length ? (
        <div className="property-grid">
          {filtered.map((property) => <PropertyCard key={property.id} property={property} locale={locale} />)}
        </div>
      ) : (
        <div className="empty-state">
          <h2>{tx.empty}</h2>
          <p>{tx.emptyHint}</p>
          <button className="button" onClick={clearAll}>{tx.clear}</button>
        </div>
      )}
    </>
  );
}
