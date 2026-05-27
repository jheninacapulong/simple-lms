import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

export default function Lessons() {
  const [lessons, setLessons] = useState([]);

  useEffect(() => {
    API.get("/lessons")
      .then(res => setLessons(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Lessons</h1>

      <div className="space-y-2">
        {lessons.map(l => (
          <div key={l.id} className="p-3 bg-white shadow rounded">
            <Link className="text-blue-600 hover:underline" to={`/lessons/${l.id}`}>
              <h2 className="font-semibold">{l.title}</h2>
            </Link>
            <p className="text-sm text-gray-500">
              {l.content?.slice(0, 140)}{l.content?.length > 140 ? "..." : ""}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}