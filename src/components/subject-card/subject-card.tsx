type SubjectCardProps = {
    subject: {
        id: string,
        name: string;
        notesCount: number;
        chaptersCount: number;
    };
    onRemove: (id: string) => void;
};

export function SubjectCard({ subject, onRemove }: SubjectCardProps) {
    return (
        <div className="subject-card">
            <h3 className="subject-name">{subject.name}</h3>

            <p>📘 Notes: {subject.notesCount}</p>
            <p>📚 Chapters: {subject.chaptersCount}</p>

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