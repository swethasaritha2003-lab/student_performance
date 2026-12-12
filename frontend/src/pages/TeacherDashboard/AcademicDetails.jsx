import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function AcademicDetails() {
  const { studentId } = useParams();
  const navigate = useNavigate();

  const [student, setStudent] = useState(null);
  const [studyHours, setStudyHours] = useState("");
  const [attendance, setAttendance] = useState("");
  const [previousMarks, setPreviousMarks] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("access_token");

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const response = await fetch(
          "http://127.0.0.1:8000/auth/me/teacher",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Unable to load student details");
        }

        const data = await response.json();

        const selectedStudent = data.students?.find(
          (item) => item.student_id === studentId
        );

        if (!selectedStudent) {
          throw new Error("Student not found or not assigned to you");
        }

        setStudent(selectedStudent);
        setStudyHours(selectedStudent.study_hours ?? "");
        setAttendance(selectedStudent.attendance ?? "");
        setPreviousMarks(selectedStudent.previous_marks ?? "");
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStudent();
  }, [studentId, token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    const payload = {
      study_hours: Number(studyHours),
      attendance: Number(attendance),
      previous_marks: Number(previousMarks),
    };

    if (
      studyHours === "" ||
      attendance === "" ||
      previousMarks === "" ||
      Object.values(payload).some((value) => !Number.isFinite(value))
    ) {
      setError("Please enter all academic details.");
      return;
    }

    if (payload.attendance < 0 || payload.attendance > 100) {
      setError("Attendance must be between 0 and 100.");
      return;
    }

    if (payload.previous_marks < 0 || payload.previous_marks > 100) {
      setError("Previous marks must be between 0 and 100.");
      return;
    }

    if (payload.study_hours < 0) {
      setError("Study hours cannot be negative.");
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/academic/students/${studentId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Failed to save academic details");
      }

      setMessage("Academic details saved successfully!");
      setStudent((prev) => ({ ...prev, ...payload }));
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="p-8 text-center">Loading student details...</div>;
  }

  if (!student) {
    return (
      <div className="p-8">
        <p className="text-red-600">{error || "Student not found."}</p>
        <button
          onClick={() => navigate("/teacher-dashboard")}
          className="mt-4 rounded-lg bg-gray-800 px-5 py-2 text-white"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="mx-auto max-w-3xl">
        <button
          onClick={() => navigate("/teacher-dashboard")}
          className="mb-6 text-sm font-semibold text-blue-600 hover:text-blue-800"
        >
          ← Back to Dashboard
        </button>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <h1 className="text-2xl font-bold text-slate-800">
            Student Academic Details
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Enter or update the student's academic performance information.
          </p>

          <div className="mt-6 rounded-xl bg-slate-50 p-4">
            <h2 className="font-semibold text-slate-800">
              {student.full_name}
            </h2>
            <div className="mt-2 grid grid-cols-2 gap-3 text-sm text-slate-600">
              <p>Student ID: {student.student_id}</p>
              <p>Class: {student.class_name}</p>
              <p>Section: {student.section}</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Study Hours (per day)
              </label>
              <input
                type="number"
                min="0"
                step="0.1"
                value={studyHours}
                onChange={(e) => setStudyHours(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                placeholder="Enter study hours"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Attendance (%)
              </label>
              <input
                type="number"
                min="0"
                max="100"
                step="0.1"
                value={attendance}
                onChange={(e) => setAttendance(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                placeholder="Enter attendance percentage"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Previous Marks (%)
              </label>
              <input
                type="number"
                min="0"
                max="100"
                step="0.1"
                value={previousMarks}
                onChange={(e) => setPreviousMarks(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                placeholder="Enter previous marks"
                required
              />
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {error}
              </p>
            )}

            {message && (
              <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
                {message}
              </p>
            )}

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="submit"
                disabled={saving}
                className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
              >
                {saving ? "Saving..." : "Save Academic Details"}
              </button>

              <button
                type="button"
                onClick={() =>
                  navigate(`/teacher-prediction/${studentId}`)
                }
                disabled={
                  !student.study_hours &&
                  student.study_hours !== 0 ||
                  student.attendance == null ||
                  student.previous_marks == null
                }
                className="rounded-lg border border-slate-300 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Generate Prediction
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AcademicDetails;