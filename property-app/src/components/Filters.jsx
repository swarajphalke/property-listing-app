import { Listbox } from "@headlessui/react";
import { useState } from "react";
import { XMarkIcon } from "@heroicons/react/24/solid";

const options = ["All Types", "Apartment", "Villa", "Plot"];

export default function Filters({ type, setType, q, setQ }) {
  const [selected, setSelected] = useState("All Types");

  const handleChange = (value) => {
    setSelected(value);
    setType(value === "All Types" ? "" : value);
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4">
      <Listbox value={selected} onChange={handleChange}>
        <div className="relative w-48">
          <Listbox.Button className="w-full rounded-xl border border-gray-300 bg-white py-2 px-4 text-left shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
            {selected}
          </Listbox.Button>
          <Listbox.Options className="absolute mt-1 w-full rounded-xl bg-white shadow-lg border border-gray-200 z-10">
            {options.map((opt) => (
              <Listbox.Option
                key={opt}
                value={opt}
                className={({ active }) =>
                  `cursor-pointer select-none px-4 py-2 rounded-lg ${
                    active ? "bg-blue-500 text-white" : "text-gray-700"
                  }`
                }
              >
                {opt}
              </Listbox.Option>
            ))}
          </Listbox.Options>
        </div>
      </Listbox>

      <div className="relative flex-1">
        <input
          type="text"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search by name or location"
          className="w-full px-4 py-2 rounded-xl border border-gray-300 shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 pr-10"
        />
        {q && (
          <button
            type="button"
            onClick={() => setQ("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <XMarkIcon className="h-5 w-5" />
          </button>
        )}
      </div>
    </div>
  );
}
