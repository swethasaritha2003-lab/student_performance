import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import RiskBadge from "../../components/common/RiskBadge";

function TeacherPrediction() {
  const API_URL = "http://127.0.0.1:8000";

  const { studentId } = useParams();
  const navigate = useNavigate();

  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGeneratePrediction = async () => {
    setLoading(true);
    setError("");
    setPrediction(null);

    try {
      const token = localStorage.getItem("access_token");

      if (!token) {
        throw new Error("Please login again to continue.");
      }

      const response = await fetch(`${API_URL}/predict`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          student_id: studentId,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Unable to generate prediction."
        );
      }

      setPrediction(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-5">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-800">
              Student Performance Prediction
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Generate and view student academic predictions.
            </p>
          </div>

          <button
            onClick={() => navigate(-1)}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
          >
            Back
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-6">

        {/* Student Selection Information */}
        <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-800">
            Selected Student
          </h2>

          <div className="mt-4">
            <p className="text-sm text-slate-500">
              Student ID
            </p>

            <p className="text-xl font-semibold text-indigo-600 mt-1">
              {studentId}
            </p>
          </div>

          <p className="text-sm text-slate-500 mt-4">
            The student's saved academic details will be used
            to generate the prediction.
          </p>

          <button
            onClick={handleGeneratePrediction}
            disabled={loading || !studentId}
            className="mt-6 rounded-lg bg-indigo-600 px-6 py-3 font-medium text-white hover:bg-indigo-700 disabled:opacity-60"
          >
            {loading ? "Generating Prediction..." : "Generate Prediction"}
          </button>
        </section>

        {/* Error Message */}
        {error && (
          <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4">
            <p className="font-medium text-red-700">
              {error}
            </p>
          </div>
        )}

        {/* Prediction Result */}
        {prediction && (
          <section className="mt-6 bg-white rounded-xl border border-slate-200 p-6 shadow-sm">

            <h2 className="text-xl font-bold text-slate-800">
              Prediction Result
            </h2>

            <div className={`mt-5 rounded-xl p-6 text-center ${
              prediction.predicted_result === "Pass"
                ? "bg-emerald-50"
                : "bg-red-50"
            }`}>
              <p className="text-sm text-slate-500">
                Predicted Academic Result
              </p>

              <h3 className={`text-4xl font-bold mt-3 ${
                prediction.predicted_result === "Pass"
                  ? "text-emerald-600"
                  : "text-red-600"
              }`}>
                {prediction.predicted_result}
              </h3>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-6 text-sm text-slate-600">
                <span>
                  Confidence:{" "}
                  <span className="font-semibold text-slate-800">
                    {prediction.confidence != null
                      ? `${prediction.confidence}%`
                      : "-"}
                  </span>
                </span>

                <span className="flex items-center gap-2">
                  Risk Level:
                  <RiskBadge level={prediction.risk_level} />
                </span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">

              <div className="rounded-lg bg-slate-50 p-4">
                <p className="text-sm text-slate-500">
                  Student Name
                </p>
                <p className="font-semibold text-slate-800 mt-1">
                  {prediction.student_name || "-"}
                </p>
              </div>

              <div className="rounded-lg bg-slate-50 p-4">
                <p className="text-sm text-slate-500">
                  Student ID
                </p>
                <p className="font-semibold text-slate-800 mt-1">
                  {prediction.student_id || studentId}
                </p>
              </div>

              <div className="rounded-lg bg-slate-50 p-4">
                <p className="text-sm text-slate-500">
                  Study Hours
                </p>
                <p className="font-semibold text-slate-800 mt-1">
                  {prediction.study_hours ?? "-"}
                </p>
              </div>

              <div className="rounded-lg bg-slate-50 p-4">
                <p className="text-sm text-slate-500">
                  Attendance
                </p>
                <p className="font-semibold text-slate-800 mt-1">
                  {prediction.attendance ?? "-"}%
                </p>
              </div>

              <div className="rounded-lg bg-slate-50 p-4">
                <p className="text-sm text-slate-500">
                  Previous Marks
                </p>
                <p className="font-semibold text-slate-800 mt-1">
                  {prediction.previous_marks ?? "-"}%
                </p>
              </div>

            </div>

            <div className="mt-6 rounded-lg bg-emerald-50 p-4">
              <p className="text-sm font-medium text-emerald-700">
                {prediction.message || "Prediction saved successfully!"}
              </p>
            </div>

          </section>
        )}

      </main>
    </div>
  );
}

export default TeacherPrediction;
