// src/app/fleet/page.tsx
export default function FleetPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-green-800">Our Fleet</h2>
      <p className="text-gray-700">
        PIA operates a diverse fleet of modern aircraft, ensuring safe and
        comfortable journeys for millions of passengers worldwide.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-4 border rounded shadow hover:shadow-lg">
          <h3 className="text-xl font-semibold">Boeing 777</h3>
          <p>Long-haul aircraft serving international destinations.</p>
        </div>
        <div className="p-4 border rounded shadow hover:shadow-lg">
          <h3 className="text-xl font-semibold">Airbus A320</h3>
          <p>Reliable short and medium-haul aircraft for regional routes.</p>
        </div>
        <div className="p-4 border rounded shadow hover:shadow-lg">
          <h3 className="text-xl font-semibold">ATR 72</h3>
          <p>Efficient turboprop aircraft for domestic destinations.</p>
        </div>
      </div>
    </div>
  );
}
