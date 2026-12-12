
// // import { useEffect, useState } from "react";
// // import { useNavigate } from "react-router-dom";
// // import ChangePasswordModal from "../../components/common/ChangePasswordModal";

// // function TeacherDashboard() {
// //   const [teacher, setTeacher] = useState(null);
// //   const [assignments, setAssignments] = useState([]);
// //   const [students, setStudents] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");
// //   const [showProfileMenu, setShowProfileMenu] = useState(false);
// // const [showChangePassword, setShowChangePassword] = useState(false);

// //   const navigate = useNavigate();

// //   useEffect(() => {
// //     const fetchTeacherDashboard = async () => {
// //       try {
// //         const token = localStorage.getItem("access_token");

// //         const response = await fetch(
// //           "http://127.0.0.1:8000/auth/me/teacher",
// //           {
// //             headers: {
// //               Authorization: `Bearer ${token}`,
// //             },
// //           }
// //         );

// //         const data = await response.json();

// //         if (!response.ok) {
// //           throw new Error(data.detail || "Unable to load dashboard");
// //         }

// //         setTeacher(data.teacher);
// //         setAssignments(data.assignments || []);
// //         setStudents(data.students || []);
// //       } catch (err) {
// //         setError(err.message);
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     fetchTeacherDashboard();
// //   }, []);

// //   const handleLogout = () => {
// //     localStorage.removeItem("access_token");
// //     localStorage.removeItem("user_role");
// //     localStorage.removeItem("user_name");
// //     navigate("/login");
// //   };

// //   if (loading) {
// //     return (
// //       <div className="min-h-screen flex items-center justify-center">
// //         Loading Teacher Dashboard...
// //       </div>
// //     );
// //   }
// //   if (error) {
// //   return (
// //     <div className="min-h-screen flex flex-col items-center justify-center gap-4">
// //       <p className="text-red-600">{error}</p>

// //       <button
// //         onClick={handleLogout}
// //         className="bg-blue-600 text-white px-5 py-2 rounded-lg"
// //       >
// //         Back to Login
// //       </button>
// //     </div>
// //   );
// // }

// //   if (!teacher) return null;

// //   const summaryCards = [
// //     {
// //       label: "Assigned Classes",
// //       value: assignments.length,
// //     },
// //     {
// //       label: "Total Students",
// //       value: students.length,
// //     },
// //     {
// //       label: "Assigned Subjects",
// //       value: new Set(assignments.map((item) => item.subject)).size,
// //     },
// //   ];

// //   return (
// //     <div className="min-h-screen bg-slate-50">
// //       {/* Header */}
// //       {/* <header className="bg-white border-b px-6 py-4 flex justify-between items-center">
// //         <div>
// //           <h1 className="text-xl font-bold text-slate-800">
// //             Teacher Portal
// //           </h1>
// //           <p className="text-sm text-slate-500">
// //             Academic Management Dashboard
// //           </p>
// //         </div>
// //         <div className="flex items-center gap-3">
// //             <button
// //               onClick={() => navigate("/teacher-prediction-history")}
// //               className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg"
// //             >
// //               View Prediction History
// //             </button>

// //             <button
// //               onClick={handleLogout}
// //               className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg"
// //             >
// //               Logout
// //             </button>
// //           </div>
// //       </header> */}

// //       {/* Header */}
// // <header className="bg-white border-b px-6 py-4 flex justify-between items-center">

// //   <div>
// //     <h1 className="text-xl font-bold text-slate-800">
// //       Teacher Portal
// //     </h1>
// //     <p className="text-sm text-slate-500">
// //       Academic Management Dashboard
// //     </p>
// //   </div>

// //   <div className="flex items-center gap-3">

// //     <button
// //       onClick={() => navigate("/teacher-prediction-history")}
// //       className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg"
// //     >
// //       View Prediction History
// //     </button>

// //     {/* Profile Dropdown */}
// //     <div className="relative">

// //       <button
// //         onClick={() => setShowProfileMenu(!showProfileMenu)}
// //         className="flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 font-medium text-slate-700 hover:bg-slate-50"
// //       >
// //         <span>👤</span>
// //         Profile
// //         {/* <span>⌄</span> */}
// //       </button>

// //       {showProfileMenu && (
// //         <div className="absolute right-0 top-full z-40 mt-2 w-52 rounded-xl border border-slate-200 bg-white py-2 shadow-lg">

// //           <div className="border-b px-4 py-3">
// //             <p className="font-semibold text-slate-800">
// //               {teacher.full_name}
// //             </p>
// //             <p className="truncate text-xs text-slate-500">
// //               {teacher.email}
// //             </p>
// //           </div>

// //           <button
// //             onClick={() => {
// //               setShowChangePassword(true);
// //               setShowProfileMenu(false);
// //             }}
// //             className="w-full px-4 py-3 text-left text-sm text-slate-700 hover:bg-slate-50"
// //           >
// //             🔒 Change Password
// //           </button>

// //         </div>
// //       )}

// //     </div>

// //     <button
// //       onClick={handleLogout}
// //       className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg"
// //     >
// //       Logout
// //     </button>

// //   </div>
// // </header>

// //       <main className="max-w-7xl mx-auto p-6 space-y-6">

// //         {/* Welcome Section */}
// //         <section className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-2xl p-8">
// //           <p className="text-blue-100">Welcome back,</p>

// //           <h2 className="text-3xl font-bold mt-2">
// //             {teacher.full_name}
// //           </h2>

// //           <p className="text-blue-100 mt-2">
// //             Manage your assigned classes and monitor student performance.
// //           </p>
// //         </section>

// //         {/* Teacher Information */}
// //         <section className="bg-white rounded-xl border p-6">
// //           <h2 className="text-xl font-bold text-slate-800 mb-5">
// //             Teacher Information
// //           </h2>

// //           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
// //             {[
// //               { label: "Teacher ID", value: teacher.teacher_id },
// //               { label: "Email", value: teacher.email },
// //               { label: "Phone", value: teacher.phone },
// //               { label: "Department", value: teacher.department },
// //               { label: "Subject", value: teacher.subject },
// //               { label: "Qualification", value: teacher.qualification },
// //             ].map((item) => (
// //               <div key={item.label}>
// //                 <p className="text-sm text-slate-500">{item.label}</p>
// //                 <p className="font-semibold text-slate-800 mt-1 break-words">
// //                   {item.value || "-"}
// //                 </p>
// //               </div>
// //             ))}
// //           </div>
// //         </section>

// //         {/* Summary Cards */}
// //         <section>
// //           <h2 className="text-xl font-bold text-slate-800 mb-4">
// //             Overview
// //           </h2>

// //           <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
// //             {summaryCards.map((item) => (
// //               <div
// //                 key={item.label}
// //                 className="bg-white rounded-xl border p-6 shadow-sm"
// //               >
// //                 <p className="text-sm text-slate-500">
// //                   {item.label}
// //                 </p>

// //                 <p className="text-3xl font-bold text-indigo-600 mt-3">
// //                   {item.value}
// //                 </p>
// //               </div>
// //             ))}
// //           </div>
// //         </section>

// //         {/* Assigned Classes */}
// //         <section>
// //           <h2 className="text-xl font-bold text-slate-800 mb-4">
// //             My Assigned Classes
// //           </h2>

// //           {assignments.length === 0 ? (
// //             <div className="bg-white rounded-xl border p-6 text-slate-500">
// //               No classes have been assigned yet.
// //             </div>
// //           ) : (
// //             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
// //               {assignments.map((item, index) => (
// //                 <div
// //                   key={item._id || index}
// //                   className="bg-white rounded-xl border p-6 shadow-sm"
// //                 >
// //                   <h3 className="text-lg font-bold text-slate-800">
// //                     Class {item.class_name}
// //                   </h3>

// //                   <p className="text-slate-500 mt-2">
// //                     Section: {item.section}
// //                   </p>

// //                   <p className="text-indigo-600 font-semibold mt-3">
// //                     Subject: {item.subject}
// //                   </p>
// //                 </div>
// //               ))}
// //             </div>
// //           )}
// //         </section>

// //         {/* Student List */}
// //         <section className="bg-white rounded-xl border shadow-sm overflow-hidden">
// //           <div className="p-6 border-b">
// //             <h2 className="text-xl font-bold text-slate-800">
// //               My Students
// //             </h2>

// //             <p className="text-sm text-slate-500 mt-1">
// //               Students from your assigned classes and sections.
// //             </p>
// //           </div>

// //           {students.length === 0 ? (
// //             <p className="p-6 text-slate-500">
// //               No students found in your assigned classes.
// //             </p>
// //           ) : (
// //             <div className="overflow-x-auto">
// //               <table className="w-full text-left">
// //                 <thead className="bg-slate-50 text-slate-600 text-sm">
// //                   <tr>
// //                     <th className="p-4">Student ID</th>
// //                     <th className="p-4">Name</th>
// //                     <th className="p-4">Class</th>
// //                     <th className="p-4">Section</th>
// //                     <th className="p-4">Attendance</th>
// //                     <th className="p-4">Previous Marks</th>
// //                     <th className="p-4">Action</th>
// //                   </tr>
// //                 </thead>

// //                 <tbody>
// //                   {students.map((student) => (
// //                     <tr
// //                       key={student.student_id}
// //                       className="border-t hover:bg-slate-50"
// //                     >
// //                       <td className="p-4 font-medium">
// //                         {student.student_id}
// //                       </td>

// //                       <td className="p-4">
// //                         {student.full_name}
// //                       </td>

// //                       <td className="p-4">
// //                         {student.class_name}
// //                       </td>

// //                       <td className="p-4">
// //                         {student.section}
// //                       </td>

// //                       <td className="p-4">
// //                         {student.attendance}%
// //                       </td>

// //                       <td className="p-4">
// //                         {student.previous_marks}%
// //                       </td>
// //                       <td className="p-4">
// //                         <button
// //                           onClick={() =>
// //                             navigate(`/teacher-prediction/${student.student_id}`)
// //                           }
// //                           className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
// //                         >
// //                           Generate Prediction
// //                         </button>
// //                       </td>
// //                     </tr>
// //                   ))}
// //                 </tbody>
// //               </table>
// //             </div>
// //           )}
// //         </section>

// //       </main>
// //       {showChangePassword && (
// //   <ChangePasswordModal
// //     onClose={() => setShowChangePassword(false)}
// //   />
// // )}
// //     </div>
// //   );
// // }

// // export default TeacherDashboard;




// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import ChangePasswordModal from "../../components/common/ChangePasswordModal";

// function TeacherDashboard() {
//   const [teacher, setTeacher] = useState(null);
//   const [assignments, setAssignments] = useState([]);
//   const [students, setStudents] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [showProfileMenu, setShowProfileMenu] = useState(false);
//   const [showChangePassword, setShowChangePassword] = useState(false);

//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchTeacherDashboard = async () => {
//       try {
//         const token = localStorage.getItem("access_token");

//         const response = await fetch(
//           "http://127.0.0.1:8000/auth/me/teacher",
//           {
//             headers: {
//               Authorization: `Bearer ${token}`,
//             },
//           }
//         );

//         const data = await response.json();

//         if (!response.ok) {
//           throw new Error(data.detail || "Unable to load dashboard");
//         }

//         setTeacher(data.teacher);
//         setAssignments(data.assignments || []);
//         setStudents(data.students || []);
//       } catch (err) {
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchTeacherDashboard();
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem("access_token");
//     localStorage.removeItem("user_role");
//     localStorage.removeItem("user_name");
//     navigate("/login");
//   };

//   const hasAcademicDetails = (student) =>
//     student.study_hours != null &&
//     student.attendance != null &&
//     student.previous_marks != null;

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         Loading Teacher Dashboard...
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

//   if (!teacher) return null;

//   const summaryCards = [
//     {
//       label: "Assigned Classes",
//       value: assignments.length,
//     },
//     {
//       label: "Total Students",
//       value: students.length,
//     },
//     {
//       label: "Assigned Subjects",
//       value: new Set(assignments.map((item) => item.subject)).size,
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-slate-50">
//       {/* Header */}
//       <header className="bg-white border-b px-6 py-4 flex justify-between items-center">
//         <div>
//           <h1 className="text-xl font-bold text-slate-800">
//             Teacher Portal
//           </h1>
//           <p className="text-sm text-slate-500">
//             Academic Management Dashboard
//           </p>
//         </div>

//         <div className="flex items-center gap-3">
//           <button
//             onClick={() => navigate("/teacher-prediction-history")}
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
//                     {teacher.full_name}
//                   </p>
//                   <p className="truncate text-xs text-slate-500">
//                     {teacher.email}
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

//       <main className="max-w-7xl mx-auto p-6 space-y-6">
//         {/* Welcome Section */}
//         <section className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-2xl p-8">
//           <p className="text-blue-100">Welcome back,</p>
//           <h2 className="text-3xl font-bold mt-2">
//             {teacher.full_name}
//           </h2>
//           <p className="text-blue-100 mt-2">
//             Manage your assigned classes and monitor student performance.
//           </p>
//         </section>

//         {/* Teacher Information */}
//         <section className="bg-white rounded-xl border p-6">
//           <h2 className="text-xl font-bold text-slate-800 mb-5">
//             Teacher Information
//           </h2>

//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
//             {[
//               { label: "Teacher ID", value: teacher.teacher_id },
//               { label: "Email", value: teacher.email },
//               { label: "Phone", value: teacher.phone },
//               { label: "Department", value: teacher.department },
//               { label: "Subject", value: teacher.subject },
//               { label: "Qualification", value: teacher.qualification },
//             ].map((item) => (
//               <div key={item.label}>
//                 <p className="text-sm text-slate-500">{item.label}</p>
//                 <p className="font-semibold text-slate-800 mt-1 break-words">
//                   {item.value || "-"}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </section>

//         {/* Summary Cards */}
//         <section>
//           <h2 className="text-xl font-bold text-slate-800 mb-4">
//             Overview
//           </h2>

//           <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
//             {summaryCards.map((item) => (
//               <div
//                 key={item.label}
//                 className="bg-white rounded-xl border p-6 shadow-sm"
//               >
//                 <p className="text-sm text-slate-500">{item.label}</p>
//                 <p className="text-3xl font-bold text-indigo-600 mt-3">
//                   {item.value}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </section>

//         {/* Assigned Classes */}
//         <section>
//           <h2 className="text-xl font-bold text-slate-800 mb-4">
//             My Assigned Classes
//           </h2>

//           {assignments.length === 0 ? (
//             <div className="bg-white rounded-xl border p-6 text-slate-500">
//               No classes have been assigned yet.
//             </div>
//           ) : (
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
//               {assignments.map((item, index) => (
//                 <div
//                   key={item._id || index}
//                   className="bg-white rounded-xl border p-6 shadow-sm"
//                 >
//                   <h3 className="text-lg font-bold text-slate-800">
//                     Class {item.class_name}
//                   </h3>
//                   <p className="text-slate-500 mt-2">
//                     Section: {item.section}
//                   </p>
//                   <p className="text-indigo-600 font-semibold mt-3">
//                     Subject: {item.subject}
//                   </p>
//                 </div>
//               ))}
//             </div>
//           )}
//         </section>

//         {/* Student List */}
//         <section className="bg-white rounded-xl border shadow-sm overflow-hidden">
//           <div className="p-6 border-b">
//             <h2 className="text-xl font-bold text-slate-800">
//               My Students
//             </h2>
//             <p className="text-sm text-slate-500 mt-1">
//               Manage academic details and predictions for your assigned students.
//             </p>
//           </div>

//           {students.length === 0 ? (
//             <p className="p-6 text-slate-500">
//               No students found in your assigned classes.
//             </p>
//           ) : (
//             <div className="overflow-x-auto">
//               <table className="w-full text-left">
//                 <thead className="bg-slate-50 text-slate-600 text-sm">
//                   <tr>
//                     <th className="p-4">Student ID</th>
//                     <th className="p-4">Name</th>
//                     <th className="p-4">Class</th>
//                     <th className="p-4">Section</th>
//                     <th className="p-4">Academic Details</th>
//                     <th className="p-4">Action</th>
//                   </tr>
//                 </thead>

//                 <tbody>
//                   {students.map((student) => {
//                     const academicDetailsSaved =
//                       hasAcademicDetails(student);

//                     return (
//                       <tr
//                         key={student.student_id}
//                         className="border-t hover:bg-slate-50"
//                       >
//                         <td className="p-4 font-medium">
//                           {student.student_id}
//                         </td>
//                         <td className="p-4">{student.full_name}</td>
//                         <td className="p-4">{student.class_name}</td>
//                         <td className="p-4">{student.section}</td>

//                         <td className="p-4">
//                           {academicDetailsSaved ? (
//                             <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
//                               Updated
//                             </span>
//                           ) : (
//                             <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
//                               Pending
//                             </span>
//                           )}
//                         </td>

//                         <td className="p-4">
//                           <div className="flex flex-wrap gap-2">
//                             <button
//                               onClick={() =>
//                                 navigate(
//                                   `/teacher-academic-details/${student.student_id}`
//                                 )
//                               }
//                               className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
//                             >
//                               Academic Details
//                             </button>

//                             <button
//                               onClick={() =>
//                                 navigate(
//                                   `/teacher-prediction/${student.student_id}`
//                                 )
//                               }
//                               disabled={!academicDetailsSaved}
//                               className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
//                             >
//                               Generate Prediction
//                             </button>
//                           </div>
//                         </td>
//                       </tr>
//                     );
//                   })}
//                 </tbody>
//               </table>
//             </div>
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

// export default TeacherDashboard;



import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ChangePasswordModal from "../../components/common/ChangePasswordModal";

const STUDENTS_PER_PAGE = 10;

function TeacherDashboard() {
  const [teacher, setTeacher] = useState(null);
  const [assignments, setAssignments] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchTeacherDashboard = async () => {
      try {
        const token = localStorage.getItem("access_token");

        const response = await fetch(
          "http://127.0.0.1:8000/auth/me/teacher",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.detail || "Unable to load dashboard");
        }

        setTeacher(data.teacher);
        setAssignments(data.assignments || []);
        setStudents(data.students || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTeacherDashboard();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("user_role");
    localStorage.removeItem("user_name");
    navigate("/login");
  };

  const hasAcademicDetails = (student) =>
    student.study_hours != null &&
    student.attendance != null &&
    student.previous_marks != null;

  // Student Pagination
  const totalPages = Math.ceil(students.length / STUDENTS_PER_PAGE);

  const startIndex = (currentPage - 1) * STUDENTS_PER_PAGE;

  const paginatedStudents = students.slice(
    startIndex,
    startIndex + STUDENTS_PER_PAGE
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
        Loading Teacher Dashboard...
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

  if (!teacher) return null;

  const summaryCards = [
    {
      label: "Assigned Classes",
      value: assignments.length,
    },
    {
      label: "Total Students",
      value: students.length,
    },
    {
      label: "Assigned Subjects",
      value: new Set(assignments.map((item) => item.subject)).size,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b px-6 py-4 flex justify-between items-center">
        <div>
          <h1 className="text-xl font-bold text-slate-800">
            Teacher Portal
          </h1>
          <p className="text-sm text-slate-500">
            Academic Management Dashboard
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/teacher-prediction-history")}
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
                    {teacher.full_name}
                  </p>
                  <p className="truncate text-xs text-slate-500">
                    {teacher.email}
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

      <main className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Welcome Section */}
        <section className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-2xl p-8">
          <p className="text-blue-100">Welcome back,</p>
          <h2 className="text-3xl font-bold mt-2">
            {teacher.full_name}
          </h2>
          <p className="text-blue-100 mt-2">
            Manage your assigned classes and monitor student performance.
          </p>
        </section>

        {/* Teacher Information */}
        <section className="bg-white rounded-xl border p-6">
          <h2 className="text-xl font-bold text-slate-800 mb-5">
            Teacher Information
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { label: "Teacher ID", value: teacher.teacher_id },
              { label: "Email", value: teacher.email },
              { label: "Phone", value: teacher.phone },
              { label: "Department", value: teacher.department },
              { label: "Subject", value: teacher.subject },
              { label: "Qualification", value: teacher.qualification },
            ].map((item) => (
              <div key={item.label}>
                <p className="text-sm text-slate-500">{item.label}</p>
                <p className="font-semibold text-slate-800 mt-1 break-words">
                  {item.value || "-"}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Summary Cards */}
        <section>
          <h2 className="text-xl font-bold text-slate-800 mb-4">
            Overview
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {summaryCards.map((item) => (
              <div
                key={item.label}
                className="bg-white rounded-xl border p-6 shadow-sm"
              >
                <p className="text-sm text-slate-500">{item.label}</p>
                <p className="text-3xl font-bold text-indigo-600 mt-3">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Assigned Classes */}
        <section>
          <h2 className="text-xl font-bold text-slate-800 mb-4">
            My Assigned Classes
          </h2>

          {assignments.length === 0 ? (
            <div className="bg-white rounded-xl border p-6 text-slate-500">
              No classes have been assigned yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {assignments.map((item, index) => (
                <div
                  key={item._id || index}
                  className="bg-white rounded-xl border p-6 shadow-sm"
                >
                  <h3 className="text-lg font-bold text-slate-800">
                    Class {item.class_name}
                  </h3>
                  <p className="text-slate-500 mt-2">
                    Section: {item.section}
                  </p>
                  <p className="text-indigo-600 font-semibold mt-3">
                    Subject: {item.subject}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Student List */}
        <section className="bg-white rounded-xl border shadow-sm overflow-hidden">
          <div className="p-6 border-b">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-slate-800">
                  My Students
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Manage academic details and predictions for your assigned students.
                </p>
              </div>

              <span className="bg-indigo-50 text-indigo-700 px-4 py-2 rounded-lg text-sm font-semibold">
                Total Students: {students.length}
              </span>
            </div>
          </div>

          {students.length === 0 ? (
            <p className="p-6 text-slate-500">
              No students found in your assigned classes.
            </p>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 text-slate-600 text-sm">
                    <tr>
                      <th className="p-4">Student ID</th>
                      <th className="p-4">Name</th>
                      <th className="p-4">Class</th>
                      <th className="p-4">Section</th>
                      <th className="p-4">Academic Details</th>
                      <th className="p-4">Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {paginatedStudents.map((student) => {
                      const academicDetailsSaved =
                        hasAcademicDetails(student);

                      return (
                        <tr
                          key={student.student_id}
                          className="border-t hover:bg-slate-50"
                        >
                          <td className="p-4 font-medium">
                            {student.student_id}
                          </td>
                          <td className="p-4">{student.full_name}</td>
                          <td className="p-4">{student.class_name}</td>
                          <td className="p-4">{student.section}</td>

                          <td className="p-4">
                            {academicDetailsSaved ? (
                              <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                                Updated
                              </span>
                            ) : (
                              <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
                                Pending
                              </span>
                            )}
                          </td>

                          <td className="p-4">
                            <div className="flex flex-wrap gap-2">
                              <button
                                onClick={() =>
                                  navigate(
                                    `/teacher-academic-details/${student.student_id}`
                                  )
                                }
                                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                              >
                                Academic Details
                              </button>

                              <button
                                onClick={() =>
                                  navigate(
                                    `/teacher-prediction/${student.student_id}`
                                  )
                                }
                                disabled={!academicDetailsSaved}
                                className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
                              >
                                Generate Prediction
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 border-t">
                <p className="text-sm text-slate-500">
                  Showing {startIndex + 1} to{" "}
                  {Math.min(
                    startIndex + STUDENTS_PER_PAGE,
                    students.length
                  )}{" "}
                  of {students.length} students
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

export default TeacherDashboard;
