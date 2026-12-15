import { useState } from "react";
import { toCsv, downloadTextFile } from "../../utils/csv";
import { readStudentFile } from "../../utils/readStudentFile";

const API_URL = "http://127.0.0.1:8000";
const MAX_ROWS = 500;
const MAX_FILE_SIZE = 1024 * 1024; // 1 MB

const TEMPLATE_ROWS = [
  ["student_id", "full_name", "email", "class_name", "section"],
  ["STU101", "Anitha R", "anitha@example.com", "10", "A"],
  ["STU102", "Karthik S", "karthik@example.com", "10", "B"],
];

function BulkUploadModal({ isOpen, onClose, onUploaded }) {
  const [fileName, setFileName] = useState("");
  const [students, setStudents] = useState([]);
  const [fileError, setFileError] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [result, setResult] = useState(null);

  if (!isOpen) return null;

  const resetState = () => {
    setFileName("");
    setStudents([]);
    setFileError("");
    setUploadError("");
    setResult(null);
  };

  const handleClose = () => {
    if (uploading) return;

    // Refresh the student list if anything was added
    if (result && result.added_count > 0) {
      onUploaded();
    }

    resetState();
    onClose();
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];

    setFileError("");
    setUploadError("");
    setResult(null);
    setStudents([]);
    setFileName("");

    if (!file) return;

    if (file.size > MAX_FILE_SIZE) {
      setFileError("File is too large. Maximum size is 1 MB.");
      return;
    }

    try {
      // Reads both .csv and .xlsx files
      const parsed = await readStudentFile(file);

      if (parsed.missingColumns.length > 0) {
        setFileError(
          `Missing column(s): ${parsed.missingColumns.join(", ")}. Download the template to see the required format.`
        );
        return;
      }

      if (parsed.students.length === 0) {
        setFileError("The file has no student rows.");
        return;
      }

      if (parsed.students.length > MAX_ROWS) {
        setFileError(
          `The file has ${parsed.students.length} rows. You can upload up to ${MAX_ROWS} students at a time.`
        );
        return;
      }

      setFileName(file.name);
      setStudents(parsed.students);
    } catch (err) {
      setFileError(err.message || "Unable to read the file.");
    }
  };

  const handleUpload = async () => {
    setUploading(true);
    setUploadError("");

    try {
      const response = await fetch(`${API_URL}/students/bulk`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
        body: JSON.stringify({ students }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          typeof data.detail === "string"
            ? data.detail
            : "Unable to upload students."
        );
      }

      setResult(data);
    } catch (err) {
      setUploadError(err.message || "Something went wrong.");
    } finally {
      setUploading(false);
    }
  };

  const handleDownloadTemplate = () => {
    downloadTextFile("students_template.csv", toCsv(TEMPLATE_ROWS));
  };

  const handleDownloadCredentials = () => {
    const rows = [
      ["student_id", "full_name", "email", "temporary_password"],
      ...result.added.map((s) => [
        s.student_id,
        s.full_name,
        s.email,
        s.temporary_password,
      ]),
    ];

    downloadTextFile("student_login_credentials.csv", toCsv(rows));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Bulk Upload Students
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Upload a CSV file to add many students at once. A login account is
              created for every student.
            </p>
          </div>

          <button
            type="button"
            onClick={handleClose}
            disabled={uploading}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-60"
          >
            Close
          </button>
        </div>

        {/* STEP 1 & 2: choose file */}
        {!result && (
          <div className="mt-6">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
              <p className="font-semibold text-slate-800">Required columns</p>
              <p className="mt-1">
                student_id, full_name, email, class_name, section
              </p>
              <p className="mt-2">
                Upload an Excel (<strong>.xlsx</strong>) or{" "}
                <strong>.csv</strong> file. Maximum {MAX_ROWS} students per file.
                Only the first sheet of an Excel file is read.
              </p>

              <button
                type="button"
                onClick={handleDownloadTemplate}
                className="mt-3 rounded-lg border border-indigo-300 px-4 py-2 text-sm font-medium text-indigo-700 hover:bg-indigo-50"
              >
                Download Template
              </button>
            </div>

            <div className="mt-5">
              <label
                htmlFor="bulk-student-file"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Select Excel or CSV file
              </label>

              <input
                id="bulk-student-file"
                type="file"
                accept=".csv,.xlsx"
                onChange={handleFileChange}
                disabled={uploading}
                className="block w-full text-sm text-slate-600 file:mr-4 file:rounded-lg file:border-0 file:bg-indigo-600 file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-indigo-700"
              />
            </div>

            {fileError && (
              <div className="mt-4 rounded-lg border border-red-200 bg-red-100 p-3 text-sm text-red-700">
                {fileError}
              </div>
            )}

            {students.length > 0 && (
              <div className="mt-5">
                <p className="text-sm font-semibold text-slate-800">
                  {fileName}: {students.length} student(s) ready to upload
                </p>

                <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 text-slate-600">
                      <tr>
                        <th className="px-3 py-2">Student ID</th>
                        <th className="px-3 py-2">Name</th>
                        <th className="px-3 py-2">Email</th>
                        <th className="px-3 py-2">Class</th>
                        <th className="px-3 py-2">Section</th>
                      </tr>
                    </thead>

                    <tbody>
                      {students.slice(0, 5).map((student, index) => (
                        <tr key={index} className="border-t border-slate-100">
                          <td className="px-3 py-2">{student.student_id}</td>
                          <td className="px-3 py-2">{student.full_name}</td>
                          <td className="px-3 py-2">{student.email}</td>
                          <td className="px-3 py-2">{student.class_name}</td>
                          <td className="px-3 py-2">{student.section}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {students.length > 5 && (
                  <p className="mt-2 text-xs text-slate-500">
                    Showing the first 5 of {students.length} rows.
                  </p>
                )}
              </div>
            )}

            {uploadError && (
              <div className="mt-4 rounded-lg border border-red-200 bg-red-100 p-3 text-sm text-red-700">
                {uploadError}
              </div>
            )}

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={handleClose}
                disabled={uploading}
                className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-60"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleUpload}
                disabled={uploading || students.length === 0}
                className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
              >
                {uploading
                  ? "Uploading..."
                  : `Upload ${students.length || ""} Students`.trim()}
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: result */}
        {result && (
          <div className="mt-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-green-200 bg-green-50 p-4">
                <p className="text-sm text-green-700">Students added</p>
                <p className="text-3xl font-bold text-green-800">
                  {result.added_count}
                </p>
              </div>

              <div className="rounded-xl border border-red-200 bg-red-50 p-4">
                <p className="text-sm text-red-700">Rows skipped</p>
                <p className="text-3xl font-bold text-red-800">
                  {result.failed_count}
                </p>
              </div>
            </div>

            {result.added_count > 0 && (
              <div className="mt-5 rounded-xl border border-indigo-200 bg-indigo-50 p-4">
                <p className="text-sm font-semibold text-indigo-900">
                  Login accounts created
                </p>
                <p className="mt-1 text-sm text-indigo-700">
                  Every new student can log in with their email and the
                  temporary password. They must change it on first login. Share
                  the credentials securely.
                </p>

                <button
                  type="button"
                  onClick={handleDownloadCredentials}
                  className="mt-3 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
                >
                  Download Credentials (CSV)
                </button>
              </div>
            )}

            {result.failed_count > 0 && (
              <div className="mt-5">
                <p className="text-sm font-semibold text-slate-800">
                  Skipped rows (fix these in your file and upload again)
                </p>

                <div className="mt-3 max-h-64 overflow-auto rounded-lg border border-slate-200">
                  <table className="w-full text-left text-sm">
                    <thead className="sticky top-0 bg-slate-50 text-slate-600">
                      <tr>
                        <th className="px-3 py-2">Row</th>
                        <th className="px-3 py-2">Student ID</th>
                        <th className="px-3 py-2">Reason</th>
                      </tr>
                    </thead>

                    <tbody>
                      {result.failed.map((item) => (
                        <tr
                          key={`${item.row}-${item.student_id}`}
                          className="border-t border-slate-100"
                        >
                          <td className="px-3 py-2">{item.row}</td>
                          <td className="px-3 py-2">{item.student_id || "-"}</td>
                          <td className="px-3 py-2 text-red-700">
                            {item.reason}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={handleClose}
                className="rounded-lg bg-slate-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-900"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default BulkUploadModal;
