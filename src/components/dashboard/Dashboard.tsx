import "./Dashboard.css"
import { useState } from "react";
import { MakeNotes } from "../make-notes/make-notes";
import { Subjects } from "../subjects/subjects";

export function Dashboard() {
  const [activeTab, setActiveTab] = useState<"notes" | "subjects">("notes")

  return (
    <div className="dashboard">

      <div className="dashboard-header">
        Notes Dashboard
      </div>

      <input type="radio" name="tabs" id="tab-notes" onClick={() => setActiveTab("notes")} defaultChecked={activeTab === "notes"} />
      <input type="radio" name="tabs" id="tab-subjects" onClick={() => setActiveTab("subjects")} defaultChecked={activeTab === "subjects"} />


      <div className="tabs">
        <label htmlFor="tab-notes">Make Notes</label>
        <label htmlFor="tab-subjects">Subjects</label>
      </div>

      <div className="content">
        {
          activeTab === "notes" && <MakeNotes/>
        }

        {
          activeTab === "subjects" && <Subjects/>
        }

      </div>
    </div>
  );
}
