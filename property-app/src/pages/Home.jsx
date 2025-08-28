import { useEffect, useState, useMemo } from "react";
import { fetchProperties, createProperty } from "../api/properties";
import PropertyCard from "../components/PropertyCard";
import Filters from "../components/Filters";
import AddPropertyForm from "../components/AddPropertyForm";
import PropertyModal from "../components/PropertyModal";

export default function Home() {
  const [data, setData] = useState([]);
  const [type, setType] = useState("");
  const [q, setQ] = useState("");
  const [view, setView] = useState(null);

  const load = async () => {
    const res = await fetchProperties();
    setData(res);
  };

  useEffect(() => {
    load();
  }, []);

  const onCreate = async (payload) => {
    await createProperty(payload);
    await load();
  };

  const filtered = useMemo(() => {
    const search = q.trim().toLowerCase();
    return data.filter((p) => {
      const name = p.name?.toLowerCase() || "";
      const location = p.location?.toLowerCase() || "";
      const matchesSearch =
        !search || name.includes(search) || location.includes(search);
      const matchesType = !type || p.type === type;
      return matchesSearch && matchesType;
    });
  }, [data, type, q]);

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold">Property Listings</h1>

      <Filters type={type} setType={setType} q={q} setQ={setQ} />

      <AddPropertyForm onCreate={onCreate} />

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filtered.length > 0 ? (
          filtered.map((item) => (
            <PropertyCard key={item.id} item={item} onView={setView} />
          ))
        ) : (
          <p className="text-center col-span-full text-gray-500 text-lg">
            🔍 No properties found for your search.
          </p>
        )}
      </div>

      <PropertyModal item={view} onClose={() => setView(null)} />
    </div>
  );
}
