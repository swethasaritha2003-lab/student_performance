
// // // import { useEffect, useState } from "react";
// // // import Navbar from "../../components/layout/Navbar";
// // // import Sidebar from "../../components/layout/Sidebar";
// // // import Footer from "../../components/layout/Footer";

// // // function PredictionHistory() {
// // //   const [predictions, setPredictions] = useState([]);
// // //   const [loading, setLoading] = useState(true);
// // //   const [error, setError] = useState("");

// // //   useEffect(() => {
// // //     const fetchPredictions = async () => {
// // //       try {
// // //         const response = await fetch(
// // //           "http://127.0.0.1:8000/predictions/"
// // //         );

// // //         if (!response.ok) {
// // //           throw new Error("Failed to fetch prediction history");
// // //         }

// // //         const data = await response.json();
// // //         setPredictions(data.predictions || []);
// // //       } catch (err) {
// // //         setError("Unable to load prediction history.");
// // //         console.error(err);
// // //       } finally {
// // //         setLoading(false);
// // //       }
// // //     };

// // //     fetchPredictions();
// // //   }, []);

// // //   return (
// // //     <div className="flex h-screen flex-col overflow-hidden bg-slate-100">

// // //       <div className="shrink-0">
// // //         <Navbar />
// // //       </div>

// // //       <div className="flex flex-1 min-h-0 overflow-hidden">

// // //         {/* Sidebar */}
// // //         <div className="hidden md:block h-full shrink-0">
// // //           <Sidebar />
// // //         </div>

// // //         {/* Main Content */}
// // //         <main className="flex-1 min-w-0 min-h-0 overflow-y-auto p-5 md:p-8">

// // //           {/* Page Heading */}
// // //           <div className="mb-8">
// // //             <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
// // //               Prediction History
// // //             </h2>

// // //             <p className="text-slate-500 mt-2">
// // //               View all previously generated student performance predictions.
// // //             </p>
// // //           </div>

// // //           {/* Summary Card */}
// // //           <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 mb-6">
// // //             <p className="text-sm text-slate-500">
// // //               Total Predictions
// // //             </p>

// // //             <h3 className="text-3xl font-bold text-slate-800 mt-2">
// // //               {predictions.length}
// // //             </h3>
// // //           </div>

// // //           {/* Prediction Table */}
// // //           <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">

// // //             <div className="p-6 border-b border-slate-200">
// // //               <h3 className="text-lg font-semibold text-slate-800">
// // //                 All Predictions
// // //               </h3>
// // //             </div>

// // //             {loading ? (
// // //               <p className="p-8 text-center text-slate-500">
// // //                 Loading prediction history...
// // //               </p>
// // //             ) : error ? (
// // //               <p className="p-8 text-center text-red-600">
// // //                 {error}
// // //               </p>
// // //             ) : predictions.length === 0 ? (
// // //               <p className="p-8 text-center text-slate-500">
// // //                 No predictions found.
// // //               </p>
// // //             ) : (
// // //               <div className="overflow-x-auto">
// // //                 <table className="w-full text-left">

// // //                   <thead className="bg-slate-50 text-slate-600 text-sm">
// // //                     <tr>
// // //                       <th className="p-4">Student ID</th>
// // //                       <th className="p-4">Student Name</th>
// // //                       <th className="p-4">Study Hours</th>
// // //                       <th className="p-4">Attendance</th>
// // //                       <th className="p-4">Previous Marks</th>
// // //                       <th className="p-4">Prediction</th>
// // //                       <th className="p-4">Date</th>
// // //                     </tr>
// // //                   </thead>

// // //                   <tbody className="divide-y divide-slate-100">
// // //                     {predictions.map((item) => (
// // //                       <tr key={item._id} className="hover:bg-slate-50">

// // //                         <td className="p-4 text-sm text-slate-700">
// // //                           {item.student_id || "Manual"}
// // //                         </td>

// // //                         <td className="p-4 text-sm text-slate-700">
// // //                           {item.student_name || "Manual Entry"}
// // //                         </td>

// // //                         <td className="p-4 text-sm text-slate-700">
// // //                           {item.study_hours}
// // //                         </td>

// // //                         <td className="p-4 text-sm text-slate-700">
// // //                           {item.attendance}%
// // //                         </td>

// // //                         <td className="p-4 text-sm text-slate-700">
// // //                           {item.previous_marks}
// // //                         </td>

// // //                         <td className="p-4">
// // //                           <span
// // //                             className={`px-3 py-1 rounded-full text-xs font-semibold ${
// // //                               item.predicted_result?.toLowerCase() === "pass"
// // //                                 ? "bg-green-100 text-green-700"
// // //                                 : "bg-red-100 text-red-700"
// // //                             }`}
// // //                           >
// // //                             {item.predicted_result}
// // //                           </span>
// // //                         </td>

// // //                         <td className="p-4 text-sm text-slate-500 whitespace-nowrap">
// // //                           {item.prediction_date
// // //                             ? new Date(item.prediction_date).toLocaleString()
// // //                             : "N/A"}
// // //                         </td>

// // //                       </tr>
// // //                     ))}
// // //                   </tbody>

// // //                 </table>
// // //               </div>
// // //             )}

// // //           </div>

// // //           <Footer />

// // //         </main>

// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // export default PredictionHistory;



// // import { useEffect, useMemo, useState } from "react";
// // import Navbar from "../../components/layout/Navbar";
// // import Sidebar from "../../components/layout/Sidebar";
// // import Footer from "../../components/layout/Footer";

// // function PredictionHistory() {
// //   const [predictions, setPredictions] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");

// //   const [searchTerm, setSearchTerm] = useState("");
// //   const [resultFilter, setResultFilter] = useState("All");
// //   const [dateFilter, setDateFilter] = useState("");

// //   useEffect(() => {
// //     const fetchPredictions = async () => {
// //       try {
// //         const response = await fetch(
// //           "http://127.0.0.1:8000/predictions/"
// //         );

// //         if (!response.ok) {
// //           throw new Error("Failed to fetch prediction history");
// //         }

// //         const data = await response.json();
// //         console.log("MongoDB Date:", data.predictions[0]?.prediction_date);

// // console.log(
// //   "IST Time:",
// //   new Date(data.predictions[0]?.prediction_date).toLocaleString("en-IN", {
// //     timeZone: "Asia/Kolkata",
// //   })
// // );
        
// //         setPredictions(data.predictions || []);
// //       } catch (err) {
// //         setError("Unable to load prediction history.");
// //         console.error(err);
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     fetchPredictions();
// //   }, []);

// //   // Summary calculations
// //   const totalPredictions = predictions.length;

// //   const passCount = predictions.filter(
// //     (item) => item.predicted_result?.toLowerCase() === "pass"
// //   ).length;

// //   const failCount = predictions.filter(
// //     (item) => item.predicted_result?.toLowerCase() === "fail"
// //   ).length;

// //   // Search and filter
// //   const filteredPredictions = useMemo(() => {
// //     return predictions.filter((item) => {
// //       const search = searchTerm.toLowerCase().trim();
 
// //       const matchesSearch =
// //         String(item.student_name || "Manual Entry")
// //           .toLowerCase()
// //           .includes(search) ||
// //         String(item.student_id || "Manual")
// //           .toLowerCase()
// //           .includes(search);

// //       const matchesResult =
// //         resultFilter === "All" ||
// //         item.predicted_result?.toLowerCase() ===
// //           resultFilter.toLowerCase();

// //       const matchesDate = (() => {
// //   if (!dateFilter) return true;

// //   if (!item.prediction_date) return false;

// //   const predictionDate = new Date(item.prediction_date);

// //   if (isNaN(predictionDate.getTime())) return false;

// //   const selectedDate = new Date(`${dateFilter}T00:00:00`);

// //   const nextDate = new Date(selectedDate);
// //   nextDate.setDate(nextDate.getDate() + 1);

// //   return (
// //     predictionDate >= selectedDate &&
// //     predictionDate < nextDate
// //   );
// // })();
// // return matchesSearch && matchesResult && matchesDate;

// //     });
    
// //   }, [predictions, searchTerm, resultFilter, dateFilter]);

// //   return (
// //     <div className="flex h-screen flex-col overflow-hidden bg-slate-100">

// //       <div className="shrink-0">
// //         <Navbar />
// //       </div>

// //       <div className="flex flex-1 min-h-0 overflow-hidden">

// //         {/* Sidebar */}
// //         <div className="hidden md:block h-full shrink-0">
// //           <Sidebar />
// //         </div>

// //         {/* Main Content */}
// //         <main className="flex-1 min-w-0 min-h-0 overflow-y-auto p-5 md:p-8">

// //           {/* Page Heading */}
// //           <div className="mb-8">
// //             <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
// //               Prediction History
// //             </h2>

// //             <p className="text-slate-500 mt-2">
// //               View all previously generated student performance predictions.
// //             </p>
// //           </div>

// //           {/* Summary Cards */}
// //           <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">

// //             <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
// //               <p className="text-sm text-slate-500">
// //                 Total Predictions
// //               </p>
// //               <h3 className="text-3xl font-bold text-slate-800 mt-2">
// //                 {totalPredictions}
// //               </h3>
// //             </div>

// //             <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
// //               <p className="text-sm text-slate-500">
// //                 Passed
// //               </p>
// //               <h3 className="text-3xl font-bold text-green-600 mt-2">
// //                 {passCount}
// //               </h3>
// //             </div>

// //             <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
// //               <p className="text-sm text-slate-500">
// //                 Failed
// //               </p>
// //               <h3 className="text-3xl font-bold text-red-600 mt-2">
// //                 {failCount}
// //               </h3>
// //             </div>

// //           </div>

// //           {/* Prediction Table */}
// //           <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">

// //             {/* Table Header and Filters */}
// //             <div className="p-6 border-b border-slate-200">

// //               <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

// //                 <div>
// //                   <h3 className="text-lg font-semibold text-slate-800">
// //                     All Predictions
// //                   </h3>
// //                   <p className="text-sm text-slate-500 mt-1">
// //                     {filteredPredictions.length} records found
// //                   </p>
// //                 </div>

// //                 <div className="flex flex-col sm:flex-row gap-3">

// //                   {/* Search */}
// //                   <input
// //                     type="text"
// //                     placeholder="Search student name or ID..."
// //                     value={searchTerm}
// //                     onChange={(e) => setSearchTerm(e.target.value)}
// //                     className="border border-slate-300 rounded-lg px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
// //                   />
// //                   <input
// //                         type="date"
// //                         value={dateFilter}
// //                         onChange={(e) => setDateFilter(e.target.value)}
// //                         className="border border-slate-300 rounded-lg px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
// //                         />

// //                   {/* Result Filter */}
// //                   <select
// //                     value={resultFilter}
// //                     onChange={(e) => setResultFilter(e.target.value)}
// //                     className="border border-slate-300 rounded-lg px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 bg-white"
// //                   >
// //                     <option value="All">All Results</option>
// //                     <option value="Pass">Pass</option>
// //                     <option value="Fail">Fail</option>
// //                   </select>

// //                 </div>
// //               </div>
// //             </div>

// //             {loading ? (
// //               <p className="p-8 text-center text-slate-500">
// //                 Loading prediction history...
// //               </p>
// //             ) : error ? (
// //               <p className="p-8 text-center text-red-600">
// //                 {error}
// //               </p>
// //             ) : filteredPredictions.length === 0 ? (
// //               <p className="p-8 text-center text-slate-500">
// //                 No matching predictions found.
// //               </p>
// //             ) : (
// //               <div className="overflow-x-auto">

// //                 <table className="w-full text-left">

// //                   <thead className="bg-slate-50 text-slate-600 text-sm">
// //                     <tr>
// //                       <th className="p-4">Student ID</th>
// //                       <th className="p-4">Student Name</th>
// //                       <th className="p-4">Study Hours</th>
// //                       <th className="p-4">Attendance</th>
// //                       <th className="p-4">Previous Marks</th>
// //                       <th className="p-4">Prediction</th>
// //                       <th className="p-4">Date</th>
// //                     </tr>
// //                   </thead>

// //                   <tbody className="divide-y divide-slate-100">

// //                     {filteredPredictions.map((item) => (
// //                       <tr
// //                         key={item._id}
// //                         className="hover:bg-slate-50"
// //                       >

// //                         <td className="p-4 text-sm text-slate-700">
// //                           {item.student_id || "Manual"}
// //                         </td>

// //                         <td className="p-4 text-sm text-slate-700">
// //                           {item.student_name || "Manual Entry"}
// //                         </td>

// //                         <td className="p-4 text-sm text-slate-700">
// //                           {item.study_hours}
// //                         </td>

// //                         <td className="p-4 text-sm text-slate-700">
// //                           {item.attendance}%
// //                         </td>

// //                         <td className="p-4 text-sm text-slate-700">
// //                           {item.previous_marks}
// //                         </td>

// //                         <td className="p-4">
// //                           <span
// //                             className={`px-3 py-1 rounded-full text-xs font-semibold ${
// //                               item.predicted_result?.toLowerCase() === "pass"
// //                                 ? "bg-green-100 text-green-700"
// //                                 : "bg-red-100 text-red-700"
// //                             }`}
// //                           >
// //                             {item.predicted_result}
// //                           </span>
// //                         </td>

// //                         <td className="p-4 text-sm text-slate-500 whitespace-nowrap">
// //                           {/* {item.prediction_date
// //                             ? new Date(item.prediction_date).toLocaleString()
// //                             : "N/A"} */}

// //                             {item.prediction_date
// //                                 ? new Date(
// //                                     item.prediction_date.endsWith("Z")
// //                                         ? item.prediction_date
// //                                         : item.prediction_date + "Z"
// //                                     ).toLocaleString("en-IN", {
// //                                     timeZone: "Asia/Kolkata",
// //                                     day: "2-digit",
// //                                     month: "2-digit",
// //                                     year: "numeric",
// //                                     hour: "2-digit",
// //                                     minute: "2-digit",
// //                                     second: "2-digit",
// //                                     hour12: true,
// //                                     })
// //                                 : "N/A"}
// //                         </td>

// //                       </tr>
// //                     ))}

// //                   </tbody>

// //                 </table>

// //               </div>
// //             )}

// //           </div>

// //           <Footer />

// //         </main>
// //       </div>
// //     </div>
// //   );
// // }

// // export default PredictionHistory;




// import { useEffect, useMemo, useState } from "react";
// import Navbar from "../../components/layout/Navbar";
// import Sidebar from "../../components/layout/Sidebar";
// import Footer from "../../components/layout/Footer";

// function PredictionHistory() {
//   const [activeTab, setActiveTab] = useState("students");

//   // Student prediction history
//   const [predictions, setPredictions] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   // Teacher performance
//   const [teacherPerformance, setTeacherPerformance] = useState([]);
//   const [teacherLoading, setTeacherLoading] = useState(true);
//   const [teacherError, setTeacherError] = useState("");

//   // Student filters
//   const [searchTerm, setSearchTerm] = useState("");
//   const [resultFilter, setResultFilter] = useState("All");
//   const [dateFilter, setDateFilter] = useState("");

//   useEffect(() => {
//     const fetchStudentPredictions = async () => {
//       try {
//         const response = await fetch(
//           "http://127.0.0.1:8000/predictions/"
//         );

//         if (!response.ok) {
//           throw new Error("Failed to fetch prediction history");
//         }

//         const data = await response.json();
//         setPredictions(data.predictions || []);
//       } catch (err) {
//         setError("Unable to load student prediction history.");
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     const fetchTeacherPerformance = async () => {
//       try {
//         const token = localStorage.getItem("access_token");

//         const response = await fetch(
//           "http://127.0.0.1:8000/admin/teacher-performance",
//           {
//             headers: {
//               Authorization: `Bearer ${token}`,
//             },
//           }
//         );

//         if (!response.ok) {
//           throw new Error("Failed to fetch teacher performance");
//         }

//         const data = await response.json();

//         setTeacherPerformance(data.teacher_performance || []);
//       } catch (err) {
//         setTeacherError("Unable to load teacher performance.");
//         console.error(err);
//       } finally {
//         setTeacherLoading(false);
//       }
//     };

//     fetchStudentPredictions();
//     fetchTeacherPerformance();
//   }, []);

//   // Student summary
//   const totalPredictions = predictions.length;

//   const passCount = predictions.filter(
//     (item) => item.predicted_result?.toLowerCase() === "pass"
//   ).length;

//   const failCount = predictions.filter(
//     (item) => item.predicted_result?.toLowerCase() === "fail"
//   ).length;

//   // Student search and filters
//   const filteredPredictions = useMemo(() => {
//     return predictions.filter((item) => {
//       const search = searchTerm.toLowerCase().trim();

//       const matchesSearch =
//         String(item.student_name || "Manual Entry")
//           .toLowerCase()
//           .includes(search) ||
//         String(item.student_id || "Manual")
//           .toLowerCase()
//           .includes(search);

//       const matchesResult =
//         resultFilter === "All" ||
//         item.predicted_result?.toLowerCase() ===
//           resultFilter.toLowerCase();

//       const matchesDate = (() => {
//         if (!dateFilter) return true;
//         if (!item.prediction_date) return false;

//         const dateString = item.prediction_date.endsWith("Z")
//           ? item.prediction_date
//           : item.prediction_date + "Z";

//         const predictionDate = new Date(dateString);

//         if (isNaN(predictionDate.getTime())) return false;

//         const istDate = predictionDate.toLocaleDateString("en-CA", {
//           timeZone: "Asia/Kolkata",
//         });

//         return istDate === dateFilter;
//       })();

//       return matchesSearch && matchesResult && matchesDate;
//     });
//   }, [predictions, searchTerm, resultFilter, dateFilter]);

//   const getPerformanceStyle = (status) => {
//     switch (status) {
//       case "Excellent":
//         return "bg-green-100 text-green-700";
//       case "Good":
//         return "bg-blue-100 text-blue-700";
//       case "Average":
//         return "bg-yellow-100 text-yellow-700";
//       case "Needs Improvement":
//         return "bg-red-100 text-red-700";
//       default:
//         return "bg-slate-100 text-slate-600";
//     }
//   };

//   const formatPredictionDate = (date) => {
//     if (!date) return "N/A";

//     const dateString = date.endsWith("Z") ? date : date + "Z";
//     const parsedDate = new Date(dateString);

//     if (isNaN(parsedDate.getTime())) return "N/A";

//     return parsedDate.toLocaleString("en-IN", {
//       timeZone: "Asia/Kolkata",
//       day: "2-digit",
//       month: "2-digit",
//       year: "numeric",
//       hour: "2-digit",
//       minute: "2-digit",
//       hour12: true,
//     });
//   };

//   return (
//     <div className="flex h-screen flex-col overflow-hidden bg-slate-100">
//       <div className="shrink-0">
//         <Navbar />
//       </div>

//       <div className="flex flex-1 min-h-0 overflow-hidden">
//         {/* Sidebar */}
//         <div className="hidden md:block h-full shrink-0">
//           <Sidebar />
//         </div>

//         {/* Main Content */}
//         <main className="flex-1 min-w-0 min-h-0 overflow-y-auto p-5 md:p-8">

//           {/* Page Heading */}
//           <div className="mb-8">
//             <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
//               Prediction History
//             </h2>

//             <p className="text-slate-500 mt-2">
//               View student prediction history and teacher performance analytics.
//             </p>
//           </div>

//           {/* Tabs */}
//           <div className="flex flex-wrap gap-3 mb-6">
//             <button
//               onClick={() => setActiveTab("students")}
//               className={`px-5 py-3 rounded-lg text-sm font-semibold transition ${
//                 activeTab === "students"
//                   ? "bg-blue-600 text-white shadow-sm"
//                   : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
//               }`}
//             >
//               Student Performance
//             </button>

//             <button
//               onClick={() => setActiveTab("teachers")}
//               className={`px-5 py-3 rounded-lg text-sm font-semibold transition ${
//                 activeTab === "teachers"
//                   ? "bg-blue-600 text-white shadow-sm"
//                   : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
//               }`}
//             >
//               Teacher Performance
//             </button>
//           </div>

//           {/* STUDENT PERFORMANCE TAB */}
//           {activeTab === "students" && (
//             <>
//               {/* Summary Cards */}
//               <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
//                 <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
//                   <p className="text-sm text-slate-500">
//                     Total Predictions
//                   </p>
//                   <h3 className="text-3xl font-bold text-slate-800 mt-2">
//                     {totalPredictions}
//                   </h3>
//                 </div>

//                 <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
//                   <p className="text-sm text-slate-500">Passed</p>
//                   <h3 className="text-3xl font-bold text-green-600 mt-2">
//                     {passCount}
//                   </h3>
//                 </div>

//                 <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
//                   <p className="text-sm text-slate-500">Failed</p>
//                   <h3 className="text-3xl font-bold text-red-600 mt-2">
//                     {failCount}
//                   </h3>
//                 </div>
//               </div>

//               {/* Student Prediction Table */}
//               <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
//                 <div className="p-6 border-b border-slate-200">
//                   <div className="flex flex-col gap-4">
//                     <div>
//                       <h3 className="text-lg font-semibold text-slate-800">
//                         Student Prediction History
//                       </h3>
//                       <p className="text-sm text-slate-500 mt-1">
//                         {filteredPredictions.length} records found
//                       </p>
//                     </div>

//                     <div className="flex flex-col sm:flex-row flex-wrap gap-3">
//                       <input
//                         type="text"
//                         placeholder="Search student name or ID..."
//                         value={searchTerm}
//                         onChange={(e) => setSearchTerm(e.target.value)}
//                         className="border border-slate-300 rounded-lg px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
//                       />

//                       <input
//                         type="date"
//                         value={dateFilter}
//                         onChange={(e) => setDateFilter(e.target.value)}
//                         className="border border-slate-300 rounded-lg px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
//                       />

//                       <select
//                         value={resultFilter}
//                         onChange={(e) => setResultFilter(e.target.value)}
//                         className="border border-slate-300 rounded-lg px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 bg-white"
//                       >
//                         <option value="All">All Results</option>
//                         <option value="Pass">Pass</option>
//                         <option value="Fail">Fail</option>
//                       </select>
//                     </div>
//                   </div>
//                 </div>

//                 {loading ? (
//                   <p className="p-8 text-center text-slate-500">
//                     Loading student prediction history...
//                   </p>
//                 ) : error ? (
//                   <p className="p-8 text-center text-red-600">
//                     {error}
//                   </p>
//                 ) : filteredPredictions.length === 0 ? (
//                   <p className="p-8 text-center text-slate-500">
//                     No matching student predictions found.
//                   </p>
//                 ) : (
//                   <div className="overflow-x-auto">
//                     <table className="w-full text-left">
//                       <thead className="bg-slate-50 text-slate-600 text-sm">
//                         <tr>
//                           <th className="p-4">Student ID</th>
//                           <th className="p-4">Student Name</th>
//                           <th className="p-4">Study Hours</th>
//                           <th className="p-4">Attendance</th>
//                           <th className="p-4">Previous Marks</th>
//                           <th className="p-4">Prediction</th>
//                           <th className="p-4">Generated By</th>
//                           <th className="p-4">Date</th>
//                         </tr>
//                       </thead>

//                       <tbody className="divide-y divide-slate-100">
//                         {filteredPredictions.map((item) => (
//                           <tr
//                             key={item._id}
//                             className="hover:bg-slate-50"
//                           >
//                             <td className="p-4 text-sm text-slate-700">
//                               {item.student_id || "Manual"}
//                             </td>

//                             <td className="p-4 text-sm text-slate-700">
//                               {item.student_name || "Manual Entry"}
//                             </td>

//                             <td className="p-4 text-sm text-slate-700">
//                               {item.study_hours ?? "N/A"}
//                             </td>

//                             <td className="p-4 text-sm text-slate-700">
//                               {item.attendance != null
//                                 ? `${item.attendance}%`
//                                 : "N/A"}
//                             </td>

//                             <td className="p-4 text-sm text-slate-700">
//                               {item.previous_marks ?? "N/A"}
//                             </td>

//                             <td className="p-4">
//                               <span
//                                 className={`px-3 py-1 rounded-full text-xs font-semibold ${
//                                   item.predicted_result?.toLowerCase() === "pass"
//                                     ? "bg-green-100 text-green-700"
//                                     : "bg-red-100 text-red-700"
//                                 }`}
//                               >
//                                 {item.predicted_result || "N/A"}
//                               </span>
//                             </td>

//                             <td className="p-4 text-sm text-slate-700">
//                               {item.teacher_name || "N/A"}
//                             </td>

//                             <td className="p-4 text-sm text-slate-500 whitespace-nowrap">
//                               {formatPredictionDate(item.prediction_date)}
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </div>
//                 )}
//               </div>
//             </>
//           )}

//           {/* TEACHER PERFORMANCE TAB */}
//           {activeTab === "teachers" && (
//             <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
//               <div className="p-6 border-b border-slate-200">
//                 <h3 className="text-lg font-semibold text-slate-800">
//                   Teacher Performance Analytics
//                 </h3>

//                 <p className="text-sm text-slate-500 mt-1">
//                   Teacher-wise performance based on the latest student predictions.
//                 </p>
//               </div>

//               {teacherLoading ? (
//                 <p className="p-8 text-center text-slate-500">
//                   Loading teacher performance...
//                 </p>
//               ) : teacherError ? (
//                 <p className="p-8 text-center text-red-600">
//                   {teacherError}
//                 </p>
//               ) : teacherPerformance.length === 0 ? (
//                 <p className="p-8 text-center text-slate-500">
//                   No teacher performance data available.
//                 </p>
//               ) : (
//                 <div className="overflow-x-auto">
//                   <table className="w-full text-left">
//                     <thead className="bg-slate-50 text-slate-600 text-sm">
//                       <tr>
//                         <th className="p-4">Teacher ID</th>
//                         <th className="p-4">Teacher Name</th>
//                         <th className="p-4">Total Students</th>
//                         <th className="p-4">Pass</th>
//                         <th className="p-4">Fail</th>
//                         <th className="p-4">Pass %</th>
//                         <th className="p-4">Fail %</th>
//                         <th className="p-4">Performance</th>
//                       </tr>
//                     </thead>

//                     <tbody className="divide-y divide-slate-100">
//                       {teacherPerformance.map((teacher) => (
//                         <tr
//                           key={teacher.teacher_id}
//                           className="hover:bg-slate-50"
//                         >
//                           <td className="p-4 text-sm text-slate-700">
//                             {teacher.teacher_id}
//                           </td>

//                           <td className="p-4 text-sm font-medium text-slate-700">
//                             {teacher.teacher_name || "N/A"}
//                           </td>

//                           <td className="p-4 text-sm text-slate-700">
//                             {teacher.total_students}
//                           </td>

//                           <td className="p-4 text-sm font-semibold text-green-600">
//                             {teacher.pass_count}
//                           </td>

//                           <td className="p-4 text-sm font-semibold text-red-600">
//                             {teacher.fail_count}
//                           </td>

//                           <td className="p-4 text-sm text-slate-700">
//                             {teacher.pass_percentage != null
//                               ? `${teacher.pass_percentage}%`
//                               : "N/A"}
//                           </td>

//                           <td className="p-4 text-sm text-slate-700">
//                             {teacher.fail_percentage != null
//                               ? `${teacher.fail_percentage}%`
//                               : "N/A"}
//                           </td>

//                           <td className="p-4">
//                             <span
//                               className={`px-3 py-1 rounded-full text-xs font-semibold ${getPerformanceStyle(
//                                 teacher.performance_status
//                               )}`}
//                             >
//                               {teacher.performance_status}
//                             </span>
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               )}
//             </div>
//           )}

//           <Footer />
//         </main>
//       </div>
//     </div>
//   );
// }

// export default PredictionHistory;




import { useEffect, useMemo, useState } from "react";
import Navbar from "../../components/layout/Navbar";
import Sidebar from "../../components/layout/Sidebar";
import Footer from "../../components/layout/Footer";

function PredictionHistory() {
  const [activeTab, setActiveTab] = useState("students");

  // Records per page
  const recordsPerPage = 10;

  // Student prediction history
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Teacher performance
  const [teacherPerformance, setTeacherPerformance] = useState([]);
  const [teacherLoading, setTeacherLoading] = useState(true);
  const [teacherError, setTeacherError] = useState("");

  // Student filters
  const [searchTerm, setSearchTerm] = useState("");
  const [resultFilter, setResultFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("");

  // Pagination
  const [studentPage, setStudentPage] = useState(1);
  const [teacherPage, setTeacherPage] = useState(1);

  // Fetch data
  useEffect(() => {
    const fetchStudentPredictions = async () => {
      try {
        const response = await fetch(
          "http://127.0.0.1:8000/predictions/"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch prediction history");
        }

        const data = await response.json();
        setPredictions(data.predictions || []);
      } catch (err) {
        setError("Unable to load student prediction history.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    const fetchTeacherPerformance = async () => {
      try {
        const token = localStorage.getItem("access_token");

        const response = await fetch(
          "http://127.0.0.1:8000/admin/teacher-performance",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch teacher performance");
        }

        const data = await response.json();

        setTeacherPerformance(data.teacher_performance || []);
      } catch (err) {
        setTeacherError("Unable to load teacher performance.");
        console.error(err);
      } finally {
        setTeacherLoading(false);
      }
    };

    fetchStudentPredictions();
    fetchTeacherPerformance();
  }, []);

  // Student summary calculations
  const totalPredictions = predictions.length;

  const passCount = predictions.filter(
    (item) => item.predicted_result?.toLowerCase() === "pass"
  ).length;

  const failCount = predictions.filter(
    (item) => item.predicted_result?.toLowerCase() === "fail"
  ).length;

  // Student search and filters
  const filteredPredictions = useMemo(() => {
    return predictions.filter((item) => {
      const search = searchTerm.toLowerCase().trim();

      const matchesSearch =
        String(item.student_name || "Manual Entry")
          .toLowerCase()
          .includes(search) ||
        String(item.student_id || "Manual")
          .toLowerCase()
          .includes(search);

      const matchesResult =
        resultFilter === "All" ||
        item.predicted_result?.toLowerCase() ===
          resultFilter.toLowerCase();

      const matchesDate = (() => {
        if (!dateFilter) return true;
        if (!item.prediction_date) return false;

        const dateString = item.prediction_date.endsWith("Z")
          ? item.prediction_date
          : item.prediction_date + "Z";

        const predictionDate = new Date(dateString);

        if (isNaN(predictionDate.getTime())) return false;

        const istDate = predictionDate.toLocaleDateString("en-CA", {
          timeZone: "Asia/Kolkata",
        });

        return istDate === dateFilter;
      })();

      return matchesSearch && matchesResult && matchesDate;
    });
  }, [predictions, searchTerm, resultFilter, dateFilter]);

  // Reset pagination when filters change
  useEffect(() => {
    setStudentPage(1);
  }, [searchTerm, resultFilter, dateFilter]);

  // Reset pagination when changing tabs
  useEffect(() => {
    setStudentPage(1);
    setTeacherPage(1);
  }, [activeTab]);

  // Student pagination calculations
  const studentTotalPages = Math.ceil(
    filteredPredictions.length / recordsPerPage
  );

  const paginatedStudents = filteredPredictions.slice(
    (studentPage - 1) * recordsPerPage,
    studentPage * recordsPerPage
  );

  // Teacher pagination calculations
  const teacherTotalPages = Math.ceil(
    teacherPerformance.length / recordsPerPage
  );

  const paginatedTeachers = teacherPerformance.slice(
    (teacherPage - 1) * recordsPerPage,
    teacherPage * recordsPerPage
  );

  // Performance badge styles
  const getPerformanceStyle = (status) => {
    switch (status) {
      case "Excellent":
        return "bg-green-100 text-green-700";

      case "Good":
        return "bg-blue-100 text-blue-700";

      case "Average":
        return "bg-yellow-100 text-yellow-700";

      case "Needs Improvement":
        return "bg-red-100 text-red-700";

      default:
        return "bg-slate-100 text-slate-600";
    }
  };

  // Format prediction date in IST
  const formatPredictionDate = (date) => {
    if (!date) return "N/A";

    const dateString = date.endsWith("Z")
      ? date
      : date + "Z";

    const parsedDate = new Date(dateString);

    if (isNaN(parsedDate.getTime())) return "N/A";

    return parsedDate.toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  // Student pagination component
  const StudentPagination = () => (
    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 p-5 border-t border-slate-200">
      <p className="text-sm text-slate-500">
        Showing{" "}
        {filteredPredictions.length === 0
          ? 0
          : (studentPage - 1) * recordsPerPage + 1}
        {" "}to{" "}
        {Math.min(
          studentPage * recordsPerPage,
          filteredPredictions.length
        )}
        {" "}of {filteredPredictions.length} records
      </p>

      <div className="flex items-center gap-2">
        <button
          onClick={() =>
            setStudentPage((prev) => Math.max(prev - 1, 1))
          }
          disabled={studentPage === 1}
          className="px-4 py-2 text-sm rounded-lg border border-slate-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50"
        >
          Previous
        </button>

        <span className="text-sm text-slate-600 px-2">
          Page {studentPage} of {Math.max(studentTotalPages, 1)}
        </span>

        <button
          onClick={() =>
            setStudentPage((prev) =>
              Math.min(prev + 1, studentTotalPages)
            )
          }
          disabled={
            studentTotalPages === 0 ||
            studentPage >= studentTotalPages
          }
          className="px-4 py-2 text-sm rounded-lg border border-slate-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50"
        >
          Next
        </button>
      </div>
    </div>
  );

  // Teacher pagination component
  const TeacherPagination = () => (
    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 p-5 border-t border-slate-200">
      <p className="text-sm text-slate-500">
        Showing{" "}
        {teacherPerformance.length === 0
          ? 0
          : (teacherPage - 1) * recordsPerPage + 1}
        {" "}to{" "}
        {Math.min(
          teacherPage * recordsPerPage,
          teacherPerformance.length
        )}
        {" "}of {teacherPerformance.length} records
      </p>

      <div className="flex items-center gap-2">
        <button
          onClick={() =>
            setTeacherPage((prev) => Math.max(prev - 1, 1))
          }
          disabled={teacherPage === 1}
          className="px-4 py-2 text-sm rounded-lg border border-slate-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50"
        >
          Previous
        </button>

        <span className="text-sm text-slate-600 px-2">
          Page {teacherPage} of {Math.max(teacherTotalPages, 1)}
        </span>

        <button
          onClick={() =>
            setTeacherPage((prev) =>
              Math.min(prev + 1, teacherTotalPages)
            )
          }
          disabled={
            teacherTotalPages === 0 ||
            teacherPage >= teacherTotalPages
          }
          className="px-4 py-2 text-sm rounded-lg border border-slate-300 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50"
        >
          Next
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-slate-100">

      {/* Navbar */}
      <div className="shrink-0">
        <Navbar />
      </div>

      <div className="flex flex-1 min-h-0 overflow-hidden">

        {/* Sidebar */}
        <div className="hidden md:block h-full shrink-0">
          <Sidebar />
        </div>

        {/* Main Content */}
        <main className="flex-1 min-w-0 min-h-0 overflow-y-auto p-5 md:p-8">

          {/* Page Heading */}
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
              Prediction History
            </h2>

            <p className="text-slate-500 mt-2">
              View student prediction history and teacher performance analytics.
            </p>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap gap-3 mb-6">

            <button
              onClick={() => setActiveTab("students")}
              className={`px-5 py-3 rounded-lg text-sm font-semibold transition ${
                activeTab === "students"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
              }`}
            >
              Student Performance
            </button>

            <button
              onClick={() => setActiveTab("teachers")}
              className={`px-5 py-3 rounded-lg text-sm font-semibold transition ${
                activeTab === "teachers"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
              }`}
            >
              Teacher Performance
            </button>

          </div>

          {/* STUDENT PERFORMANCE */}
          {activeTab === "students" && (
            <>
              {/* Summary Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">

                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                  <p className="text-sm text-slate-500">
                    Total Predictions
                  </p>

                  <h3 className="text-3xl font-bold text-slate-800 mt-2">
                    {totalPredictions}
                  </h3>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                  <p className="text-sm text-slate-500">
                    Passed
                  </p>

                  <h3 className="text-3xl font-bold text-green-600 mt-2">
                    {passCount}
                  </h3>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                  <p className="text-sm text-slate-500">
                    Failed
                  </p>

                  <h3 className="text-3xl font-bold text-red-600 mt-2">
                    {failCount}
                  </h3>
                </div>

              </div>

              {/* Student Table */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">

                {/* Header and Filters */}
                <div className="p-6 border-b border-slate-200">
                  <div className="flex flex-col gap-4">

                    <div>
                      <h3 className="text-lg font-semibold text-slate-800">
                        Student Prediction History
                      </h3>

                      <p className="text-sm text-slate-500 mt-1">
                        {filteredPredictions.length} records found
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row flex-wrap gap-3">

                      <input
                        type="text"
                        placeholder="Search student name or ID..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="border border-slate-300 rounded-lg px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                      />

                      <input
                        type="date"
                        value={dateFilter}
                        onChange={(e) => setDateFilter(e.target.value)}
                        className="border border-slate-300 rounded-lg px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                      />

                      <select
                        value={resultFilter}
                        onChange={(e) => setResultFilter(e.target.value)}
                        className="border border-slate-300 rounded-lg px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                      >
                        <option value="All">All Results</option>
                        <option value="Pass">Pass</option>
                        <option value="Fail">Fail</option>
                      </select>

                    </div>
                  </div>
                </div>

                {loading ? (
                  <p className="p-8 text-center text-slate-500">
                    Loading student prediction history...
                  </p>
                ) : error ? (
                  <p className="p-8 text-center text-red-600">
                    {error}
                  </p>
                ) : filteredPredictions.length === 0 ? (
                  <p className="p-8 text-center text-slate-500">
                    No matching student predictions found.
                  </p>
                ) : (
                  <>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left">

                        <thead className="bg-slate-50 text-slate-600 text-sm">
                          <tr>
                            <th className="p-4">Student ID</th>
                            <th className="p-4">Student Name</th>
                            <th className="p-4">Study Hours</th>
                            <th className="p-4">Attendance</th>
                            <th className="p-4">Previous Marks</th>
                            <th className="p-4">Prediction</th>
                            <th className="p-4">Generated By</th>
                            <th className="p-4">Date</th>
                          </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100">
                          {paginatedStudents.map((item) => (
                            <tr
                              key={item._id}
                              className="hover:bg-slate-50"
                            >
                              <td className="p-4 text-sm text-slate-700">
                                {item.student_id || "Manual"}
                              </td>

                              <td className="p-4 text-sm text-slate-700">
                                {item.student_name || "Manual Entry"}
                              </td>

                              <td className="p-4 text-sm text-slate-700">
                                {item.study_hours ?? "N/A"}
                              </td>

                              <td className="p-4 text-sm text-slate-700">
                                {item.attendance != null
                                  ? `${item.attendance}%`
                                  : "N/A"}
                              </td>

                              <td className="p-4 text-sm text-slate-700">
                                {item.previous_marks ?? "N/A"}
                              </td>

                              <td className="p-4">
                                <span
                                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                    item.predicted_result?.toLowerCase() === "pass"
                                      ? "bg-green-100 text-green-700"
                                      : "bg-red-100 text-red-700"
                                  }`}
                                >
                                  {item.predicted_result || "N/A"}
                                </span>
                              </td>

                              <td className="p-4 text-sm text-slate-700">
                                {item.teacher_name || "N/A"}
                              </td>

                              <td className="p-4 text-sm text-slate-500 whitespace-nowrap">
                                {formatPredictionDate(item.prediction_date)}
                              </td>
                            </tr>
                          ))}
                        </tbody>

                      </table>
                    </div>

                    <StudentPagination />
                  </>
                )}

              </div>
            </>
          )}

          {/* TEACHER PERFORMANCE */}
          {activeTab === "teachers" && (
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">

              <div className="p-6 border-b border-slate-200">
                <h3 className="text-lg font-semibold text-slate-800">
                  Teacher Performance Analytics
                </h3>

                <p className="text-sm text-slate-500 mt-1">
                  Teacher-wise performance based on the latest student predictions.
                </p>
              </div>

              {teacherLoading ? (
                <p className="p-8 text-center text-slate-500">
                  Loading teacher performance...
                </p>
              ) : teacherError ? (
                <p className="p-8 text-center text-red-600">
                  {teacherError}
                </p>
              ) : teacherPerformance.length === 0 ? (
                <p className="p-8 text-center text-slate-500">
                  No teacher performance data available.
                </p>
              ) : (
                <>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">

                      <thead className="bg-slate-50 text-slate-600 text-sm">
                        <tr>
                          <th className="p-4">Teacher ID</th>
                          <th className="p-4">Teacher Name</th>
                          <th className="p-4">Total Students</th>
                          <th className="p-4">Pass</th>
                          <th className="p-4">Fail</th>
                          <th className="p-4">Pass %</th>
                          <th className="p-4">Fail %</th>
                          <th className="p-4">Performance</th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-slate-100">
                        {paginatedTeachers.map((teacher) => (
                          <tr
                            key={teacher.teacher_id}
                            className="hover:bg-slate-50"
                          >
                            <td className="p-4 text-sm text-slate-700">
                              {teacher.teacher_id}
                            </td>

                            <td className="p-4 text-sm font-medium text-slate-700">
                              {teacher.teacher_name || "N/A"}
                            </td>

                            <td className="p-4 text-sm text-slate-700">
                              {teacher.total_students}
                            </td>

                            <td className="p-4 text-sm font-semibold text-green-600">
                              {teacher.pass_count}
                            </td>

                            <td className="p-4 text-sm font-semibold text-red-600">
                              {teacher.fail_count}
                            </td>

                            <td className="p-4 text-sm text-slate-700">
                              {teacher.pass_percentage != null
                                ? `${teacher.pass_percentage}%`
                                : "N/A"}
                            </td>

                            <td className="p-4 text-sm text-slate-700">
                              {teacher.fail_percentage != null
                                ? `${teacher.fail_percentage}%`
                                : "N/A"}
                            </td>

                            <td className="p-4">
                              <span
                                className={`px-3 py-1 rounded-full text-xs font-semibold ${getPerformanceStyle(
                                  teacher.performance_status
                                )}`}
                              >
                                {teacher.performance_status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>

                    </table>
                  </div>

                  <TeacherPagination />
                </>
              )}

            </div>
          )}

          <Footer />

        </main>
      </div>
    </div>
  );
}

export default PredictionHistory;
