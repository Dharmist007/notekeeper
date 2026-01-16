import { useState } from "react";
import { SubjectCard } from "../subject-card/subject-card"

type Subject = {
    id: string,
    name: string,
    notesCount: number;
    chaptersCount: number;
}

export function Subjects() {
    console.log("subjects component rendered");
    const [subjects, setSubjects] = useState<Subject[]>([])
    const [newSubjectName, setNewSubjectName] = useState("");

    const removeSubject = (id: string) => {
        setSubjects(prev => prev.filter(subject => subject.id !== id));
    };

    function addSubject() {
        if (!newSubjectName.trim()) return;

        const newSubject: Subject = {
            id: Date.now().toString(),
            name: newSubjectName.toUpperCase(),
            notesCount: 0,
            chaptersCount: 0,
        };

        setSubjects(prev => [...prev, newSubject]);
        setNewSubjectName("");
    }

    return (
        <div id="subjects-content" className="tab-content">

            <div style={{ marginBottom: "20px" }}>
                <input
                    type="text"
                    className="subject-input"
                    placeholder="New subject name"
                    value={newSubjectName}
                    onChange={e => setNewSubjectName(e.target.value)}
                />
                <button className="add-subject-btn" onClick={addSubject}>+</button>
            </div>

            <div className="subjects-grid">
                {subjects.map((subjectObj) => (
                    <SubjectCard key={subjectObj.id} subject={subjectObj} onRemove={removeSubject} />
                ))}
            </div>
        </div>
    )
}