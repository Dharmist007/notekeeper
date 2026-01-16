import { useEffect, useState } from "react";
import "./make-notes.css";
import { useSubjectsApi } from "@/hooks/subjects/useSubjects";
import type { Subject } from "@/types/common/subjectsTypes";
// export type Subject = {
//   id: string;
//   name: string;
//   notes_count?: number;
//   chapters_count?: number;
// };

export function MakeNotes() {
  console.log("make notes component rendered");
  const { fetchSubjects, loading } = useSubjectsApi();
  const [error, setError] = useState<string | null>(null);
  const [subjects, setSubjects] = useState<Subject[]>([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const subjectsFromDb = await fetchSubjects();
        console.log("Subjects from DB:", subjectsFromDb);
        if (subjectsFromDb && Array.isArray(subjectsFromDb)) {
          setSubjects(subjectsFromDb as Subject[]);
        }
      } catch {
        setError("Failed to fetch subjects.");
      }
    }
    fetchData();
  }, []);

  return (
    <div className="make-notes-container">
      {/* <!-- Top bar --> */}

      <div className="top-bar">
        <label htmlFor="subject">Subject:</label>
        {loading && <span> Loading...</span>}
        {error && <span className="error"> {error}</span>}

        {!loading && (
          <select id="subject">
            <option value="">Select subject</option>
            {subjects.map((subject) => (
              <option key={subject.id} value={subject.id}>
                {subject.name}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* <!-- Main content --> */}
      <div className="main-content">
        {/* <!-- Left: Notes list --> */}
        <div className="notes-panel">
          <input
            type="text"
            className="search-input"
            placeholder="Search notes..."
          />

          <div className="notes-list">
            <div className="note-item active">Limits & Continuity</div>
            <div className="note-item">Derivatives</div>
            <div className="note-item">Integrals</div>
            <div className="note-item">Chain Rule</div>
          </div>
        </div>

        {/* <!-- Right: Editor --> */}
        <div className="editor-panel">
          <input type="text" className="note-title" placeholder="Note title" />

          <textarea
            className="note-content"
            placeholder="Write your note here..."
          ></textarea>

          <button className="save-btn">Save Note</button>
        </div>
      </div>
    </div>
  );
}
