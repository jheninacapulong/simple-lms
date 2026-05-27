import { useEffect, useState } from "react";
import API from "../services/api";

export default function Modules() {
  const [modules, setModules] = useState([]);
  const [selectedModuleId, setSelectedModuleId] = useState("");

  useEffect(() => {
    API.get("/modules")
      .then((res) => {
        setModules(res.data);
        if (res.data?.length > 0) {
          setSelectedModuleId(res.data[0].id);
        }
      })
      .catch((err) => console.error(err));
  }, []);

  const selectedModule = modules.find((module) => module.id === selectedModuleId);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold mb-4">Modules</h1>
        <label className="block text-sm font-semibold mb-2">Choose a module</label>
        <select
          className="w-full border rounded px-3 py-2"
          value={selectedModuleId}
          onChange={(event) => setSelectedModuleId(event.target.value)}
        >
          {modules.map((module) => (
            <option key={module.id} value={module.id}>
              {module.title}
            </option>
          ))}
        </select>
      </div>

      {selectedModule ? (
        <div className="bg-white p-4 shadow rounded">
          <h2 className="text-xl font-semibold">{selectedModule.title}</h2>
          <p className="text-sm text-gray-500">Module ID: {selectedModule.id}</p>
        </div>
      ) : (
        <div className="text-sm text-gray-500">Select a module from the dropdown to view details.</div>
      )}
    </div>
  );
}
