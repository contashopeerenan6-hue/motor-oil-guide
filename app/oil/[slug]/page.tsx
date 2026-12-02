import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import vehiclesData from "@/data/vehicles.json";
import { Vehicle } from "@/components/VehicleSearch";
import { getAmazonSearchUrl } from "@/lib/config";

const vehicles = vehiclesData as Vehicle[];

export function generateStaticParams() {
  return vehicles.map((v) => ({
    slug: v.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const vehicle = vehicles.find((v) => v.slug === slug);

  if (!vehicle) {
    return { title: "Vehicle Not Found" };
  }

  return {
    title: `${vehicle.year} ${vehicle.make} ${vehicle.model} Oil Type, Capacity & Filter (${vehicle.engine})`,
    description: `Exact motor oil specs for the ${vehicle.year} ${vehicle.make} ${vehicle.model} ${vehicle.engine}: ${vehicle.oilViscosity} ${vehicle.oilType}, ${vehicle.capacityQuarts} quarts capacity, filter ${vehicle.oilFilterPart}, and ${vehicle.drainPlugTorque} drain plug torque.`,
  };
}

export default async function VehiclePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const vehicle = vehicles.find((v) => v.slug === slug);

  if (!vehicle) {
    notFound();
  }

  const relatedVehicles = vehicles
    .filter((v) => v.slug !== vehicle.slug)
    .slice(0, 4);

  return (
    <div className="space-y-8">
      <div>
        <Link
          href="/"
          className="text-sm font-medium text-amber-700 hover:text-amber-800"
        >
          ← Back to All Vehicles
        </Link>
      </div>

      <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8 space-y-6">
        <div className="space-y-2">
          <span className="inline-block bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full">
            {vehicle.make} Oil Specifications
          </span>
          <h1 className="text-2xl md:text-4xl font-extrabold text-slate-900">
            {vehicle.year} {vehicle.make} {vehicle.model} Oil Type &amp; Capacity
          </h1>
          <p className="text-slate-600 text-base">
            Engine: <strong className="text-slate-900">{vehicle.engine}</strong>
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-amber-800">
              Recommended Oil
            </p>
            <p className="text-2xl font-extrabold text-slate-900 mt-1">
              {vehicle.oilViscosity}
            </p>
            <p className="text-xs text-slate-600 mt-1">{vehicle.oilType}</p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Oil Capacity (With Filter)
            </p>
            <p className="text-2xl font-extrabold text-slate-900 mt-1">
              {vehicle.capacityQuarts} Quarts
            </p>
            <p className="text-xs text-slate-600 mt-1">
              {vehicle.capacityLiters} Liters
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Drain Plug Torque
            </p>
            <p className="text-2xl font-extrabold text-slate-900 mt-1">
              {vehicle.drainPlugTorque}
            </p>
            <p className="text-xs text-slate-600 mt-1">
              Wrench Size: {vehicle.drainPlugSize}
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <a
            href={getAmazonSearchUrl(vehicle.amazonOilQuery)}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className="flex-1 text-center bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-3 px-5 rounded-xl transition-colors"
          >
            Check {vehicle.oilViscosity} Oil Price on Amazon →
          </a>
          <a
            href={getAmazonSearchUrl(vehicle.amazonFilterQuery)}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className="flex-1 text-center bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 px-5 rounded-xl transition-colors"
          >
            Check OEM Oil Filter on Amazon →
          </a>
        </div>
      </section>

      <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8 space-y-4">
        <h2 className="text-xl font-bold text-slate-900">
          Complete Maintenance Specifications
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <tbody className="divide-y divide-slate-200">
              <tr>
                <th className="py-3 pr-4 font-semibold text-slate-700 w-1/3">
                  Oil Viscosity
                </th>
                <td className="py-3 text-slate-900">{vehicle.oilViscosity}</td>
              </tr>
              <tr>
                <th className="py-3 pr-4 font-semibold text-slate-700">
                  Oil Type &amp; Standard
                </th>
                <td className="py-3 text-slate-900">
                  {vehicle.oilType} ({vehicle.oilStandard})
                </td>
              </tr>
              <tr>
                <th className="py-3 pr-4 font-semibold text-slate-700">
                  Oil Capacity
                </th>
                <td className="py-3 text-slate-900">
                  {vehicle.capacityQuarts} Quarts ({vehicle.capacityLiters} Liters)
                </td>
              </tr>
              <tr>
                <th className="py-3 pr-4 font-semibold text-slate-700">
                  Oil Filter Part Number
                </th>
                <td className="py-3 text-slate-900">{vehicle.oilFilterPart}</td>
              </tr>
              <tr>
                <th className="py-3 pr-4 font-semibold text-slate-700">
                  Drain Plug Size &amp; Torque
                </th>
                <td className="py-3 text-slate-900">
                  {vehicle.drainPlugSize} — {vehicle.drainPlugTorque}
                </td>
              </tr>
              <tr>
                <th className="py-3 pr-4 font-semibold text-slate-700">
                  Recommended Change Interval
                </th>
                <td className="py-3 text-slate-900">{vehicle.changeInterval}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-blue-50 border border-blue-200 rounded-2xl p-6 space-y-2">
        <h2 className="text-lg font-bold text-blue-950">
          Important Mechanic Notes for the {vehicle.year} {vehicle.make}{" "}
          {vehicle.model}
        </h2>
        <p className="text-sm text-blue-900 leading-relaxed">{vehicle.notes}</p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900">
          Other Popular Vehicle Oil Guides
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {relatedVehicles.map((rel) => (
            <Link
              key={rel.slug}
              href={`/oil/${rel.slug}`}
              className="bg-white p-4 rounded-xl border border-slate-200 hover:border-amber-500 transition-colors flex items-center justify-between"
            >
              <div>
                <p className="font-bold text-slate-900">
                  {rel.year} {rel.make} {rel.model}
                </p>
                <p className="text-xs text-slate-500">{rel.engine}</p>
              </div>
              <span className="bg-amber-100 text-amber-900 font-bold text-xs px-2.5 py-1 rounded-full">
                {rel.oilViscosity}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
