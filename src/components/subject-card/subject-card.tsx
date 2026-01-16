type SubjectCardProps = {
    subject: {
        id: string,
        name: string;
        notes_count?: number;
        chapters_count?: number;
    };
    onRemove: (id: string) => void;
};

export function SubjectCard({ subject, onRemove }: SubjectCardProps) {
    return (
        <div className="subject-card">
            <h3 className="subject-name">{subject.name}</h3>

            <p>📘 Notes: {subject.notes_count || 0}</p>
            <p>📚 Chapters: {subject.chapters_count || 0}</p>

            <button
                className="remove-btn"
                onClick={() => onRemove(subject.id)}
                title="Remove subject"
            >
                🗑️
            </button>

        </div>
    );
}