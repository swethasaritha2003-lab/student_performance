// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import ChangePasswordModal from "../../components/common/ChangePasswordModal";

// const RECORDS_PER_PAGE = 10;

// function formatPredictionDate(date) {
//   if (!date) return "-";

//   const dateString =
//     typeof date === "string" &&
//     !/(Z|[+-]\d{2}:\d{2})$/i.test(date)
//       ? `${date}Z`
//       : date;

//   return new Date(dateString).toLocaleString("en-IN", {
//     timeZone: "Asia/Kolkata",
//     day: "2-digit",
//     month: "2-digit",
//     year: "numeric",
//     hour: "2-digit",
//     minute: "2-digit",
//     hour12: true,
//   });
// }

// function StudentDashboard() {
//   const [student, setStudent] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const [prediction, setPrediction] = useState(null);
//   const [predictionLoading, setPredictionLoading] = useState(true);
//   const [predictionError, setPredictionError] = useState("");

//   const [predictionHistory, setPredictionHistory] = useState([]);
//   const [historyLoading, setHistoryLoading] = useState(true);
//   const [historyError, setHistoryError] = useState("");
//   const [currentPage, setCurrentPage] = useState(1);

//   const [showProfileMenu, setShowProfileMenu] = useState(false);
//   const [showChangePassword, setShowChangePassword] = useState(false);

//   const navigate = useNavigate();

//   const token = localStorage.getItem("access_token");

//   useEffect(() => {
//     const fetchStudentProfile = async () => {
//       try {
//         const response = await fetch(
//           "http://127.0.0.1:8000/auth/me/student",
//           {
//             headers: {
//               Authorization: `Bearer ${token}`,
//             },
//           }
//         );

//         if (!response.ok) {
//           throw new Error("Unable to load student profile");
//         }

//         const data = await response.json();
//         setStudent(data);
//       } catch (err) {
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchStudentProfile();
//   }, []);

//   // Fetch latest prediction
//   useEffect(() => {
//     const fetchStudentPrediction = async () => {
//       try {
//         const response = await fetch(
//           "http://127.0.0.1:8000/auth/me/student/prediction",
//           {
//             headers: {
//               Authorization: `Bearer ${token}`,
//             },
//           }
//         );

//         const data = await response.json();

//         if (!response.ok) {
//           throw new Error(data.detail || "Unable to load prediction");
//         }

//         setPrediction(data.prediction);
//       } catch (err) {
//         setPredictionError(err.message);
//       } finally {
//         setPredictionLoading(false);
//       }
//     };

//     fetchStudentPrediction();
//   }, []);

//   // Fetch complete prediction history
//   useEffect(() => {
//     const fetchPredictionHistory = async () => {
//       try {
//         const response = await fetch(
//           "http://127.0.0.1:8000/auth/me/student/prediction-history",
//           {
//             headers: {
//               Authorization: `Bearer ${token}`,
//             },
//           }
//         );

//         const data = await response.json();

//         if (!response.ok) {
//           throw new Error(
//             data.detail || "Unable to load prediction history"
//           );
//         }

//         setPredictionHistory(data.predictions || []);
//       } catch (err) {
//         setHistoryError(err.message);
//       } finally {
//         setHistoryLoading(false);
//       }
//     };

//     fetchPredictionHistory();
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem("access_token");
//     localStorage.removeItem("user_role");
//     localStorage.removeItem("user_name");
//     navigate("/login");
//   };

//   // Pagination calculations
//   const totalPages = Math.max(
//     1,
//     Math.ceil(predictionHistory.length / RECORDS_PER_PAGE)
//   );

//   const startIndex = (currentPage - 1) * RECORDS_PER_PAGE;

//   const paginatedPredictions = predictionHistory.slice(
//     startIndex,
//     startIndex + RECORDS_PER_PAGE
//   );

//   const handlePreviousPage = () => {
//     setCurrentPage((prev) => Math.max(prev - 1, 1));
//   };

//   const handleNextPage = () => {
//     setCurrentPage((prev) => Math.min(prev + 1, totalPages));
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         Loading student dashboard...
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="min-h-screen flex flex-col items-center justify-center gap-4">
//         <p className="text-red-600">{error}</p>

//         <button
//           onClick={handleLogout}
//           className="bg-blue-600 text-white px-5 py-2 rounded-lg"
//         >
//           Back to Login
//         </button>
//       </div>
//     );
//   }

//   if (!student) return null;

//   const details = [
//     { label: "Student ID", value: student.student_id },
//     { label: "Email", value: student.email },
//     { label: "Class", value: student.class_name },
//     { label: "Section", value: student.section },
//   ];

//   const performance = [
//     {
//       label: "Study Hours",
//       value: `${student.study_hours ?? "-"} hrs`,
//     },
//     {
//       label: "Attendance",
//       value: `${student.attendance ?? "-"}%`,
//     },
//     {
//       label: "Previous Marks",
//       value: `${student.previous_marks ?? "-"}%`,
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-slate-50">

//       {/* Header */}
//       <header className="bg-white border-b px-6 py-4 flex justify-between items-center">

//         <div>
//           <h1 className="text-xl font-bold text-slate-800">
//             Student Portal
//           </h1>
//           <p className="text-sm text-slate-500">
//             Academic Performance Dashboard
//           </p>
//         </div>

//         <div className="flex items-center gap-3">

//           <button
//             onClick={() => navigate("/student-prediction-history")}
//             className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg"
//           >
//             View Prediction History
//           </button>

//           {/* Profile Dropdown */}
//           <div className="relative">

//             <button
//               onClick={() => setShowProfileMenu(!showProfileMenu)}
//               className="flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 font-medium text-slate-700 hover:bg-slate-50"
//             >
//               <span>👤</span>
//               Profile
//             </button>

//             {showProfileMenu && (
//               <div className="absolute right-0 top-full z-40 mt-2 w-52 rounded-xl border border-slate-200 bg-white py-2 shadow-lg">

//                 <div className="border-b px-4 py-3">
//                   <p className="font-semibold text-slate-800">
//                     {student.full_name}
//                   </p>
//                   <p className="truncate text-xs text-slate-500">
//                     {student.email}
//                   </p>
//                 </div>

//                 <button
//                   onClick={() => {
//                     setShowChangePassword(true);
//                     setShowProfileMenu(false);
//                   }}
//                   className="w-full px-4 py-3 text-left text-sm text-slate-700 hover:bg-slate-50"
//                 >
//                   🔒 Change Password
//                 </button>

//               </div>
//             )}
//           </div>

//           <button
//             onClick={handleLogout}
//             className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg"
//           >
//             Logout
//           </button>

//         </div>
//       </header>

//       <main className="max-w-6xl mx-auto p-6 space-y-6">

//         {/* Welcome */}
//         <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl p-8">
//           <p className="text-blue-100">Welcome back,</p>

//           <h2 className="text-3xl font-bold mt-2">
//             {student.full_name}
//           </h2>

//           <p className="mt-2 text-blue-100">
//             Here's your academic overview.
//           </p>
//         </section>

//         {/* Student Information */}
//         <section>
//           <h2 className="text-xl font-bold text-slate-800 mb-4">
//             Student Information
//           </h2>

//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//             {details.map((item) => (
//               <div
//                 key={item.label}
//                 className="bg-white rounded-xl p-5 shadow-sm border"
//               >
//                 <p className="text-sm text-slate-500">
//                   {item.label}
//                 </p>

//                 <p className="text-lg font-semibold text-slate-800 mt-2 break-words">
//                   {item.value ?? "-"}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </section>

//         {/* Academic Performance */}
//         <section>
//           <h2 className="text-xl font-bold text-slate-800 mb-4">
//             Academic Performance
//           </h2>

//           <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//             {performance.map((item) => (
//               <div
//                 key={item.label}
//                 className="bg-white rounded-xl p-6 shadow-sm border"
//               >
//                 <p className="text-sm text-slate-500">
//                   {item.label}
//                 </p>

//                 <p className="text-3xl font-bold text-blue-600 mt-3">
//                   {item.value}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </section>

//         {/* Latest Teacher Generated Prediction */}
//         <section className="bg-white rounded-2xl p-6 shadow-sm border">

//           <div className="mb-6">
//             <h2 className="text-xl font-bold text-slate-800">
//               My Performance Prediction
//             </h2>

//             <p className="text-sm text-slate-500 mt-1">
//               Latest prediction generated by your teacher.
//             </p>
//           </div>

//           {predictionLoading ? (
//             <p className="text-slate-500">
//               Loading prediction...
//             </p>
//           ) : predictionError ? (
//             <p className="text-red-600">{predictionError}</p>
//           ) : !prediction ? (
//             <div className="bg-slate-50 rounded-xl p-6 text-center">
//               <p className="text-slate-600 font-medium">
//                 No prediction available yet.
//               </p>

//               <p className="text-sm text-slate-500 mt-2">
//                 Your teacher has not generated a prediction yet.
//               </p>
//             </div>
//           ) : (
//             <>
//               <div className="bg-slate-50 rounded-xl p-5 mb-5">
//                 <p className="text-sm text-slate-500">
//                   Predicted Result
//                 </p>

//                 <p
//                   className={`text-3xl font-bold mt-2 ${
//                     prediction.predicted_result === "Pass"
//                       ? "text-green-600"
//                       : "text-red-600"
//                   }`}
//                 >
//                   {prediction.predicted_result}
//                 </p>
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
//                 {[
//                   {
//                     label: "Student ID",
//                     value: prediction.student_id,
//                   },
//                   {
//                     label: "Teacher Name",
//                     value: prediction.teacher_name,
//                   },
//                   {
//                     label: "Study Hours",
//                     value: `${prediction.study_hours ?? "-"} hrs`,
//                   },
//                   {
//                     label: "Attendance",
//                     value: `${prediction.attendance ?? "-"}%`,
//                   },
//                   {
//                     label: "Previous Marks",
//                     value: `${prediction.previous_marks ?? "-"}%`,
//                   },
//                   {
//                     label: "Prediction Date",
//                     value: formatPredictionDate(
//                       prediction.prediction_date
//                     ),
//                   },
//                 ].map((item) => (
//                   <div
//                     key={item.label}
//                     className="border rounded-xl p-4"
//                   >
//                     <p className="text-sm text-slate-500">
//                       {item.label}
//                     </p>

//                     <p className="font-semibold text-slate-800 mt-2">
//                       {item.value ?? "-"}
//                     </p>
//                   </div>
//                 ))}
//               </div>
//             </>
//           )}
//         </section>

//         {/* Complete Prediction History */}
//         <section className="bg-white rounded-2xl p-6 shadow-sm border">

//           <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
//             <div>
//               <h2 className="text-xl font-bold text-slate-800">
//                 My Prediction History
//               </h2>

//               <p className="text-sm text-slate-500 mt-1">
//                 All predictions generated by your teachers.
//               </p>
//             </div>

//             <div className="bg-indigo-50 text-indigo-700 px-4 py-2 rounded-lg text-sm font-semibold">
//               Total Records: {predictionHistory.length}
//             </div>
//           </div>

//           {historyLoading ? (
//             <p className="text-slate-500 py-6 text-center">
//               Loading prediction history...
//             </p>
//           ) : historyError ? (
//             <p className="text-red-600 py-6 text-center">
//               {historyError}
//             </p>
//           ) : predictionHistory.length === 0 ? (
//             <div className="bg-slate-50 rounded-xl p-8 text-center">
//               <p className="font-medium text-slate-600">
//                 No prediction history available.
//               </p>

//               <p className="text-sm text-slate-500 mt-2">
//                 Your prediction records will appear here once your teacher generates them.
//               </p>
//             </div>
//           ) : (
//             <>
//               <div className="overflow-x-auto">
//                 <table className="w-full text-sm text-left">
//                   <thead className="bg-slate-100 text-slate-600">
//                     <tr>
//                       <th className="px-4 py-3">S.No</th>
//                       <th className="px-4 py-3">Study Hours</th>
//                       <th className="px-4 py-3">Attendance</th>
//                       <th className="px-4 py-3">Previous Marks</th>
//                       <th className="px-4 py-3">Prediction</th>
//                       <th className="px-4 py-3">Generated By</th>
//                       <th className="px-4 py-3">Date</th>
//                     </tr>
//                   </thead>

//                   <tbody className="divide-y divide-slate-100">
//                     {paginatedPredictions.map((item, index) => (
//                       <tr
//                         key={`${item.student_id}-${item.prediction_date}-${index}`}
//                         className="hover:bg-slate-50"
//                       >
//                         <td className="px-4 py-4">
//                           {startIndex + index + 1}
//                         </td>

//                         <td className="px-4 py-4">
//                           {item.study_hours ?? "-"} hrs
//                         </td>

//                         <td className="px-4 py-4">
//                           {item.attendance ?? "-"}%
//                         </td>

//                         <td className="px-4 py-4">
//                           {item.previous_marks ?? "-"}%
//                         </td>

//                         <td className="px-4 py-4">
//                           <span
//                             className={`px-3 py-1 rounded-full text-xs font-semibold ${
//                               item.predicted_result === "Pass"
//                                 ? "bg-green-100 text-green-700"
//                                 : "bg-red-100 text-red-700"
//                             }`}
//                           >
//                             {item.predicted_result ?? "-"}
//                           </span>
//                         </td>

//                         <td className="px-4 py-4">
//                           {item.teacher_name ?? "-"}
//                         </td>

//                         <td className="px-4 py-4 whitespace-nowrap">
//                           {formatPredictionDate(item.prediction_date)}
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>

//               {/* Pagination */}
//               <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6 border-t pt-5">

//                 <p className="text-sm text-slate-500">
//                   Showing{" "}
//                   {startIndex + 1} to{" "}
//                   {Math.min(
//                     startIndex + RECORDS_PER_PAGE,
//                     predictionHistory.length
//                   )}{" "}
//                   of {predictionHistory.length} records
//                 </p>

//                 <div className="flex items-center gap-3">

//                   <button
//                     onClick={handlePreviousPage}
//                     disabled={currentPage === 1}
//                     className="px-4 py-2 rounded-lg border text-sm font-medium disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50"
//                   >
//                     Previous
//                   </button>

//                   <span className="text-sm font-semibold text-slate-700">
//                     Page {currentPage} of {totalPages}
//                   </span>

//                   <button
//                     onClick={handleNextPage}
//                     disabled={currentPage === totalPages}
//                     className="px-4 py-2 rounded-lg border text-sm font-medium disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50"
//                   >
//                     Next
//                   </button>

//                 </div>
//               </div>
//             </>
//           )}
//         </section>

//       </main>

//       {showChangePassword && (
//         <ChangePasswordModal
//           onClose={() => setShowChangePassword(false)}
//         />
//       )}

//     </div>
//   );
// }

// export default StudentDashboard;



import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ChangePasswordModal from "../../components/common/ChangePasswordModal";
import RiskBadge from "../../components/common/RiskBadge";

const RECORDS_PER_PAGE = 10;

function formatPredictionDate(date) {
  if (!date) return "-";

  const dateString =
    typeof date === "string" &&
    !/(Z|[+-]\d{2}:\d{2})$/i.test(date)
      ? `${date}Z`
      : date;

  return new Date(dateString).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

function StudentDashboard() {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [prediction, setPrediction] = useState(null);
  const [predictionLoading, setPredictionLoading] = useState(true);
  const [predictionError, setPredictionError] = useState("");

  const [predictionHistory, setPredictionHistory] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [historyError, setHistoryError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showChangePassword, setShowChangePassword] = useState(false);

  const navigate = useNavigate();

  const token = localStorage.getItem("access_token");

  useEffect(() => {
    const fetchStudentProfile = async () => {
      try {
        const response = await fetch(
          "http://127.0.0.1:8000/auth/me/student",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Unable to load student profile");
        }

        const data = await response.json();
        setStudent(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStudentProfile();
  }, []);

  // Fetch latest prediction
  useEffect(() => {
    const fetchStudentPrediction = async () => {
      try {
        const response = await fetch(
          "http://127.0.0.1:8000/auth/me/student/prediction",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.detail || "Unable to load prediction");
        }

        setPrediction(data.prediction);
      } catch (err) {
        setPredictionError(err.message);
      } finally {
        setPredictionLoading(false);
      }
    };

    fetchStudentPrediction();
  }, []);

  // Fetch complete prediction history
  useEffect(() => {
    const fetchPredictionHistory = async () => {
      try {
        const response = await fetch(
          "http://127.0.0.1:8000/auth/me/student/prediction-history",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.detail || "Unable to load prediction history"
          );
        }

        setPredictionHistory(data.predictions || []);
      } catch (err) {
        setHistoryError(err.message);
      } finally {
        setHistoryLoading(false);
      }
    };

    fetchPredictionHistory();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("user_role");
    localStorage.removeItem("user_name");
    navigate("/login");
  };

  // Pagination calculations
  const totalPages = Math.max(
    1,
    Math.ceil(predictionHistory.length / RECORDS_PER_PAGE)
  );

  const startIndex = (currentPage - 1) * RECORDS_PER_PAGE;

  const paginatedPredictions = predictionHistory.slice(
    startIndex,
    startIndex + RECORDS_PER_PAGE
  );

  const handlePreviousPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading student dashboard...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-red-600">{error}</p>

        <button
          onClick={handleLogout}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg"
        >
          Back to Login
        </button>
      </div>
    );
  }

  if (!student) return null;

  const details = [
    { label: "Student ID", value: student.student_id },
    { label: "Email", value: student.email },
    { label: "Class", value: student.class_name },
    { label: "Section", value: student.section },
  ];

  const performance = [
    {
      label: "Study Hours",
      value: `${student.study_hours ?? "-"} hrs`,
    },
    {
      label: "Attendance",
      value: `${student.attendance ?? "-"}%`,
    },
    {
      label: "Previous Marks",
      value: `${student.previous_marks ?? "-"}%`,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Header */}
      <header className="bg-white border-b px-6 py-4 flex justify-between items-center">

        <div>
          <h1 className="text-xl font-bold text-slate-800">
            Student Portal
          </h1>
          <p className="text-sm text-slate-500">
            Academic Performance Dashboard
          </p>
        </div>

        <div className="flex items-center gap-3">

          <button
            onClick={() => navigate("/student-prediction-history")}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg"
          >
            View Prediction History
          </button>

          {/* Profile Dropdown */}
          <div className="relative">

            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 font-medium text-slate-700 hover:bg-slate-50"
            >
              <span>👤</span>
              Profile
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 top-full z-40 mt-2 w-52 rounded-xl border border-slate-200 bg-white py-2 shadow-lg">

                <div className="border-b px-4 py-3">
                  <p className="font-semibold text-slate-800">
                    {student.full_name}
                  </p>
                  <p className="truncate text-xs text-slate-500">
                    {student.email}
                  </p>
                </div>

                <button
                  onClick={() => {
                    setShowChangePassword(true);
                    setShowProfileMenu(false);
                  }}
                  className="w-full px-4 py-3 text-left text-sm text-slate-700 hover:bg-slate-50"
                >
                  🔒 Change Password
                </button>

              </div>
            )}
          </div>

          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg"
          >
            Logout
          </button>

        </div>
      </header>

      <main className="max-w-6xl mx-auto p-6 space-y-6">

        {/* Welcome */}
        <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl p-8">
          <p className="text-blue-100">Welcome back,</p>

          <h2 className="text-3xl font-bold mt-2">
            {student.full_name}
          </h2>

          <p className="mt-2 text-blue-100">
            Here's your academic overview.
          </p>
        </section>

        {/* Student Information */}
        <section>
          <h2 className="text-xl font-bold text-slate-800 mb-4">
            Student Information
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {details.map((item) => (
              <div
                key={item.label}
                className="bg-white rounded-xl p-5 shadow-sm border"
              >
                <p className="text-sm text-slate-500">
                  {item.label}
                </p>

                <p className="text-lg font-semibold text-slate-800 mt-2 break-words">
                  {item.value ?? "-"}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Academic Performance */}
        <section>
          <h2 className="text-xl font-bold text-slate-800 mb-4">
            Academic Performance
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {performance.map((item) => (
              <div
                key={item.label}
                className="bg-white rounded-xl p-6 shadow-sm border"
              >
                <p className="text-sm text-slate-500">
                  {item.label}
                </p>

                <p className="text-3xl font-bold text-blue-600 mt-3">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Latest Teacher Generated Prediction */}
        <section className="bg-white rounded-2xl p-6 shadow-sm border">

          <div className="mb-6">
            <h2 className="text-xl font-bold text-slate-800">
              My Performance Prediction
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Latest prediction generated by your teacher.
            </p>
          </div>

          {predictionLoading ? (
            <p className="text-slate-500">
              Loading prediction...
            </p>
          ) : predictionError ? (
            <p className="text-red-600">{predictionError}</p>
          ) : !prediction ? (
            <div className="bg-slate-50 rounded-xl p-6 text-center">
              <p className="text-slate-600 font-medium">
                No prediction available yet.
              </p>

              <p className="text-sm text-slate-500 mt-2">
                Your teacher has not generated a prediction yet.
              </p>
            </div>
          ) : (
            <>
              <div className="bg-slate-50 rounded-xl p-5 mb-5">
                <p className="text-sm text-slate-500">
                  Predicted Result
                </p>

                <p
                  className={`text-3xl font-bold mt-2 ${
                    prediction.predicted_result === "Pass"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {prediction.predicted_result}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  {
                    label: "Student ID",
                    value: prediction.student_id,
                  },
                  {
                    label: "Teacher Name",
                    value: prediction.teacher_name,
                  },
                  {
                    label: "Study Hours",
                    value: `${prediction.study_hours ?? "-"} hrs`,
                  },
                  {
                    label: "Attendance",
                    value: `${prediction.attendance ?? "-"}%`,
                  },
                  {
                    label: "Previous Marks",
                    value: `${prediction.previous_marks ?? "-"}%`,
                  },
                  {
                    label: "Confidence",
                    value:
                      prediction.confidence != null
                        ? `${prediction.confidence}%`
                        : "-",
                  },
                  {
                    label: "Risk Level",
                    value: <RiskBadge level={prediction.risk_level} />,
                  },
                  {
                    label: "Prediction Date",
                    value: formatPredictionDate(
                      prediction.prediction_date
                    ),
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="border rounded-xl p-4"
                  >
                    <p className="text-sm text-slate-500">
                      {item.label}
                    </p>

                    <p className="font-semibold text-slate-800 mt-2">
                      {item.value ?? "-"}
                    </p>
                  </div>
                ))}
              </div>
            </>
          )}
        </section>

        {/* Complete Prediction History */}
        <section className="bg-white rounded-2xl p-6 shadow-sm border">

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
            <div>
              <h2 className="text-xl font-bold text-slate-800">
                My Prediction History
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                All predictions generated by your teachers.
              </p>
            </div>

            <div className="bg-indigo-50 text-indigo-700 px-4 py-2 rounded-lg text-sm font-semibold">
              Total Records: {predictionHistory.length}
            </div>
          </div>

          {historyLoading ? (
            <p className="text-slate-500 py-6 text-center">
              Loading prediction history...
            </p>
          ) : historyError ? (
            <p className="text-red-600 py-6 text-center">
              {historyError}
            </p>
          ) : predictionHistory.length === 0 ? (
            <div className="bg-slate-50 rounded-xl p-8 text-center">
              <p className="font-medium text-slate-600">
                No prediction history available.
              </p>

              <p className="text-sm text-slate-500 mt-2">
                Your prediction records will appear here once your teacher generates them.
              </p>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-100 text-slate-600">
                    <tr>
                      <th className="px-4 py-3">S.No</th>
                      <th className="px-4 py-3">Study Hours</th>
                      <th className="px-4 py-3">Attendance</th>
                      <th className="px-4 py-3">Previous Marks</th>
                      <th className="px-4 py-3">Prediction</th>
                      <th className="px-4 py-3">Confidence</th>
                      <th className="px-4 py-3">Risk Level</th>
                      <th className="px-4 py-3">Generated By</th>
                      <th className="px-4 py-3">Date</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {paginatedPredictions.map((item, index) => (
                      <tr
                        key={`${item.student_id}-${item.prediction_date}-${index}`}
                        className="hover:bg-slate-50"
                      >
                        <td className="px-4 py-4">
                          {startIndex + index + 1}
                        </td>

                        <td className="px-4 py-4">
                          {item.study_hours ?? "-"} hrs
                        </td>

                        <td className="px-4 py-4">
                          {item.attendance ?? "-"}%
                        </td>

                        <td className="px-4 py-4">
                          {item.previous_marks ?? "-"}%
                        </td>

                        <td className="px-4 py-4">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              item.predicted_result === "Pass"
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-700"
                            }`}
                          >
                            {item.predicted_result ?? "-"}
                          </span>
                        </td>

                        <td className="px-4 py-4">
                          {item.confidence != null ? `${item.confidence}%` : "-"}
                        </td>

                        <td className="px-4 py-4">
                          <RiskBadge level={item.risk_level} />
                        </td>

                        <td className="px-4 py-4">
                          {item.teacher_name ?? "-"}
                        </td>

                        <td className="px-4 py-4 whitespace-nowrap">
                          {formatPredictionDate(item.prediction_date)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6 border-t pt-5">

                <p className="text-sm text-slate-500">
                  Showing{" "}
                  {startIndex + 1} to{" "}
                  {Math.min(
                    startIndex + RECORDS_PER_PAGE,
                    predictionHistory.length
                  )}{" "}
                  of {predictionHistory.length} records
                </p>

                <div className="flex items-center gap-3">

                  <button
                    onClick={handlePreviousPage}
                    disabled={currentPage === 1}
                    className="px-4 py-2 rounded-lg border text-sm font-medium disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50"
                  >
                    Previous
                  </button>

                  <span className="text-sm font-semibold text-slate-700">
                    Page {currentPage} of {totalPages}
                  </span>

                  <button
                    onClick={handleNextPage}
                    disabled={currentPage === totalPages}
                    className="px-4 py-2 rounded-lg border text-sm font-medium disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50"
                  >
                    Next
                  </button>

                </div>
              </div>
            </>
          )}
        </section>

      </main>

      {showChangePassword && (
        <ChangePasswordModal
          onClose={() => setShowChangePassword(false)}
        />
      )}

    </div>
  );
}

export default StudentDashboard;
