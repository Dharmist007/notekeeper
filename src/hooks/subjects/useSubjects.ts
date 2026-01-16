import { useState } from "react";
import { subjectsApi } from "@/api/subjects/subjectsApi";
import { errorToast } from "@/utils";

// export type Subject = {
//   id: string;
//   name: string;
//   description?: string;
//   color?: string;
//   notesCount?: number;
//   chaptersCount?: number;
//   createdAt?: string;
// };

export function useSubjectsApi() {
    const [loading, setLoading] = useState(false);

    // const [subjects, setSubjects] = useState<Subject[]>([]);
    const fetchSubjects = async () => {
        try {
            setLoading(true);
            // setError(null);
            const response = await subjectsApi.fetchSubjects();
            const subjects = response.data?.subjects;
            if (!subjects) {
                errorToast("No subjects returned from API")
                throw new Error("No subjects returned from API");
            }
            console.log("Fetched subjects:", response);
            return subjects;
            // setSubjects((prev) => [...prev, subjects]);
        } catch (error) {
            console.error("Error fetching subjects:", error);
            // setError("Failed to fetch subjects.");
        } finally {
            setLoading(false);
        }
    }

    const addSubjectToDb = async (name: string) => {
        try {
            setLoading(true);
            // setError(null);
            const response = await subjectsApi.addSubject(name);
            const newSubject = response.data?.subject;
            if (!newSubject) {
                throw new Error("No subject returned from API");
            }
            return newSubject;
            // setSubjects((prev) => [...prev, newSubject]);
        } catch (error) {
            console.error("Error adding subjects:", error);
            throw error;
        } finally {
            setLoading(false);
        }
    }

    const deleteSubjectFromDb = async (id: number) => {
        try {
            setLoading(true);
            // setError(null);
            await subjectsApi.deleteSubjects(id);
            // setSubjects([]);
        } catch (error) {
            console.error("Error deleting subjects:", error);
            throw error;
        } finally {
            setLoading(false);
        }
    }
    return {
        loading,
        // error,
        // subjects,
        fetchSubjects,
        addSubjectToDb,
        deleteSubjectFromDb
    }
}