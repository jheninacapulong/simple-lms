import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import API from "../services/api";

export default function LessonDetail() {
  const { lessonId } = useParams();
  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadLesson() {
      try {
        setLoading(true);
        const res = await API.get(`/lessons/${lessonId}`);
        setLesson(res.data);
        setTitle(res.data.title);
        setContent(res.data.content);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadLesson();
  }, [lessonId]);

  async function handleSave(event) {
    event.preventDefault();
    setSaving(true);

    try {
      const res = await API.put(`/lessons/${lessonId}`, {
        title,
        content,
      });
      setLesson(res.data);
      setMessage("Lesson saved successfully.");
      window.setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      console.error(err);
      setMessage("Could not save lesson. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <div>Loading...</div>;

  if (!lesson) return <div>Lesson not found</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Edit Lesson</h1>
          <p className="text-gray-600">Make HTML edits and save the lesson content.</p>
        </div>
        <Link className="text-blue-600 hover:underline" to="/lessons">
          Back to lessons
        </Link>
      </div>

      <div className="bg-white p-5 shadow rounded">
        <form onSubmit={handleSave} className="space-y-4">
          {message ? <div className="text-sm text-green-700">{message}</div> : null}

          <div>
            <label className="block text-sm font-medium mb-2">Lesson title</label>
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              className="w-full border rounded px-3 py-2"
              placeholder="Lesson title"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Lesson HTML content</label>
            <textarea
              value={content}
              onChange={(event) => setContent(event.target.value)}
              rows={14}
              className="w-full border rounded px-3 py-2 font-mono"
              placeholder="Edit lesson content as HTML"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:bg-slate-400"
          >
            {saving ? "Saving..." : "Save lesson"}
          </button>
        </form>
      </div>

      <div className="bg-white p-5 shadow rounded">
        <h2 className="text-2xl font-semibold mb-3">Preview</h2>
        <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: content }} />
      </div>
    </div>
  );
}
