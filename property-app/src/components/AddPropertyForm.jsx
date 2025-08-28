import { Listbox } from "@headlessui/react";
import { useState } from "react";

const types = ["Apartment", "Villa", "Plot"];

export default function AddPropertyForm({ onCreate }) {
  const [form, setForm] = useState({
    name: "",
    type: types[0],
    price: "",
    location: "",
    image: "",
    description: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.price || !form.location || !form.image) {
      alert("Please fill all required fields and upload an image.");
      return;
    }

    const newProperty = {
      ...form,
      price: Number(form.price),
    };

    onCreate(newProperty);

    setForm({
      name: "",
      type: types[0],
      price: "",
      location: "",
      image: "",
      description: "",
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-3 p-4 border rounded-xl shadow-md bg-white"
    >
      <h2 className="font-bold text-lg">Add New Property</h2>

      <input
        placeholder="Property Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        className="w-full border rounded-lg px-3 py-2"
        required
      />

      <Listbox
        value={form.type}
        onChange={(val) => setForm({ ...form, type: val })}
      >
        <div className="relative">
          <Listbox.Button className="w-full rounded-lg border px-3 py-2 text-left shadow-sm focus:ring-2 focus:ring-blue-500">
            {form.type}
          </Listbox.Button>
          <Listbox.Options className="absolute mt-1 w-full bg-white rounded-lg shadow-lg border z-10">
            {types.map((t) => (
              <Listbox.Option
                key={t}
                value={t}
                className={({ active }) =>
                  `px-3 py-2 cursor-pointer ${
                    active ? "bg-blue-500 text-white" : "text-gray-700"
                  }`
                }
              >
                {t}
              </Listbox.Option>
            ))}
          </Listbox.Options>
        </div>
      </Listbox>

      <input
        placeholder="Price"
        type="number"
        value={form.price}
        onChange={(e) => setForm({ ...form, price: e.target.value })}
        className="w-full border rounded-lg px-3 py-2"
        required
      />

      <input
        placeholder="Location"
        value={form.location}
        onChange={(e) => setForm({ ...form, location: e.target.value })}
        className="w-full border rounded-lg px-3 py-2"
        required
      />

      <input
        type="file"
        accept="image/*"
        onChange={(e) => {
          const file = e.target.files[0];
          if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
              setForm({ ...form, image: reader.result });
            };
            reader.readAsDataURL(file);
          }
        }}
        className="w-full border rounded-lg px-3 py-2"
        required
      />

      <textarea
        placeholder="Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
        className="w-full border rounded-lg px-3 py-2"
      />

      <button
        type="submit"
        className="w-full bg-black text-white rounded-lg py-2 hover:bg-gray-800"
      >
        Add Property
      </button>
    </form>
  );
}
