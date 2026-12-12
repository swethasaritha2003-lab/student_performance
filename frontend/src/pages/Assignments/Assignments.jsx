
// // import { useEffect, useState } from "react";
// // import Navbar from "../../components/layout/Navbar";
// // import Sidebar from "../../components/layout/Sidebar";
// // import Footer from "../../components/layout/Footer";

// // function Assignments() {
// //   const API_URL = "http://127.0.0.1:8000";
// //   const getAuthHeaders = () => {
// //   const token = localStorage.getItem("access_token");

// //   return {
// //     Authorization: `Bearer ${token}`,
// //   };
// // };

// //   const [teachers, setTeachers] = useState([]);
// //   const [classes, setClasses] = useState([]);
// //   const [assignments, setAssignments] = useState([]);

// //   const [teacherId, setTeacherId] = useState("");
// //   const [subject, setSubject] = useState("");
// //   const [className, setClassName] = useState("");
// //   const [section, setSection] = useState("");

// //   const [editingId, setEditingId] = useState(null);
// //   const [loading, setLoading] = useState(false);
// //   const [message, setMessage] = useState("");
// //   const [error, setError] = useState("");

// //   // Fetch teachers
// //   const fetchTeachers = async () => {
// //     try {
// //       const response = await fetch(`${API_URL}/teachers/`);
// //       if (!response.ok) throw new Error("Unable to load teachers");

// //       const data = await response.json();
// //       setTeachers(data.teachers || []);
// //     } catch (err) {
// //       setError(err.message);
// //     }
// //   };

// //   // Fetch classes
// //   const fetchClasses = async () => {
// //     try {
// //       const response = await fetch(`${API_URL}/classes/`);
// //       if (!response.ok) throw new Error("Unable to load classes");

// //       const data = await response.json();
// //       setClasses(data.classes || []);
// //     } catch (err) {
// //       setError(err.message);
// //     }
// //   };

// //   // Fetch assignments
// //   const fetchAssignments = async () => {
// //   try {
// //     setError("");

// //     const response = await fetch(`${API_URL}/assignments/`, {
// //       headers: getAuthHeaders(),
// //     });

// //     const data = await response.json();

// //     if (!response.ok) {
// //       throw new Error(data.detail || "Unable to load assignments");
// //     }

// //     setAssignments(data.assignments || []);
// //   } catch (err) {
// //     setError(err.message);
// //   }
// // };

// //   useEffect(() => {
// //     fetchTeachers();
// //     fetchClasses();
// //     fetchAssignments();
// //   }, []);

// //   // Get selected class
// //   const selectedClass = classes.find(
// //     (item) => item.class_name === className
// //   );

// //   const availableSections = selectedClass?.sections || [];

// //   // Reset form
// //   const resetForm = () => {
// //     setTeacherId("");
// //     setSubject("");
// //     setClassName("");
// //     setSection("");
// //     setEditingId(null);
// //   };

// //   // Submit assignment
// //   const handleSubmit = async (e) => {
// //     e.preventDefault();

// //     setMessage("");
// //     setError("");

// //     if (!teacherId || !subject.trim() || !className || !section) {
// //       setError("Please fill in all fields.");
// //       return;
// //     }

// //     const payload = {
// //       teacher_id: teacherId,
// //       subject: subject.trim(),
// //       class_name: className,
// //       section,
// //     };

// //     setLoading(true);

// //     try {
// //       const isEditing = editingId !== null;

// //       const response = await fetch(
// //         isEditing
// //           ? `${API_URL}/assignments/${editingId}`
// //           : `${API_URL}/assignments/`,
// //         {
// //           method: isEditing ? "PUT" : "POST",
// //           // headers: {
// //           //   "Content-Type": "application/json",
// //           // },
// //           headers: {
// //   "Content-Type": "application/json",
// //   ...getAuthHeaders(),
// // },
// //           body: JSON.stringify(payload),
// //         }
// //       );

// //       const data = await response.json();

// //       if (!response.ok) {
// //         throw new Error(data.detail || "Unable to save assignment.");
// //       }

// //       setMessage(data.message || "Assignment saved successfully!");
// //       resetForm();
// //       await fetchAssignments();
// //     } catch (err) {
// //       setError(err.message);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   // Edit assignment
// //   const handleEdit = (item) => {
// //     setTeacherId(item.teacher_id);
// //     setSubject(item.subject);
// //     setClassName(item.class_name);
// //     setSection(item.section);
// //     setEditingId(item._id);
// //     setMessage("");
// //     setError("");

// //     window.scrollTo({ top: 0, behavior: "smooth" });
// //   };

// //   // Delete assignment
// //   const handleDelete = async (id) => {
// //     const confirmed = window.confirm(
// //       "Are you sure you want to delete this assignment?"
// //     );

// //     if (!confirmed) return;

// //     setMessage("");
// //     setError("");

// //     try {
// //       const response = await fetch(
// //         `${API_URL}/assignments/${id}`,
// //         // { method: "DELETE" }
// //         {
// //   method: "DELETE",
// //   headers: getAuthHeaders(),
// // }
// //       );

// //       const data = await response.json();

// //       if (!response.ok) {
// //         throw new Error(data.detail || "Unable to delete assignment.");
// //       }

// //       setMessage(data.message || "Assignment deleted successfully!");

// //       if (editingId === id) resetForm();

// //       await fetchAssignments();
// //     } catch (err) {
// //       setError(err.message);
// //     }
// //   };

// //   // Find teacher name
// //   const getTeacherName = (id) => {
// //     const teacher = teachers.find((item) => item.teacher_id === id);
// //     return teacher ? teacher.full_name : id;
// //   };

// //   return (
// //     <div className="min-h-screen bg-slate-50">
// //       <Navbar />

// //       <div className="flex">
// //         <Sidebar />

// //         <main className="min-w-0 flex-1 p-6 lg:p-8">
// //           <div className="mx-auto max-w-7xl">

// //             {/* Header */}
// //             <div className="mb-8">
// //               <p className="text-sm font-medium text-indigo-600">
// //                 Management / Teacher Assignments
// //               </p>

// //               <h1 className="mt-2 text-2xl font-bold text-slate-800">
// //                 Teacher Assignment Management
// //               </h1>

// //               <p className="mt-1 text-sm text-slate-500">
// //                 Assign teachers to classes, sections and subjects.
// //               </p>
// //             </div>

// //             {/* Summary Cards */}
// //             <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">

// //               <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
// //                 <p className="text-sm text-slate-500">Total Teachers</p>
// //                 <h2 className="mt-2 text-3xl font-bold text-slate-800">
// //                   {teachers.length}
// //                 </h2>
// //               </div>

// //               <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
// //                 <p className="text-sm text-slate-500">Total Classes</p>
// //                 <h2 className="mt-2 text-3xl font-bold text-indigo-600">
// //                   {classes.length}
// //                 </h2>
// //               </div>

// //               <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
// //                 <p className="text-sm text-slate-500">Total Assignments</p>
// //                 <h2 className="mt-2 text-3xl font-bold text-emerald-600">
// //                   {assignments.length}
// //                 </h2>
// //               </div>

// //             </div>

// //             {/* Assignment Form */}
// //             <div className="mb-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">

// //               <div className="mb-5 flex items-center justify-between">
// //                 <h2 className="text-lg font-semibold text-slate-800">
// //                   {editingId ? "Edit Assignment" : "Assign Teacher"}
// //                 </h2>

// //                 {editingId && (
// //                   <button
// //                     type="button"
// //                     onClick={resetForm}
// //                     className="text-sm font-medium text-slate-500 hover:text-slate-800"
// //                   >
// //                     Cancel Edit
// //                   </button>
// //                 )}
// //               </div>

// //               {message && (
// //                 <div className="mb-4 rounded-lg bg-green-50 p-3 text-sm text-green-700">
// //                   {message}
// //                 </div>
// //               )}

// //               {error && (
// //                 <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
// //                   {error}
// //                 </div>
// //               )}

// //               <form onSubmit={handleSubmit}>

// //                 <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

// //                   {/* Teacher */}
// //                   <div>
// //                     <label className="mb-2 block text-sm font-medium text-slate-700">
// //                       Select Teacher
// //                     </label>

// //                     <select
// //                       value={teacherId}
// //                       onChange={(e) => setTeacherId(e.target.value)}
// //                       required
// //                       className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
// //                     >
// //                       <option value="">Choose Teacher</option>

// //                       {teachers.map((teacher) => (
// //                         <option
// //                           key={teacher.teacher_id}
// //                           value={teacher.teacher_id}
// //                         >
// //                           {teacher.full_name} ({teacher.teacher_id})
// //                         </option>
// //                       ))}
// //                     </select>
// //                   </div>

// //                   {/* Subject */}
// //                   <div>
// //                     <label className="mb-2 block text-sm font-medium text-slate-700">
// //                       Subject
// //                     </label>

// //                     <input
// //                       type="text"
// //                       value={subject}
// //                       onChange={(e) => setSubject(e.target.value)}
// //                       placeholder="Example: Mathematics"
// //                       required
// //                       className="w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
// //                     />
// //                   </div>

// //                   {/* Class */}
// //                   <div>
// //                     <label className="mb-2 block text-sm font-medium text-slate-700">
// //                       Select Class
// //                     </label>

// //                     <select
// //                       value={className}
// //                       onChange={(e) => {
// //                         setClassName(e.target.value);
// //                         setSection("");
// //                       }}
// //                       required
// //                       className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
// //                     >
// //                       <option value="">Choose Class</option>

// //                       {classes.map((item) => (
// //                         <option
// //                           key={item._id || item.class_name}
// //                           value={item.class_name}
// //                         >
// //                           {item.class_name}
// //                         </option>
// //                       ))}
// //                     </select>
// //                   </div>

// //                   {/* Section */}
// //                   <div>
// //                     <label className="mb-2 block text-sm font-medium text-slate-700">
// //                       Select Section
// //                     </label>

// //                     <select
// //                       value={section}
// //                       onChange={(e) => setSection(e.target.value)}
// //                       required
// //                       disabled={!className}
// //                       className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:cursor-not-allowed disabled:bg-slate-100"
// //                     >
// //                       <option value="">Choose Section</option>

// //                       {availableSections.map((item) => (
// //                         <option key={item} value={item}>
// //                           Section {item}
// //                         </option>
// //                       ))}
// //                     </select>
// //                   </div>

// //                 </div>

// //                 <button
// //                   type="submit"
// //                   disabled={loading}
// //                   className="mt-6 rounded-lg bg-indigo-600 px-6 py-2.5 font-medium text-white transition-colors hover:bg-indigo-700 disabled:opacity-60"
// //                 >
// //                   {loading
// //                     ? "Saving..."
// //                     : editingId
// //                     ? "Update Assignment"
// //                     : "Assign Teacher"}
// //                 </button>

// //               </form>
// //             </div>

// //             {/* Assignment Table */}
// //             <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

// //               <div className="flex items-center justify-between border-b border-slate-200 p-5">
// //                 <h2 className="text-lg font-semibold text-slate-800">
// //                   All Teacher Assignments
// //                 </h2>

// //                 <button
// //                   onClick={() => {
// //                     fetchTeachers();
// //                     fetchClasses();
// //                     fetchAssignments();
// //                   }}
// //                   className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
// //                 >
// //                   Refresh
// //                 </button>
// //               </div>

// //               <div className="overflow-x-auto">
// //                 <table className="w-full min-w-[700px] text-left">

// //                   <thead className="bg-slate-50">
// //                     <tr className="text-xs uppercase tracking-wider text-slate-500">
// //                       <th className="px-6 py-4">S.No</th>
// //                       <th className="px-6 py-4">Teacher</th>
// //                       <th className="px-6 py-4">Teacher ID</th>
// //                       <th className="px-6 py-4">Subject</th>
// //                       <th className="px-6 py-4">Class</th>
// //                       <th className="px-6 py-4">Section</th>
// //                       <th className="px-6 py-4">Actions</th>
// //                     </tr>
// //                   </thead>

// //                   <tbody className="divide-y divide-slate-100">

// //                     {assignments.length === 0 ? (
// //                       <tr>
// //                         <td
// //                           colSpan="7"
// //                           className="px-6 py-10 text-center text-sm text-slate-500"
// //                         >
// //                           No assignments found. Assign a teacher above.
// //                         </td>
// //                       </tr>
// //                     ) : (
// //                       assignments.map((item, index) => (
// //                         <tr
// //                           key={item._id}
// //                           className="hover:bg-slate-50"
// //                         >
// //                           <td className="px-6 py-4 text-sm text-slate-500">
// //                             {index + 1}
// //                           </td>

// //                           <td className="px-6 py-4 text-sm font-semibold text-slate-800">
// //                             {getTeacherName(item.teacher_id)}
// //                           </td>

// //                           <td className="px-6 py-4 text-sm text-slate-600">
// //                             {item.teacher_id}
// //                           </td>

// //                           <td className="px-6 py-4 text-sm text-slate-600">
// //                             {item.subject}
// //                           </td>

// //                           <td className="px-6 py-4 text-sm text-slate-600">
// //                             {item.class_name}
// //                           </td>

// //                           <td className="px-6 py-4">
// //                             <span className="rounded-md bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
// //                               {item.section}
// //                             </span>
// //                           </td>

// //                           <td className="px-6 py-4">
// //                             <div className="flex gap-3">
// //                               <button
// //                                 onClick={() => handleEdit(item)}
// //                                 className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
// //                               >
// //                                 Edit
// //                               </button>

// //                               <button
// //                                 onClick={() => handleDelete(item._id)}
// //                                 className="text-sm font-medium text-red-600 hover:text-red-800"
// //                               >
// //                                 Delete
// //                               </button>
// //                             </div>
// //                           </td>
// //                         </tr>
// //                       ))
// //                     )}

// //                   </tbody>
// //                 </table>
// //               </div>
// //             </div>

// //           </div>

// //           <Footer />
// //         </main>
// //       </div>
// //     </div>
// //   );
// // }

// // export default Assignments;


// import { useEffect, useState } from "react";
// import Navbar from "../../components/layout/Navbar";
// import Sidebar from "../../components/layout/Sidebar";
// import Footer from "../../components/layout/Footer";
// import ConfirmModal from "../../components/common/ConfirmModal";

// function Assignments() {
//   const API_URL = "http://127.0.0.1:8000";

//   const getAuthHeaders = () => {
//     const token = localStorage.getItem("access_token");

//     return {
//       Authorization: `Bearer ${token}`,
//     };
//   };

//   const [teachers, setTeachers] = useState([]);
//   const [classes, setClasses] = useState([]);
//   const [assignments, setAssignments] = useState([]);

//   const [teacherId, setTeacherId] = useState("");
//   const [subject, setSubject] = useState("");
//   const [className, setClassName] = useState("");
//   const [section, setSection] = useState("");

//   const [editingId, setEditingId] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState("");
//   const [error, setError] = useState("");

//   // Custom delete modal states
//   const [showDeleteModal, setShowDeleteModal] = useState(false);
//   const [selectedAssignmentId, setSelectedAssignmentId] = useState(null);
//   const [deleteLoading, setDeleteLoading] = useState(false);

//   // Fetch teachers
//   const fetchTeachers = async () => {
//     try {
//       const response = await fetch(`${API_URL}/teachers/`);

//       if (!response.ok) {
//         throw new Error("Unable to load teachers");
//       }

//       const data = await response.json();
//       setTeachers(data.teachers || []);
//     } catch (err) {
//       setError(err.message);
//     }
//   };

//   // Fetch classes
//   const fetchClasses = async () => {
//     try {
//       const response = await fetch(`${API_URL}/classes/`);

//       if (!response.ok) {
//         throw new Error("Unable to load classes");
//       }

//       const data = await response.json();
//       setClasses(data.classes || []);
//     } catch (err) {
//       setError(err.message);
//     }
//   };

//   // Fetch assignments
//   const fetchAssignments = async () => {
//     try {
//       setError("");

//       const response = await fetch(`${API_URL}/assignments/`, {
//         headers: getAuthHeaders(),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.detail || "Unable to load assignments");
//       }

//       setAssignments(data.assignments || []);
//     } catch (err) {
//       setError(err.message);
//     }
//   };

//   useEffect(() => {
//     fetchTeachers();
//     fetchClasses();
//     fetchAssignments();
//   }, []);

//   // Get selected class
//   const selectedClass = classes.find(
//     (item) => item.class_name === className
//   );

//   const availableSections = selectedClass?.sections || [];

//   // Reset form
//   const resetForm = () => {
//     setTeacherId("");
//     setSubject("");
//     setClassName("");
//     setSection("");
//     setEditingId(null);
//   };

//   // Submit assignment
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     setMessage("");
//     setError("");

//     if (!teacherId || !subject.trim() || !className || !section) {
//       setError("Please fill in all fields.");
//       return;
//     }

//     const payload = {
//       teacher_id: teacherId,
//       subject: subject.trim(),
//       class_name: className,
//       section,
//     };

//     setLoading(true);

//     try {
//       const isEditing = editingId !== null;

//       const response = await fetch(
//         isEditing
//           ? `${API_URL}/assignments/${editingId}`
//           : `${API_URL}/assignments/`,
//         {
//           method: isEditing ? "PUT" : "POST",
//           headers: {
//             "Content-Type": "application/json",
//             ...getAuthHeaders(),
//           },
//           body: JSON.stringify(payload),
//         }
//       );

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.detail || "Unable to save assignment.");
//       }

//       setMessage(data.message || "Assignment saved successfully!");

//       resetForm();

//       await fetchAssignments();
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Edit assignment
//   const handleEdit = (item) => {
//     setTeacherId(item.teacher_id);
//     setSubject(item.subject);
//     setClassName(item.class_name);
//     setSection(item.section);
//     setEditingId(item._id);

//     setMessage("");
//     setError("");

//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   // Open delete confirmation modal
//   const openDeleteModal = (id) => {
//     setSelectedAssignmentId(id);
//     setShowDeleteModal(true);
//     setMessage("");
//     setError("");
//   };

//   // Close delete confirmation modal
//   const closeDeleteModal = () => {
//     if (deleteLoading) return;

//     setShowDeleteModal(false);
//     setSelectedAssignmentId(null);
//   };

//   // Delete assignment
//   const handleDelete = async () => {
//     if (!selectedAssignmentId) return;

//     const id = selectedAssignmentId;

//     setMessage("");
//     setError("");
//     setDeleteLoading(true);

//     try {
//       const response = await fetch(
//         `${API_URL}/assignments/${id}`,
//         {
//           method: "DELETE",
//           headers: getAuthHeaders(),
//         }
//       );

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.detail || "Unable to delete assignment.");
//       }

//       setMessage(data.message || "Assignment deleted successfully!");

//       if (editingId === id) {
//         resetForm();
//       }

//       setShowDeleteModal(false);
//       setSelectedAssignmentId(null);

//       await fetchAssignments();
//     } catch (err) {
//       setError(err.message);
//       setShowDeleteModal(false);
//       setSelectedAssignmentId(null);
//     } finally {
//       setDeleteLoading(false);
//     }
//   };

//   // Find teacher name
//   const getTeacherName = (id) => {
//     const teacher = teachers.find((item) => item.teacher_id === id);

//     return teacher ? teacher.full_name : id;
//   };

//   return (
//     <div className="min-h-screen bg-slate-50">
//       <Navbar />

//       <div className="flex">
//         <Sidebar />

//         <main className="min-w-0 flex-1 p-6 lg:p-8">
//           <div className="mx-auto max-w-7xl">

//             {/* Header */}
//             <div className="mb-8">
//               <p className="text-sm font-medium text-indigo-600">
//                 Management / Teacher Assignments
//               </p>

//               <h1 className="mt-2 text-2xl font-bold text-slate-800">
//                 Teacher Assignment Management
//               </h1>

//               <p className="mt-1 text-sm text-slate-500">
//                 Assign teachers to classes, sections and subjects.
//               </p>
//             </div>

//             {/* Summary Cards */}
//             <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">

//               <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
//                 <p className="text-sm text-slate-500">Total Teachers</p>
//                 <h2 className="mt-2 text-3xl font-bold text-slate-800">
//                   {teachers.length}
//                 </h2>
//               </div>

//               <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
//                 <p className="text-sm text-slate-500">Total Classes</p>
//                 <h2 className="mt-2 text-3xl font-bold text-indigo-600">
//                   {classes.length}
//                 </h2>
//               </div>

//               <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
//                 <p className="text-sm text-slate-500">Total Assignments</p>
//                 <h2 className="mt-2 text-3xl font-bold text-emerald-600">
//                   {assignments.length}
//                 </h2>
//               </div>

//             </div>

//             {/* Assignment Form */}
//             <div className="mb-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">

//               <div className="mb-5 flex items-center justify-between">
//                 <h2 className="text-lg font-semibold text-slate-800">
//                   {editingId ? "Edit Assignment" : "Assign Teacher"}
//                 </h2>

//                 {editingId && (
//                   <button
//                     type="button"
//                     onClick={resetForm}
//                     className="text-sm font-medium text-slate-500 hover:text-slate-800"
//                   >
//                     Cancel Edit
//                   </button>
//                 )}
//               </div>

//               {message && (
//                 <div className="mb-4 rounded-lg bg-green-50 p-3 text-sm text-green-700">
//                   {message}
//                 </div>
//               )}

//               {error && (
//                 <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
//                   {error}
//                 </div>
//               )}

//               <form onSubmit={handleSubmit}>

//                 <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

//                   {/* Teacher */}
//                   <div>
//                     <label className="mb-2 block text-sm font-medium text-slate-700">
//                       Select Teacher
//                     </label>

//                     <select
//                       value={teacherId}
//                       onChange={(e) => setTeacherId(e.target.value)}
//                       required
//                       className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
//                     >
//                       <option value="">Choose Teacher</option>

//                       {teachers.map((teacher) => (
//                         <option
//                           key={teacher.teacher_id}
//                           value={teacher.teacher_id}
//                         >
//                           {teacher.full_name} ({teacher.teacher_id})
//                         </option>
//                       ))}
//                     </select>
//                   </div>

//                   {/* Subject */}
//                   <div>
//                     <label className="mb-2 block text-sm font-medium text-slate-700">
//                       Subject
//                     </label>

//                     <input
//                       type="text"
//                       value={subject}
//                       onChange={(e) => setSubject(e.target.value)}
//                       placeholder="Example: Mathematics"
//                       required
//                       className="w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
//                     />
//                   </div>

//                   {/* Class */}
//                   <div>
//                     <label className="mb-2 block text-sm font-medium text-slate-700">
//                       Select Class
//                     </label>

//                     <select
//                       value={className}
//                       onChange={(e) => {
//                         setClassName(e.target.value);
//                         setSection("");
//                       }}
//                       required
//                       className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
//                     >
//                       <option value="">Choose Class</option>

//                       {classes.map((item) => (
//                         <option
//                           key={item._id || item.class_name}
//                           value={item.class_name}
//                         >
//                           {item.class_name}
//                         </option>
//                       ))}
//                     </select>
//                   </div>

//                   {/* Section */}
//                   <div>
//                     <label className="mb-2 block text-sm font-medium text-slate-700">
//                       Select Section
//                     </label>

//                     <select
//                       value={section}
//                       onChange={(e) => setSection(e.target.value)}
//                       required
//                       disabled={!className}
//                       className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:cursor-not-allowed disabled:bg-slate-100"
//                     >
//                       <option value="">Choose Section</option>

//                       {availableSections.map((item) => (
//                         <option key={item} value={item}>
//                           Section {item}
//                         </option>
//                       ))}
//                     </select>
//                   </div>

//                 </div>

//                 <button
//                   type="submit"
//                   disabled={loading}
//                   className="mt-6 rounded-lg bg-indigo-600 px-6 py-2.5 font-medium text-white transition-colors hover:bg-indigo-700 disabled:opacity-60"
//                 >
//                   {loading
//                     ? "Saving..."
//                     : editingId
//                     ? "Update Assignment"
//                     : "Assign Teacher"}
//                 </button>

//               </form>
//             </div>

//             {/* Assignment Table */}
//             <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

//               <div className="flex items-center justify-between border-b border-slate-200 p-5">
//                 <h2 className="text-lg font-semibold text-slate-800">
//                   All Teacher Assignments
//                 </h2>

//                 <button
//                   type="button"
//                   onClick={() => {
//                     fetchTeachers();
//                     fetchClasses();
//                     fetchAssignments();
//                   }}
//                   className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
//                 >
//                   Refresh
//                 </button>
//               </div>

//               <div className="overflow-x-auto">
//                 <table className="w-full min-w-[700px] text-left">

//                   <thead className="bg-slate-50">
//                     <tr className="text-xs uppercase tracking-wider text-slate-500">
//                       <th className="px-6 py-4">S.No</th>
//                       <th className="px-6 py-4">Teacher</th>
//                       <th className="px-6 py-4">Teacher ID</th>
//                       <th className="px-6 py-4">Subject</th>
//                       <th className="px-6 py-4">Class</th>
//                       <th className="px-6 py-4">Section</th>
//                       <th className="px-6 py-4">Actions</th>
//                     </tr>
//                   </thead>

//                   <tbody className="divide-y divide-slate-100">

//                     {assignments.length === 0 ? (
//                       <tr>
//                         <td
//                           colSpan="7"
//                           className="px-6 py-10 text-center text-sm text-slate-500"
//                         >
//                           No assignments found. Assign a teacher above.
//                         </td>
//                       </tr>
//                     ) : (
//                       assignments.map((item, index) => (
//                         <tr
//                           key={item._id}
//                           className="hover:bg-slate-50"
//                         >
//                           <td className="px-6 py-4 text-sm text-slate-500">
//                             {index + 1}
//                           </td>

//                           <td className="px-6 py-4 text-sm font-semibold text-slate-800">
//                             {getTeacherName(item.teacher_id)}
//                           </td>

//                           <td className="px-6 py-4 text-sm text-slate-600">
//                             {item.teacher_id}
//                           </td>

//                           <td className="px-6 py-4 text-sm text-slate-600">
//                             {item.subject}
//                           </td>

//                           <td className="px-6 py-4 text-sm text-slate-600">
//                             {item.class_name}
//                           </td>

//                           <td className="px-6 py-4">
//                             <span className="rounded-md bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
//                               {item.section}
//                             </span>
//                           </td>

//                           <td className="px-6 py-4">
//                             <div className="flex gap-3">

//                               <button
//                                 type="button"
//                                 onClick={() => handleEdit(item)}
//                                 className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
//                               >
//                                 Edit
//                               </button>

//                               <button
//                                 type="button"
//                                 onClick={() => openDeleteModal(item._id)}
//                                 className="text-sm font-medium text-red-600 hover:text-red-800"
//                               >
//                                 Delete
//                               </button>

//                             </div>
//                           </td>
//                         </tr>
//                       ))
//                     )}

//                   </tbody>
//                 </table>
//               </div>
//             </div>

//           </div>

//           <Footer />
//         </main>
//       </div>

//       {/* Custom Delete Confirmation Modal */}
//       <ConfirmModal
//         isOpen={showDeleteModal}
//         title="Delete Assignment?"
//         message="Are you sure you want to delete this assignment? This action cannot be undone."
//         onConfirm={handleDelete}
//         onCancel={closeDeleteModal}
//         loading={deleteLoading}
//       />

//     </div>
//   );
// }

// export default Assignments;




import { useEffect, useState } from "react";
import Navbar from "../../components/layout/Navbar";
import Sidebar from "../../components/layout/Sidebar";
import Footer from "../../components/layout/Footer";
import ConfirmModal from "../../components/common/ConfirmModal";

function Assignments() {
  const API_URL = "http://127.0.0.1:8000";

  const getAuthHeaders = () => {
    const token = localStorage.getItem("access_token");

    return {
      Authorization: `Bearer ${token}`,
    };
  };

  const [teachers, setTeachers] = useState([]);
  const [classes, setClasses] = useState([]);
  const [assignments, setAssignments] = useState([]);

  const [teacherId, setTeacherId] = useState("");
  const [subject, setSubject] = useState("");
  const [className, setClassName] = useState("");
  const [section, setSection] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Delete modal states
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedAssignmentId, setSelectedAssignmentId] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // Fetch teachers
  const fetchTeachers = async () => {
    try {
      const response = await fetch(`${API_URL}/teachers/`);

      if (!response.ok) {
        throw new Error("Unable to load teachers");
      }

      const data = await response.json();
      setTeachers(data.teachers || []);
    } catch (err) {
      setError(err.message);
    }
  };

  // Fetch classes
  const fetchClasses = async () => {
    try {
      const response = await fetch(`${API_URL}/classes/`);

      if (!response.ok) {
        throw new Error("Unable to load classes");
      }

      const data = await response.json();
      setClasses(data.classes || []);
    } catch (err) {
      setError(err.message);
    }
  };

  // Fetch assignments
  const fetchAssignments = async () => {
    try {
      setError("");

      const response = await fetch(`${API_URL}/assignments/`, {
        headers: getAuthHeaders(),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Unable to load assignments");
      }

      setAssignments(data.assignments || []);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchTeachers();
    fetchClasses();
    fetchAssignments();
  }, []);

  // Get selected class
  const selectedClass = classes.find(
    (item) => item.class_name === className
  );

  const availableSections = selectedClass?.sections || [];

  // Reset form
  const resetForm = () => {
    setTeacherId("");
    setSubject("");
    setClassName("");
    setSection("");
    setEditingId(null);
  };

  // Add or update assignment
  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!teacherId || !subject.trim() || !className || !section) {
      setError("Please fill in all fields.");
      return;
    }

    const payload = {
      teacher_id: teacherId,
      subject: subject.trim(),
      class_name: className,
      section,
    };

    setLoading(true);

    try {
      const isEditing = editingId !== null;

      const response = await fetch(
        isEditing
          ? `${API_URL}/assignments/${editingId}`
          : `${API_URL}/assignments/`,
        {
          method: isEditing ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
            ...getAuthHeaders(),
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Unable to save assignment.");
      }

      setMessage(data.message || "Assignment saved successfully!");

      resetForm();
      await fetchAssignments();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Edit assignment
  const handleEdit = (item) => {
    setTeacherId(item.teacher_id);
    setSubject(item.subject);
    setClassName(item.class_name);
    setSection(item.section);
    setEditingId(item._id);

    setMessage("");
    setError("");
  };

  // Open delete modal
  const openDeleteModal = (id) => {
    setSelectedAssignmentId(id);
    setShowDeleteModal(true);
    setMessage("");
    setError("");
  };

  // Close delete modal
  const closeDeleteModal = () => {
    if (deleteLoading) return;

    setShowDeleteModal(false);
    setSelectedAssignmentId(null);
  };

  // Delete assignment
  const handleDelete = async () => {
    if (!selectedAssignmentId) return;

    const id = selectedAssignmentId;

    setMessage("");
    setError("");
    setDeleteLoading(true);

    try {
      const response = await fetch(`${API_URL}/assignments/${id}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Unable to delete assignment.");
      }

      setMessage(data.message || "Assignment deleted successfully!");

      if (editingId === id) {
        resetForm();
      }

      setShowDeleteModal(false);
      setSelectedAssignmentId(null);

      await fetchAssignments();
    } catch (err) {
      setError(err.message);
      setShowDeleteModal(false);
      setSelectedAssignmentId(null);
    } finally {
      setDeleteLoading(false);
    }
  };

  // Get teacher name
  const getTeacherName = (id) => {
    const teacher = teachers.find((item) => item.teacher_id === id);
    return teacher ? teacher.full_name : id;
  };

  return (
    <div className="h-screen overflow-hidden bg-slate-50 flex flex-col">

      {/* Navbar */}
      <div className="shrink-0">
        <Navbar />
      </div>

      {/* Main Layout */}
      <div className="flex flex-1 min-h-0 overflow-hidden">

        {/* Fixed Sidebar */}
        <div className="hidden md:block h-full shrink-0 overflow-y-auto">
          <Sidebar />
        </div>

        {/* Scrollable Main Content */}
        <main className="min-w-0 min-h-0 flex-1 overflow-y-auto p-6 lg:p-8">
          <div className="mx-auto max-w-7xl">

            {/* Header */}
            <div className="mb-8">
              <p className="text-sm font-medium text-indigo-600">
                Management / Teacher Assignments
              </p>

              <h1 className="mt-2 text-2xl font-bold text-slate-800">
                Teacher Assignment Management
              </h1>

              <p className="mt-1 text-sm text-slate-500">
                Assign teachers to classes, sections and subjects.
              </p>
            </div>

            {/* Summary Cards */}
            <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">

              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-sm text-slate-500">Total Teachers</p>
                <h2 className="mt-2 text-3xl font-bold text-slate-800">
                  {teachers.length}
                </h2>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-sm text-slate-500">Total Classes</p>
                <h2 className="mt-2 text-3xl font-bold text-indigo-600">
                  {classes.length}
                </h2>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-sm text-slate-500">Total Assignments</p>
                <h2 className="mt-2 text-3xl font-bold text-emerald-600">
                  {assignments.length}
                </h2>
              </div>

            </div>

            {/* Assignment Form */}
            <div className="mb-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">

              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-slate-800">
                  {editingId ? "Edit Assignment" : "Assign Teacher"}
                </h2>

                {editingId && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="text-sm font-medium text-slate-500 hover:text-slate-800"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              {message && (
                <div className="mb-4 rounded-lg bg-green-50 p-3 text-sm text-green-700">
                  {message}
                </div>
              )}

              {error && (
                <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                  {/* Teacher */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      Select Teacher
                    </label>

                    <select
                      value={teacherId}
                      onChange={(e) => setTeacherId(e.target.value)}
                      required
                      className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    >
                      <option value="">Choose Teacher</option>

                      {teachers.map((teacher) => (
                        <option
                          key={teacher.teacher_id}
                          value={teacher.teacher_id}
                        >
                          {teacher.full_name} ({teacher.teacher_id})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      Subject
                    </label>

                    <input
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Example: Mathematics"
                      required
                      className="w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    />
                  </div>

                  {/* Class */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      Select Class
                    </label>

                    <select
                      value={className}
                      onChange={(e) => {
                        setClassName(e.target.value);
                        setSection("");
                      }}
                      required
                      className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                    >
                      <option value="">Choose Class</option>

                      {classes.map((item) => (
                        <option
                          key={item._id || item.class_name}
                          value={item.class_name}
                        >
                          {item.class_name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Section */}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      Select Section
                    </label>

                    <select
                      value={section}
                      onChange={(e) => setSection(e.target.value)}
                      required
                      disabled={!className}
                      className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:cursor-not-allowed disabled:bg-slate-100"
                    >
                      <option value="">Choose Section</option>

                      {availableSections.map((item) => (
                        <option key={item} value={item}>
                          Section {item}
                        </option>
                      ))}
                    </select>
                  </div>

                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="mt-6 rounded-lg bg-indigo-600 px-6 py-2.5 font-medium text-white transition-colors hover:bg-indigo-700 disabled:opacity-60"
                >
                  {loading
                    ? "Saving..."
                    : editingId
                    ? "Update Assignment"
                    : "Assign Teacher"}
                </button>
              </form>
            </div>

            {/* Assignment Table */}
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

              <div className="flex items-center justify-between border-b border-slate-200 p-5">
                <h2 className="text-lg font-semibold text-slate-800">
                  All Teacher Assignments
                </h2>

                <button
                  type="button"
                  onClick={() => {
                    fetchTeachers();
                    fetchClasses();
                    fetchAssignments();
                  }}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
                >
                  Refresh
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[700px] text-left">
                  <thead className="bg-slate-50">
                    <tr className="text-xs uppercase tracking-wider text-slate-500">
                      <th className="px-6 py-4">S.No</th>
                      <th className="px-6 py-4">Teacher</th>
                      <th className="px-6 py-4">Teacher ID</th>
                      <th className="px-6 py-4">Subject</th>
                      <th className="px-6 py-4">Class</th>
                      <th className="px-6 py-4">Section</th>
                      <th className="px-6 py-4">Actions</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {assignments.length === 0 ? (
                      <tr>
                        <td
                          colSpan="7"
                          className="px-6 py-10 text-center text-sm text-slate-500"
                        >
                          No assignments found. Assign a teacher above.
                        </td>
                      </tr>
                    ) : (
                      assignments.map((item, index) => (
                        <tr
                          key={item._id}
                          className="hover:bg-slate-50"
                        >
                          <td className="px-6 py-4 text-sm text-slate-500">
                            {index + 1}
                          </td>

                          <td className="px-6 py-4 text-sm font-semibold text-slate-800">
                            {getTeacherName(item.teacher_id)}
                          </td>

                          <td className="px-6 py-4 text-sm text-slate-600">
                            {item.teacher_id}
                          </td>

                          <td className="px-6 py-4 text-sm text-slate-600">
                            {item.subject}
                          </td>

                          <td className="px-6 py-4 text-sm text-slate-600">
                            {item.class_name}
                          </td>

                          <td className="px-6 py-4">
                            <span className="rounded-md bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
                              {item.section}
                            </span>
                          </td>

                          <td className="px-6 py-4">
                            <div className="flex gap-3">
                              <button
                                type="button"
                                onClick={() => handleEdit(item)}
                                className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
                              >
                                Edit
                              </button>

                              <button
                                type="button"
                                onClick={() => openDeleteModal(item._id)}
                                className="text-sm font-medium text-red-600 hover:text-red-800"
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </main>
      </div>

      {/* Footer */}
      <div className="shrink-0">
        <Footer />
      </div>

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={showDeleteModal}
        title="Delete Assignment?"
        message="Are you sure you want to delete this assignment? This action cannot be undone."
        onConfirm={handleDelete}
        onCancel={closeDeleteModal}
        loading={deleteLoading}
      />

    </div>
  );
}

export default Assignments;
