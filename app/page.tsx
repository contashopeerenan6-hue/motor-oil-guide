import vehiclesData from "@/data/vehicles.json";
import VehicleSearch, { Vehicle } from "@/components/VehicleSearch";

export default function HomePage() {
  const vehicles = vehiclesData as Vehicle[];

  return (
    <div className="space-y-8">
      <section className="text-center space-y-3 py-4">
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
          Motor Oil Type, Capacity &amp; Filter Lookup
        </h1>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Find the exact SAE oil viscosity, oil capacity in quarts and liters,
          OEM filter part number, and drain plug torque for your car or truck.
        </p>
      </section>

      <VehicleSearch vehicles={vehicles} />
    </div>
  );
}
