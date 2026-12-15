import { useState } from "react";
import { toCsv, downloadTextFile } from "../../utils/csv";
import { readTeacherFile } from "../../utils/readStudentFile";

const API_URL = "http://127.0.0.1:8000";
const MAX_ROWS = 500;
const MAX_FILE_SIZE = 1024 * 1024; // 1 MB

const TEMPLATE_ROWS = [
  [
    "teacher_id",
    "full_name",
    "email",
    "phone",
    "department",
    "subject",
    "qualification",
  ],
  [
    "TCH101",
    "Priya N",
    "priya@example.com",
    "9876543210",
    "Science",
    "Physics",
    "M.Sc B.Ed",
  ],
  [
    "TCH102",
    "Ramesh K",
    "ramesh@example.com",
    "9876501234",
    "Mathematics",
    "Algebra",
    "M.Sc B.Ed",
  ],
];

function TeacherBulkUploadModal({ isOpen, onClose, onUploaded }) {
  const [fileName, setFileName] = useState("");
  const [teachers, setTeachers] = useState([]);
  const [fileError, setFileError] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [result, setResult] = useState(null);

  if (!isOpen) return null;

  const resetState = () => {
    setFileName("");
    setTeachers([]);
    setFileError("");
    setUploadError("");
    setResult(null);
  };

  const handleClose = () => {
    if (uploading) return;

    // Refresh the teacher list if anything was added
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
    setTeachers([]);
    setFileName("");

    if (!file) return;

    if (file.size > MAX_FILE_SIZE) {
      setFileError("File is too large. Maximum size is 1 MB.");
      return;
    }

    try {
      // Reads both .csv and .xlsx files
      const parsed = await readTeacherFile(file);

      if (parsed.missingColumns.length > 0) {
        setFileError(
          `Missing column(s): ${parsed.missingColumns.join(", ")}. Download the template to see the required format.`
        );
        return;
      }

      if (parsed.teachers.length === 0) {
        setFileError("The file has no teacher rows.");
        return;
      }

      if (parsed.teachers.length > MAX_ROWS) {
        setFileError(
          `The file has ${parsed.teachers.length} rows. You can upload up to ${MAX_ROWS} teachers at a time.`
        );
        return;
      }

      setFileName(file.name);
      setTeachers(parsed.teachers);
    } catch (err) {
      setFileError(err.message || "Unable to read the file.");
    }
  };

  const handleUpload = async () => {
    setUploading(true);
    setUploadError("");

    try {
      const response = await fetch(`${API_URL}/teachers/bulk`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
        body: JSON.stringify({ teachers }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          typeof data.detail === "string"
            ? data.detail
            : "Unable to upload teachers."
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
    downloadTextFile("teachers_template.csv", toCsv(TEMPLATE_ROWS));
  };

  const handleDownloadCredentials = () => {
    const rows = [
      ["teacher_id", "full_name", "email", "temporary_password"],
      ...result.added.map((t) => [
        t.teacher_id,
        t.full_name,
        t.email,
        t.temporary_password,
      ]),
    ];

    downloadTextFile("teacher_login_credentials.csv", toCsv(rows));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Bulk Upload Teachers
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Upload a CSV file to add many teachers at once. A login account is
              created for every teacher.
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
                teacher_id, full_name, email, phone, department, subject,
                qualification
              </p>
              <p className="mt-2">
                Upload an Excel (<strong>.xlsx</strong>) or{" "}
                <strong>.csv</strong> file. Maximum {MAX_ROWS} teachers per file.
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
                htmlFor="bulk-teacher-file"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Select Excel or CSV file
              </label>

              <input
                id="bulk-teacher-file"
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

            {teachers.length > 0 && (
              <div className="mt-5">
                <p className="text-sm font-semibold text-slate-800">
                  {fileName}: {teachers.length} teacher(s) ready to upload
                </p>

                <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 text-slate-600">
                      <tr>
                        <th className="px-3 py-2">Teacher ID</th>
                        <th className="px-3 py-2">Name</th>
                        <th className="px-3 py-2">Email</th>
                        <th className="px-3 py-2">Phone</th>
                        <th className="px-3 py-2">Department</th>
                        <th className="px-3 py-2">Subject</th>
                        <th className="px-3 py-2">Qualification</th>
                      </tr>
                    </thead>

                    <tbody>
                      {teachers.slice(0, 5).map((teacher, index) => (
                        <tr key={index} className="border-t border-slate-100">
                          <td className="px-3 py-2">{teacher.teacher_id}</td>
                          <td className="px-3 py-2">{teacher.full_name}</td>
                          <td className="px-3 py-2">{teacher.email}</td>
                          <td className="px-3 py-2">{teacher.phone}</td>
                          <td className="px-3 py-2">{teacher.department}</td>
                          <td className="px-3 py-2">{teacher.subject}</td>
                          <td className="px-3 py-2">{teacher.qualification}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {teachers.length > 5 && (
                  <p className="mt-2 text-xs text-slate-500">
                    Showing the first 5 of {teachers.length} rows.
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
                disabled={uploading || teachers.length === 0}
                className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
              >
                {uploading
                  ? "Uploading..."
                  : `Upload ${teachers.length || ""} Teachers`.trim()}
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: result */}
        {result && (
          <div className="mt-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-green-200 bg-green-50 p-4">
                <p className="text-sm text-green-700">Teachers added</p>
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
                  Every new teacher can log in with their email and the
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
                        <th className="px-3 py-2">Teacher ID</th>
                        <th className="px-3 py-2">Reason</th>
                      </tr>
                    </thead>

                    <tbody>
                      {result.failed.map((item) => (
                        <tr
                          key={`${item.row}-${item.teacher_id}`}
                          className="border-t border-slate-100"
                        >
                          <td className="px-3 py-2">{item.row}</td>
                          <td className="px-3 py-2">{item.teacher_id || "-"}</td>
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

export default TeacherBulkUploadModal;