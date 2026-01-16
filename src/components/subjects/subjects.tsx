import { useEffect, useState } from "react";
import { SubjectCard } from "../subject-card/subject-card";
import { useSubjectsApi } from "@/hooks/subjects/useSubjects";
import type { Subject } from "@/types/common/subjectsTypes";
// export interface Subject  {
//   id: string;
//   name: string;
//   notes_count?: number;
//   chapters_count?: number;
// };

export function Subjects() {
  console.log("subjects component rendered");
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [newSubjectName, setNewSubjectName] = useState("");
  const { addSubjectToDb, fetchSubjects, deleteSubjectFromDb } = useSubjectsApi();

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

  const removeSubject = async (id: string) => {
    await deleteSubjectFromDb(Number(id));
    setSubjects((prev) => prev.filter((subject) => subject.id !== id));
  };

  async function addSubject() {
    if (!newSubjectName.trim()) return;

    try {
      //   const newSubject: Subject = {
      //     id: Date.now().toString(),
      //     name: newSubjectName.toUpperCase(),
      //     notesCount: 0,
      //     chaptersCount: 0,
      //   };

      const newSubject: Subject = await addSubjectToDb(newSubjectName);

      console.log("Added subject:", newSubject);
      //   newSubject.notesCount = 0;
      //   newSubject.chaptersCount = 0;
      setSubjects((prev) => [...prev, newSubject]);
      setNewSubjectName("");
    } catch {
      setError("Failed to add subjects.");
    }
  }

  return (
    <div id="subjects-content" className="tab-content">
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          className="subject-input"
          placeholder="New subject name"
          value={newSubjectName}
          onChange={(e) => setNewSubjectName(e.target.value)}
        />
        <button className="add-subject-btn" onClick={addSubject}>
          +
        </button>
      </div>

      <div className="subjects-grid">
        {subjects.map((subjectObj) => (
          <SubjectCard
            key={subjectObj.id}
            subject={subjectObj}
            onRemove={removeSubject}
          />
        ))}
      </div>
    </div>
  );
}
