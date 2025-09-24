// src/app/page.tsx
export default function HomePage() {
  return (
    <section className="text-center space-y-6">
      <h2 className="text-4xl font-bold text-green-800">Welcome to PIA</h2>
      <p className="text-lg text-gray-700 max-w-2xl mx-auto">
        Pakistan International Airlines (PIA) is the national flag carrier of
        Pakistan, connecting the country with the world through excellence in
        aviation.
      </p>
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/5/55/Pakistan_International_Airlines_Boeing_777-240ER_Jason_Ljunggren.jpg"
        alt="PIA Aircraft"
        className="mx-auto rounded-lg shadow-lg w-full max-w-3xl"
      />
    </section>
  );
}
