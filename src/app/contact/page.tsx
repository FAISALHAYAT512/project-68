// src/app/contact/page.tsx
export default function ContactPage() {
  return (
    <div className="space-y-4">
      <h2 className="text-3xl font-bold text-green-800">Contact PIA</h2>
      <p className="text-gray-700">
        For flight bookings, inquiries, or feedback, please reach out to us
        through the form below.
      </p>
      <form className="space-y-4 max-w-md mx-auto">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-2 border rounded"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-2 border rounded"
        />
        <textarea
          placeholder="Your Message"
          className="w-full p-2 border rounded"
          rows={4}
        ></textarea>
        <button className="bg-green-800 text-white px-4 py-2 rounded hover:bg-green-900">
          Send
        </button>
      </form>
    </div>
  );
}
