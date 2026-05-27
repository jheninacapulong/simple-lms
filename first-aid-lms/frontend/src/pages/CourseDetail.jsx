import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import API from "../services/api";

export default function CourseDetail() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedModuleId, setSelectedModuleId] = useState("");
  const [lessonTitle, setLessonTitle] = useState("");
  const [lessonContent, setLessonContent] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadCourse() {
      try {
        setLoading(true);
        const res = await API.get(`/courses/${id}`);
        setCourse(res.data);

        if (!selectedModuleId && res.data?.modules?.length > 0) {
          setSelectedModuleId(res.data.modules[0].id);
        }
      } catch (err) {
        console.error("FAILED TO LOAD COURSE:", err);
      } finally {
        setLoading(false);
      }
    }

    loadCourse();
  }, [id, selectedModuleId]);

  if (loading) return <div>Loading...</div>;

  if (!course) return <div>No course found</div>;

  const selectedModule = course?.modules?.find((module) => module.id === selectedModuleId) || course?.modules?.[0];

  async function handleAddLesson(event) {
    event.preventDefault();

    if (!lessonTitle.trim() || !lessonContent.trim() || !selectedModule?.id) {
      setMessage("Please provide a title, HTML content, and module.");
      return;
    }

    try {
      setSaving(true);
      await API.post("/lessons", {
        title: lessonTitle,
        content: lessonContent,
        moduleId: selectedModule.id,
      });

      setLessonTitle("");
      setLessonContent("");
      setMessage("Lesson added successfully.");
      const res = await API.get(`/courses/${id}`);
      setCourse(res.data);
    } catch (err) {
      console.error(err);
      setMessage("Could not save lesson. Please try again.");
    } finally {
      setSaving(false);
      window.setTimeout(() => setMessage(""), 3000);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">{course.title}</h1>
          <p className="text-gray-600">{course.description}</p>
        </div>
        <Link className="text-blue-600 hover:underline" to="/courses">
          Back to courses
        </Link>
      </div>

      <div className="bg-white p-5 shadow rounded">
        <label className="block text-sm font-semibold mb-2">Select Module</label>
        <select
          value={selectedModuleId}
          onChange={(event) => setSelectedModuleId(event.target.value)}
          className="w-full border rounded px-3 py-2 mb-4"
        >
          {course.modules?.map((module) => (
            <option key={module.id} value={module.id}>
              {module.title}
            </option>
          ))}
        </select>

        {selectedModule ? (
          <div className="space-y-4">
            <div className="rounded border p-4 bg-slate-50">
              <h2 className="text-xl font-semibold">{selectedModule.title}</h2>
              <p className="text-sm text-gray-500">Lessons in this module</p>
            </div>

            {selectedModule.lessons?.length > 0 ? (
              <div className="space-y-3">
                {selectedModule.lessons.map((lesson) => (
                  <div key={lesson.id} className="border rounded p-4 hover:shadow-sm transition">
                    <Link className="text-lg font-semibold text-blue-600 hover:underline" to={`/lessons/${lesson.id}`}>
                      {lesson.title}
                    </Link>
                    <div className="text-sm text-gray-600 mt-2" dangerouslySetInnerHTML={{ __html: lesson.content }} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-sm text-gray-500">No lessons in this module yet.</div>
            )}
          </div>
        ) : (
          <div className="text-sm text-gray-500">No module selected.</div>
        )}
      </div>

      <div className="bg-white p-5 shadow rounded">
        <h2 className="text-2xl font-semibold mb-3">Add a new lesson</h2>
        {message ? <div className="mb-3 text-sm text-green-700">{message}</div> : null}
        <form onSubmit={handleAddLesson} className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Lesson title</label>
            <input
              value={lessonTitle}
              onChange={(event) => setLessonTitle(event.target.value)}
              className="w-full border rounded px-3 py-2"
              placeholder="Enter lesson title"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Module</label>
            <select
              value={selectedModuleId}
              onChange={(event) => setSelectedModuleId(event.target.value)}
              className="w-full border rounded px-3 py-2"
            >
              {course.modules?.map((module) => (
                <option key={module.id} value={module.id}>
                  {module.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium">Lesson HTML content</label>
            <textarea
              value={lessonContent}
              onChange={(event) => setLessonContent(event.target.value)}
              rows={10}
              className="w-full border rounded px-3 py-2 font-mono"
              placeholder="Enter lesson content as HTML"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:bg-slate-400"
          >
            {saving ? "Saving..." : "Add lesson"}
          </button>
        </form>
      </div>
    </div>
  );
}
