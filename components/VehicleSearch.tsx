"use client";

import { useState } from "react";
import Link from "next/link";

export interface Vehicle {
  slug: string;
  make: string;
  model: string;
  year: number;
  engine: string;
  oilViscosity: string;
  oilType: string;
  oilStandard: string;
  capacityQuarts: number;
  capacityLiters: number;
  oilFilterPart: string;
  drainPlugTorque: string;
  drainPlugSize: string;
  changeInterval: string;
  amazonOilQuery: string;
  amazonFilterQuery: string;
  notes: string;
}

export default function VehicleSearch({ vehicles }: { vehicles: Vehicle[] }) {
  const [query, setQuery] = useState("");

  const filtered = vehicles.filter((v) => {
    const searchText =
      `${v.year} ${v.make} ${v.model} ${v.engine} ${v.oilViscosity}`.toLowerCase();
    return searchText.includes(query.toLowerCase().trim());
  });

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <label
          htmlFor="vehicle-search"
          className="block text-sm font-semibold text-slate-700 mb-2"
        >
          Search by Year, Make, Model, or Oil Viscosity
        </label>
        <input
          id="vehicle-search"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Example: 2019 Toyota Camry, Honda Civic, 0W-20..."
          className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 text-slate-900"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((v) => (
          <Link
            key={v.slug}
            href={`/oil/${v.slug}`}
            className="block bg-white p-5 rounded-xl shadow-sm border border-slate-200 hover:border-amber-500 hover:shadow-md transition-all"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  {v.year} {v.make} {v.model}
                </h2>
                <p className="text-sm text-slate-500">{v.engine}</p>
              </div>
              <span className="shrink-0 bg-amber-100 text-amber-900 font-bold text-sm px-3 py-1 rounded-full">
                {v.oilViscosity}
              </span>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
              <span>
                Capacity: <strong>{v.capacityQuarts} qt</strong> ({v.capacityLiters} L)
              </span>
              <span className="text-amber-700 font-semibold">
                View Full Specs →
              </span>
            </div>
          </Link>
        ))}

        {filtered.length === 0 && (
          <div className="col-span-full text-center py-10 bg-white rounded-xl border border-slate-200 text-slate-500">
            No vehicles found matching &ldquo;{query}&rdquo;. Try another year,
            make, or model.
          </div>
        )}
      </div>
    </div>
  );
}
