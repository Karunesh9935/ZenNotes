import { useState, useEffect } from "react";

const TAGS = ["personal", "work", "ideas", "other"];

export default function NoteForm({ onSubmit, initialData, onCancel }) {
  const [form, setForm] = useState({
    title: "",
    content: "",
    tag: "other",
  });

  useEffect(() => {
    if (initialData) setForm(initialData);
  }, [initialData]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm({ title: "", content: "", tag: "other" });
  };

  return (
    <form onSubmit={handleSubmit} className="note-form">
      <input
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Title"
        required
        maxLength={100}
      />
      <textarea
        name="content"
        value={form.content}
        onChange={handleChange}
        placeholder="Content"
        required
        rows={4}
      />
      <select name="tag" value={form.tag} onChange={handleChange}>
        {TAGS.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>
      <div className="form-actions">
        <button type="submit">{initialData ? "Update" : "Add Note"}</button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="cancel-btn">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
