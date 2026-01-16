import { useState } from "react";
import { subjectsApi } from "@/api/subjects/subjectsApi";
import { errorToast } from "@/utils";

export type Subject = {
  id: string;
  name: string;
  description?: string;
  color?: string;
  notesCount?: number;
  chaptersCount?: number;
  createdAt?: string;
};

export function useSubjectsApi() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [subjects, setSubjects] = useState<Subject[]>([]);
    const fetchSubjects = async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await subjectsApi.fetchSubjects();
            const subjects = response.data?.subjects;
            if (!subjects) {
                errorToast("No subjects returned from API")
                throw new Error("No subjects returned from API");
            }
            console.log("Fetched subjects:", response);
            setSubjects((prev) => [...prev, subjects]);
        } catch (error) {
            console.error("Error fetching subjects:", error);
            // setError("Failed to fetch subjects.");
        } finally {
            setLoading(false);
        }
    }

    const addSubject = async (name: string) => {
        try {
            setLoading(true);
            setError(null);
            const response = await subjectsApi.addSubject(name);
            const newSubject = response.data?.subject;
            if (!newSubject) {
                throw new Error("No subject returned from API");
            }
            setSubjects((prev) => [...prev, newSubject]);
        } catch (error) {
            console.error("Error adding subjects:", error);
            setError("Failed to add subjects.");
        } finally {
            setLoading(false);
        }
    }
    return {
        loading,
        error,
        subjects,
        fetchSubjects,
        addSubject
    }
}