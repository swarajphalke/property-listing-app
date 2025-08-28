export default function PropertyCard({ item, onView }) {
  return (
    <div className="rounded-xl shadow p-4 bg-white">
      <img
        src={item.image}
        alt={item.name}
        className="w-full h-40 object-cover rounded-lg mb-3"
      />
      <h3 className="text-lg font-semibold">{item.name}</h3>
      <p className="text-sm">
        {item.type} • {item.location}
      </p>
      <p className="font-bold">₹ {item.price.toLocaleString()}</p>
      <button
        onClick={() => onView(item)}
        className="mt-2 px-3 py-1 rounded bg-black text-white"
      >
        View
      </button>
    </div>
  );
}
