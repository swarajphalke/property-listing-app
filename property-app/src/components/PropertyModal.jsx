export default function PropertyModal({ item, onClose }) {
  if (!item) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md md:max-w-lg lg:max-w-xl h-auto max-h-[90vh] overflow-auto transform transition-transform duration-300 scale-95 hover:scale-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="overflow-hidden rounded-t-2xl mb-4 shadow-md">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-56 object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>

        <div className="px-6 pb-6">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-2xl font-bold text-gray-800">{item.name}</h2>
            <span className="px-3 py-1 text-sm font-medium bg-blue-100 text-blue-800 rounded-full">
              {item.type}
            </span>
          </div>

          <p className="text-gray-500 mb-2">{item.location}</p>
          <p className="text-xl font-semibold text-gray-900 mb-3">
            ₹ {item.price.toLocaleString()}
          </p>
          <p className="text-gray-600 mb-4">{item.description}</p>

          {item.location && (
            <iframe
              className="w-full h-64 rounded-lg border border-gray-200 mb-4"
              loading="lazy"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(
                item.location
              )}&z=14&output=embed`}
              title="map"
            />
          )}

          <button
            onClick={onClose}
            className="w-full py-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold hover:from-indigo-600 hover:to-blue-600 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
