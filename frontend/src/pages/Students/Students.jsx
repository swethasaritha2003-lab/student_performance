// // import { useState, useEffect } from "react"

// // import Navbar from "../../components/layout/Navbar"
// // import Sidebar from "../../components/layout/Sidebar"
// // import Footer from "../../components/layout/Footer"

// // const initialForm = {
// //   student_id: "",
// //   full_name: "",
// //   email: "",
// //   class_name: "",
// //   section: "",
// //   study_hours: "",
// //   attendance: "",
// //   previous_marks: "",
// // }

// // const fields = [
// //   {
// //     name: "student_id",
// //     label: "Student ID",
// //     type: "text",
// //     placeholder: "Enter student ID",
// //   },
// //   {
// //     name: "full_name",
// //     label: "Full Name",
// //     type: "text",
// //     placeholder: "Enter full name",
// //   },
// //   {
// //     name: "email",
// //     label: "Email",
// //     type: "email",
// //     placeholder: "Enter email address",
// //   },
// //   {
// //     name: "class_name",
// //     label: "Class",
// //     type: "text",
// //     placeholder: "Enter class",
// //   },
// //   {
// //     name: "section",
// //     label: "Section",
// //     type: "text",
// //     placeholder: "Enter section",
// //   },
// //   {
// //     name: "study_hours",
// //     label: "Study Hours",
// //     type: "number",
// //     min: "0",
// //     step: "any",
// //     placeholder: "Enter study hours",
// //   },
// //   {
// //     name: "attendance",
// //     label: "Attendance (%)",
// //     type: "number",
// //     min: "0",
// //     max: "100",
// //     placeholder: "Enter attendance",
// //   },
// //   {
// //     name: "previous_marks",
// //     label: "Previous Marks",
// //     type: "number",
// //     min: "0",
// //     max: "100",
// //     placeholder: "Enter previous marks",
// //   },
// // ]

// // function Students() {
// //   const [showForm, setShowForm] = useState(false)
// //   const [studentData, setStudentData] = useState(initialForm)

// //   const [students, setStudents] = useState([])

// //   const [loading, setLoading] = useState(false)
// //   const [fetchLoading, setFetchLoading] = useState(false)

// //   const [message, setMessage] = useState("")
// //   const [error, setError] = useState("")
// //   const [editingStudentId, setEditingStudentId] = useState(null)

// //   // Fetch all students from the backend
// //   const fetchStudents = async () => {
// //     setFetchLoading(true)

// //     try {
// //       const response = await fetch("http://127.0.0.1:8000/students/")

// //       if (!response.ok) {
// //         throw new Error("Failed to fetch students")
// //       }

// //       const data = await response.json()

// //       setStudents(data.students || [])
// //     } catch (err) {
// //       setError(err.message || "Unable to load students.")
// //     } finally {
// //       setFetchLoading(false)
// //     }
// //   }

// //   // Fetch students when the page loads
// //   useEffect(() => {
// //     fetchStudents()
// //   }, [])

// //   // Handle form input changes
// //   const handleChange = (e) => {
// //     const { name, value } = e.target

// //     setStudentData((prev) => ({
// //       ...prev,
// //       [name]: value,
// //     }))
// //   }

// //   // Add a new student
// // //   const handleSubmit = async (e) => {
// // //     e.preventDefault()

// // //     setLoading(true)
// // //     setMessage("")
// // //     setError("")

// // //     const payload = {
// // //       ...studentData,
// // //       study_hours: Number(studentData.study_hours),
// // //       attendance: Number(studentData.attendance),
// // //       previous_marks: Number(studentData.previous_marks),
// // //     }

// // //     try {
// // //       const response = await fetch("http://127.0.0.1:8000/students/", {
// // //         method: "POST",
// // //         headers: {
// // //           "Content-Type": "application/json",
// // //         },
// // //         body: JSON.stringify(payload),
// // //       })

// // //       const data = await response.json()

// // //       if (!response.ok) {
// // //         throw new Error(
// // //           typeof data.detail === "string"
// // //             ? data.detail
// // //             : "Unable to add student. Please check the entered details."
// // //         )
// // //       }

// // //       setMessage("Student added successfully!")

// // //       setStudentData(initialForm)
// // //       setShowForm(false)

// // //       // Refresh the student table after adding
// // //       await fetchStudents()
// // //     } catch (err) {
// // //       setError(err.message || "Something went wrong.")
// // //     } finally {
// // //       setLoading(false)
// // //     }
// // //   }


// // const handleSubmit = async (e) => {
// //   e.preventDefault()

// //   setLoading(true)
// //   setMessage("")
// //   setError("")

// //   const payload = {
// //     ...studentData,
// //     study_hours: Number(studentData.study_hours),
// //     attendance: Number(studentData.attendance),
// //     previous_marks: Number(studentData.previous_marks),
// //   }

// //   try {
// //     // Choose API based on whether we are adding or editing
// //     const url = editingStudentId
// //       ? `http://127.0.0.1:8000/students/${editingStudentId}`
// //       : "http://127.0.0.1:8000/students/"

// //     const response = await fetch(url, {
// //       method: editingStudentId ? "PUT" : "POST",
// //       headers: {
// //         "Content-Type": "application/json",
// //       },
// //       body: JSON.stringify(
// //         editingStudentId
// //           ? {
// //               full_name: payload.full_name,
// //               email: payload.email,
// //               class_name: payload.class_name,
// //               section: payload.section,
// //               study_hours: payload.study_hours,
// //               attendance: payload.attendance,
// //               previous_marks: payload.previous_marks,
// //             }
// //           : payload
// //       ),
// //     })

// //     const data = await response.json()

// //     if (!response.ok) {
// //       throw new Error(
// //         typeof data.detail === "string"
// //           ? data.detail
// //           : "Unable to save student details."
// //       )
// //     }

// //     setMessage(
// //       editingStudentId
// //         ? "Student updated successfully!"
// //         : "Student added successfully!"
// //     )

// //     setStudentData(initialForm)
// //     setEditingStudentId(null)
// //     setShowForm(false)

// //     await fetchStudents()
// //   } catch (err) {
// //     setError(err.message || "Something went wrong.")
// //   } finally {
// //     setLoading(false)
// //   }
// // }
// // const handleEdit = (student) => {
// //   setStudentData({
// //     student_id: student.student_id,
// //     full_name: student.full_name,
// //     email: student.email,
// //     class_name: student.class_name,
// //     section: student.section,
// //     study_hours: student.study_hours,
// //     attendance: student.attendance,
// //     previous_marks: student.previous_marks,
// //   })

// //   setEditingStudentId(student.student_id)
// //   setShowForm(true)
// //   setMessage("")
// //   setError("")
// // }
// // const handleDelete = async (studentId) => {
// //   const confirmDelete = window.confirm(
// //     "Are you sure you want to delete this student?"
// //   )

// //   if (!confirmDelete) return

// //   setMessage("")
// //   setError("")

// //   try {
// //     const response = await fetch(
// //       `http://127.0.0.1:8000/students/${studentId}`,
// //       {
// //         method: "DELETE",
// //       }
// //     )

// //     const data = await response.json()

// //     if (!response.ok) {
// //       throw new Error(
// //         typeof data.detail === "string"
// //           ? data.detail
// //           : "Unable to delete student."
// //       )
// //     }

// //     setMessage("Student deleted successfully!")

// //     await fetchStudents()
// //   } catch (err) {
// //     setError(err.message || "Something went wrong.")
// //   }
// // }

// //   return (
// //     <div className="min-h-screen bg-slate-100 flex flex-col">
// //       <Navbar />

// //       <div className="flex flex-1">
// //         {/* Sidebar */}
// //         <div className="hidden md:block">
// //           <Sidebar />
// //         </div>

// //         {/* Main Content */}
// //         <main className="flex-1 min-w-0 p-4 md:p-6">
// //           <div className="max-w-7xl mx-auto">

// //             {/* Page Heading */}
// //             <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
// //               <div>
// //                 <h1 className="text-2xl font-bold text-slate-800">
// //                   Student Management
// //                 </h1>

// //                 <p className="text-sm text-slate-500 mt-1">
// //                   Manage student details and academic information.
// //                 </p>
// //               </div>

// //               <button
// //                 onClick={() => {
// //                   setShowForm(!showForm)
// //                   setMessage("")
// //                   setError("")
// //                 }}
// //                 className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-medium transition"
// //               >
// //                 {showForm ? "Close Form" : "+ Add Student"}
// //               </button>
// //             </div>

// //             {/* Success Message */}
// //             {message && (
// //               <div className="mb-5 p-3 rounded-lg bg-green-100 border border-green-200 text-green-700 text-sm">
// //                 {message}
// //               </div>
// //             )}

// //             {/* Error Message */}
// //             {error && (
// //               <div className="mb-5 p-3 rounded-lg bg-red-100 border border-red-200 text-red-700 text-sm">
// //                 {error}
// //               </div>
// //             )}

// //             {/* Add Student Form */}
// //             {showForm && (
// //               <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 md:p-6 mb-6">
// //                 {/* <h2 className="text-lg font-semibold text-slate-800 mb-5">
// //                   Add New Student
// //                 </h2> */}
// //                 <h2 className="text-lg font-semibold text-slate-800 mb-5">
// //                     {editingStudentId ? "Edit Student" : "Add New Student"}
// //                     </h2>

// //                 <form onSubmit={handleSubmit}>
// //                   <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
// //                     {fields.map((field) => (
// //                       <div key={field.name}>
// //                         <label
// //                           htmlFor={field.name}
// //                           className="block text-sm font-medium text-slate-700 mb-2"
// //                         >
// //                           {field.label}
// //                         </label>

// //                         <input
// //                           id={field.name}
// //                           name={field.name}
// //                           type={field.type}
// //                           min={field.min}
// //                           max={field.max}
// //                           step={field.step}
// //                           placeholder={field.placeholder}
// //                           value={studentData[field.name]}
// //                           onChange={handleChange}
// //                           required
// //                           className="w-full px-3 py-2.5 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
// //                         />
// //                       </div>
// //                     ))}
// //                   </div>

// //                   <div className="flex flex-col sm:flex-row justify-end gap-3 mt-6">
// //                     <button
// //                       type="button"
// //                       onClick={() => {
// //                         setShowForm(false)
// //                         setStudentData(initialForm)
// //                         setError("")
// //                       }}
// //                       className="px-5 py-2.5 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 font-medium transition"
// //                     >
// //                       Cancel
// //                     </button>

// //                     <button
// //                       type="submit"
// //                       disabled={loading}
// //                       className="px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium disabled:opacity-60 transition"
// //                     >
// //                       {/* {loading ? "Saving..." : "Save Student"} */}
// //                       {loading
// //   ? "Saving..."
// //   : editingStudentId
// //     ? "Update Student"
// //     : "Save Student"}
// //                     </button>
// //                   </div>
// //                 </form>
// //               </div>
// //             )}

// //             {/* Student List */}
// //             <div className="bg-white rounded-xl shadow-sm border border-slate-200">

// //               {/* Table Heading */}
// //               <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
// //                 <div>
// //                   <h2 className="text-lg font-semibold text-slate-800">
// //                     Student List
// //                   </h2>

// //                   <p className="text-sm text-slate-500 mt-1">
// //                     Total Students: {students.length}
// //                   </p>
// //                 </div>

// //                 <button
// //                   onClick={fetchStudents}
// //                   disabled={fetchLoading}
// //                   className="text-sm font-medium text-indigo-600 hover:text-indigo-800 disabled:opacity-50"
// //                 >
// //                   {fetchLoading ? "Refreshing..." : "Refresh List"}
// //                 </button>
// //               </div>

// //               {/* Table */}
// //               <div className="overflow-x-auto">
// //                 <table className="w-full min-w-[950px] text-left">
// //                   <thead className="bg-slate-50">
// //                     <tr>
// //                       <th className="px-5 py-4 text-xs font-semibold text-slate-600 uppercase">
// //                         Student ID
// //                       </th>

// //                       <th className="px-5 py-4 text-xs font-semibold text-slate-600 uppercase">
// //                         Name
// //                       </th>

// //                       <th className="px-5 py-4 text-xs font-semibold text-slate-600 uppercase">
// //                         Email
// //                       </th>

// //                       <th className="px-5 py-4 text-xs font-semibold text-slate-600 uppercase">
// //                         Class
// //                       </th>

// //                       <th className="px-5 py-4 text-xs font-semibold text-slate-600 uppercase">
// //                         Section
// //                       </th>

// //                       <th className="px-5 py-4 text-xs font-semibold text-slate-600 uppercase">
// //                         Attendance
// //                       </th>

// //                       <th className="px-5 py-4 text-xs font-semibold text-slate-600 uppercase">
// //                         Previous Marks
// //                       </th>
// //                         <th className="px-5 py-4 text-xs font-semibold text-slate-600 uppercase">
// //                         Actions
// //                         </th>

// //                     </tr>
// //                   </thead>

// //                   <tbody className="divide-y divide-slate-100">

// //                     {/* Loading State */}
// //                     {fetchLoading && (
// //                       <tr>
// //                         <td
// //                           colSpan="8"
// //                           className="px-5 py-10 text-center text-slate-500"
// //                         >
// //                           Loading students...
// //                         </td>
// //                       </tr>
// //                     )}

// //                     {/* Empty State */}
// //                     {!fetchLoading && students.length === 0 && (
// //                       <tr>
// //                         <td
// //                           colSpan="7"
// //                           className="px-5 py-10 text-center text-slate-500"
// //                         >
// //                           No students found. Add your first student.
// //                         </td>
// //                       </tr>
// //                     )}

// //                     {/* Student Records */}
// //                     {!fetchLoading &&
// //                       students.map((student) => (
// //                         <tr
// //                           key={student._id}
// //                           className="hover:bg-slate-50 transition"
// //                         >
// //                           <td className="px-5 py-4 text-sm font-medium text-indigo-600">
// //                             {student.student_id}
// //                           </td>

// //                           <td className="px-5 py-4 text-sm text-slate-800 font-medium">
// //                             {student.full_name}
// //                           </td>

// //                           <td className="px-5 py-4 text-sm text-slate-600">
// //                             {student.email}
// //                           </td>

// //                           <td className="px-5 py-4 text-sm text-slate-600">
// //                             {student.class_name}
// //                           </td>

// //                           <td className="px-5 py-4 text-sm text-slate-600">
// //                             {student.section}
// //                           </td>

// //                           <td className="px-5 py-4 text-sm text-slate-600">
// //                             {student.attendance}%
// //                           </td>

// //                           <td className="px-5 py-4 text-sm text-slate-600">
// //                             {student.previous_marks}
// //                           </td>
// //                           <td className="px-5 py-4">
// //                             <div className="flex items-center gap-2">
// //                                 <button
// //                                 onClick={() => handleEdit(student)}
// //                                 className="px-3 py-1.5 text-sm font-medium text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition"
// //                                 >
// //                                 Edit
// //                                 </button>

// //                                 <button
// //                                 onClick={() => handleDelete(student.student_id)}
// //                                 className="px-3 py-1.5 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition"
// //                                 >
// //                                 Delete
// //                                 </button>
// //                             </div>
// //                             </td>
// //                         </tr>
// //                       ))}
// //                   </tbody>
// //                 </table>
// //               </div>
// //             </div>

// //           </div>
// //         </main>
// //       </div>

// //       <Footer />
// //     </div>
// //   )
// // }

// // export default Students



// import { useState, useEffect } from "react";

// import Navbar from "../../components/layout/Navbar";
// import Sidebar from "../../components/layout/Sidebar";
// import Footer from "../../components/layout/Footer";
// import ConfirmModal from "../../components/common/ConfirmModal";

// const initialForm = {
//   student_id: "",
//   full_name: "",
//   email: "",
//   class_name: "",
//   section: "",
//   study_hours: "",
//   attendance: "",
//   previous_marks: "",
// };

// const fields = [
//   { name: "student_id", label: "Student ID", type: "text", placeholder: "Enter student ID" },
//   { name: "full_name", label: "Full Name", type: "text", placeholder: "Enter full name" },
//   { name: "email", label: "Email", type: "email", placeholder: "Enter email address" },
//   { name: "class_name", label: "Class", type: "text", placeholder: "Enter class" },
//   { name: "section", label: "Section", type: "text", placeholder: "Enter section" },
//   { name: "study_hours", label: "Study Hours", type: "number", min: "0", step: "any", placeholder: "Enter study hours" },
//   { name: "attendance", label: "Attendance (%)", type: "number", min: "0", max: "100", placeholder: "Enter attendance" },
//   { name: "previous_marks", label: "Previous Marks", type: "number", min: "0", max: "100", placeholder: "Enter previous marks" },
// ];

// function Students() {
//   const [showForm, setShowForm] = useState(false);
//   const [studentData, setStudentData] = useState(initialForm);
//   const [students, setStudents] = useState([]);

//   const [loading, setLoading] = useState(false);
//   const [fetchLoading, setFetchLoading] = useState(false);

//   const [message, setMessage] = useState("");
//   const [error, setError] = useState("");
//   const [editingStudentId, setEditingStudentId] = useState(null);

//   // Delete modal states
//   const [showDeleteModal, setShowDeleteModal] = useState(false);
//   const [selectedStudentId, setSelectedStudentId] = useState(null);
//   const [deleteLoading, setDeleteLoading] = useState(false);

//   // Fetch all students
//   const fetchStudents = async () => {
//     setFetchLoading(true);

//     try {
//       const response = await fetch("http://127.0.0.1:8000/students/");

//       if (!response.ok) {
//         throw new Error("Failed to fetch students");
//       }

//       const data = await response.json();
//       setStudents(data.students || []);
//     } catch (err) {
//       setError(err.message || "Unable to load students.");
//     } finally {
//       setFetchLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchStudents();
//   }, []);

//   // Handle form input changes
//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setStudentData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   // Reset form
//   const resetForm = () => {
//     setStudentData(initialForm);
//     setEditingStudentId(null);
//     setShowForm(false);
//   };

//   // Add or update student
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     setLoading(true);
//     setMessage("");
//     setError("");

//     const payload = {
//       ...studentData,
//       study_hours: Number(studentData.study_hours),
//       attendance: Number(studentData.attendance),
//       previous_marks: Number(studentData.previous_marks),
//     };

//     try {
//       const isEditing = editingStudentId !== null;

//       const url = isEditing
//         ? `http://127.0.0.1:8000/students/${editingStudentId}`
//         : "http://127.0.0.1:8000/students/";

//       const response = await fetch(url, {
//         method: isEditing ? "PUT" : "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(
//           isEditing
//             ? {
//                 full_name: payload.full_name,
//                 email: payload.email,
//                 class_name: payload.class_name,
//                 section: payload.section,
//                 study_hours: payload.study_hours,
//                 attendance: payload.attendance,
//                 previous_marks: payload.previous_marks,
//               }
//             : payload
//         ),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(
//           typeof data.detail === "string"
//             ? data.detail
//             : "Unable to save student details."
//         );
//       }

//       setMessage(
//         isEditing
//           ? "Student updated successfully!"
//           : "Student added successfully!"
//       );

//       resetForm();
//       await fetchStudents();
//     } catch (err) {
//       setError(err.message || "Something went wrong.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Edit student
//   const handleEdit = (student) => {
//     setStudentData({
//       student_id: student.student_id,
//       full_name: student.full_name,
//       email: student.email,
//       class_name: student.class_name,
//       section: student.section,
//       study_hours: student.study_hours,
//       attendance: student.attendance,
//       previous_marks: student.previous_marks,
//     });

//     setEditingStudentId(student.student_id);
//     setShowForm(true);
//     setMessage("");
//     setError("");
//   };

//   // Open delete modal
//   const openDeleteModal = (studentId) => {
//     setSelectedStudentId(studentId);
//     setShowDeleteModal(true);
//     setMessage("");
//     setError("");
//   };

//   // Close delete modal
//   const closeDeleteModal = () => {
//     if (deleteLoading) return;

//     setShowDeleteModal(false);
//     setSelectedStudentId(null);
//   };

//   // Delete student
//   const handleDelete = async () => {
//     if (!selectedStudentId) return;

//     const studentId = selectedStudentId;

//     setDeleteLoading(true);
//     setMessage("");
//     setError("");

//     try {
//       const response = await fetch(
//         `http://127.0.0.1:8000/students/${studentId}`,
//         {
//           method: "DELETE",
//         }
//       );

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(
//           typeof data.detail === "string"
//             ? data.detail
//             : "Unable to delete student."
//         );
//       }

//       setMessage("Student deleted successfully!");

//       if (editingStudentId === studentId) {
//         resetForm();
//       }

//       setShowDeleteModal(false);
//       setSelectedStudentId(null);

//       await fetchStudents();
//     } catch (err) {
//       setError(err.message || "Something went wrong.");
//       setShowDeleteModal(false);
//       setSelectedStudentId(null);
//     } finally {
//       setDeleteLoading(false);
//     }
//   };

//   return (
//     <div className="h-screen overflow-hidden bg-slate-100 flex flex-col">

//       {/* Navbar */}
//       <div className="shrink-0">
//         <Navbar />
//       </div>

//       {/* Main Layout */}
//       <div className="flex flex-1 min-h-0 overflow-hidden">

//         {/* Fixed Sidebar */}
//         <div className="hidden md:block h-full shrink-0 overflow-y-auto">
//           <Sidebar />
//         </div>

//         {/* Scrollable Main Content */}
//         <main className="flex-1 min-w-0 min-h-0 overflow-y-auto p-4 md:p-6">
//           <div className="max-w-7xl mx-auto">

//             {/* Page Heading */}
//             <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
//               <div>
//                 <h1 className="text-2xl font-bold text-slate-800">
//                   Student Management
//                 </h1>

//                 <p className="text-sm text-slate-500 mt-1">
//                   Manage student details and academic information.
//                 </p>
//               </div>

//               <button
//                 type="button"
//                 onClick={() => {
//                   if (showForm) {
//                     resetForm();
//                   } else {
//                     setShowForm(true);
//                   }

//                   setMessage("");
//                   setError("");
//                 }}
//                 className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-medium transition"
//               >
//                 {showForm ? "Close Form" : "+ Add Student"}
//               </button>
//             </div>

//             {/* Success Message */}
//             {message && (
//               <div className="mb-5 p-3 rounded-lg bg-green-100 border border-green-200 text-green-700 text-sm">
//                 {message}
//               </div>
//             )}

//             {/* Error Message */}
//             {error && (
//               <div className="mb-5 p-3 rounded-lg bg-red-100 border border-red-200 text-red-700 text-sm">
//                 {error}
//               </div>
//             )}

//             {/* Add / Edit Student Form */}
//             {showForm && (
//               <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 md:p-6 mb-6">
//                 <h2 className="text-lg font-semibold text-slate-800 mb-5">
//                   {editingStudentId ? "Edit Student" : "Add New Student"}
//                 </h2>

//                 <form onSubmit={handleSubmit}>
//                   <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
//                     {fields.map((field) => (
//                       <div key={field.name}>
//                         <label
//                           htmlFor={field.name}
//                           className="block text-sm font-medium text-slate-700 mb-2"
//                         >
//                           {field.label}
//                         </label>

//                         <input
//                           id={field.name}
//                           name={field.name}
//                           type={field.type}
//                           min={field.min}
//                           max={field.max}
//                           step={field.step}
//                           placeholder={field.placeholder}
//                           value={studentData[field.name]}
//                           onChange={handleChange}
//                           disabled={
//                             field.name === "student_id" &&
//                             editingStudentId !== null
//                           }
//                           required
//                           className="w-full px-3 py-2.5 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm disabled:bg-slate-100 disabled:cursor-not-allowed"
//                         />
//                       </div>
//                     ))}
//                   </div>

//                   <div className="flex flex-col sm:flex-row justify-end gap-3 mt-6">
//                     <button
//                       type="button"
//                       onClick={() => {
//                         resetForm();
//                         setError("");
//                       }}
//                       className="px-5 py-2.5 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 font-medium transition"
//                     >
//                       Cancel
//                     </button>

//                     <button
//                       type="submit"
//                       disabled={loading}
//                       className="px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium disabled:opacity-60 transition"
//                     >
//                       {loading
//                         ? "Saving..."
//                         : editingStudentId
//                         ? "Update Student"
//                         : "Save Student"}
//                     </button>
//                   </div>
//                 </form>
//               </div>
//             )}

//             {/* Student List */}
//             <div className="bg-white rounded-xl shadow-sm border border-slate-200">

//               {/* Table Heading */}
//               <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
//                 <div>
//                   <h2 className="text-lg font-semibold text-slate-800">
//                     Student List
//                   </h2>

//                   <p className="text-sm text-slate-500 mt-1">
//                     Total Students: {students.length}
//                   </p>
//                 </div>

//                 <button
//                   type="button"
//                   onClick={fetchStudents}
//                   disabled={fetchLoading}
//                   className="text-sm font-medium text-indigo-600 hover:text-indigo-800 disabled:opacity-50"
//                 >
//                   {fetchLoading ? "Refreshing..." : "Refresh List"}
//                 </button>
//               </div>

//               {/* Table */}
//               <div className="overflow-x-auto">
//                 <table className="w-full min-w-[950px] text-left">
//                   <thead className="bg-slate-50">
//                     <tr>
//                       {[
//                         "Student ID",
//                         "Name",
//                         "Email",
//                         "Class",
//                         "Section",
//                         "Attendance",
//                         "Previous Marks",
//                         "Actions",
//                       ].map((heading) => (
//                         <th
//                           key={heading}
//                           className="px-5 py-4 text-xs font-semibold text-slate-600 uppercase"
//                         >
//                           {heading}
//                         </th>
//                       ))}
//                     </tr>
//                   </thead>

//                   <tbody className="divide-y divide-slate-100">

//                     {fetchLoading && (
//                       <tr>
//                         <td
//                           colSpan="8"
//                           className="px-5 py-10 text-center text-slate-500"
//                         >
//                           Loading students...
//                         </td>
//                       </tr>
//                     )}

//                     {!fetchLoading && students.length === 0 && (
//                       <tr>
//                         <td
//                           colSpan="8"
//                           className="px-5 py-10 text-center text-slate-500"
//                         >
//                           No students found. Add your first student.
//                         </td>
//                       </tr>
//                     )}

//                     {!fetchLoading &&
//                       students.map((student) => (
//                         <tr
//                           key={student._id || student.student_id}
//                           className="hover:bg-slate-50 transition"
//                         >
//                           <td className="px-5 py-4 text-sm font-medium text-indigo-600">
//                             {student.student_id}
//                           </td>

//                           <td className="px-5 py-4 text-sm text-slate-800 font-medium">
//                             {student.full_name}
//                           </td>

//                           <td className="px-5 py-4 text-sm text-slate-600">
//                             {student.email}
//                           </td>

//                           <td className="px-5 py-4 text-sm text-slate-600">
//                             {student.class_name}
//                           </td>

//                           <td className="px-5 py-4 text-sm text-slate-600">
//                             {student.section}
//                           </td>

//                           <td className="px-5 py-4 text-sm text-slate-600">
//                             {student.attendance}%
//                           </td>

//                           <td className="px-5 py-4 text-sm text-slate-600">
//                             {student.previous_marks}
//                           </td>

//                           <td className="px-5 py-4">
//                             <div className="flex items-center gap-2">
//                               <button
//                                 type="button"
//                                 onClick={() => handleEdit(student)}
//                                 className="px-3 py-1.5 text-sm font-medium text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition"
//                               >
//                                 Edit
//                               </button>

//                               <button
//                                 type="button"
//                                 onClick={() =>
//                                   openDeleteModal(student.student_id)
//                                 }
//                                 className="px-3 py-1.5 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition"
//                               >
//                                 Delete
//                               </button>
//                             </div>
//                           </td>
//                         </tr>
//                       ))}
//                   </tbody>
//                 </table>
//               </div>
//             </div>

//           </div>
//         </main>
//       </div>

//       {/* Footer */}
//       <div className="shrink-0">
//         <Footer />
//       </div>

//       {/* Delete Confirmation Modal */}
//       <ConfirmModal
//         isOpen={showDeleteModal}
//         title="Delete Student?"
//         message={`Are you sure you want to delete student ${selectedStudentId || ""}? This action cannot be undone.`}
//         onConfirm={handleDelete}
//         onCancel={closeDeleteModal}
//         loading={deleteLoading}
//       />

//     </div>
//   );
// }

// export default Students;



import { useState, useEffect } from "react";

import Navbar from "../../components/layout/Navbar";
import Sidebar from "../../components/layout/Sidebar";
import Footer from "../../components/layout/Footer";
import ConfirmModal from "../../components/common/ConfirmModal";

const API_URL = "http://127.0.0.1:8000";

const initialForm = {
  student_id: "",
  full_name: "",
  email: "",
  class_name: "",
  section: "",
};

const fields = [
  { name: "student_id", label: "Student ID", placeholder: "Enter student ID" },
  { name: "full_name", label: "Full Name", placeholder: "Enter full name" },
  { name: "email", label: "Email", type: "email", placeholder: "Enter email address" },
  { name: "class_name", label: "Class", placeholder: "Enter class" },
  { name: "section", label: "Section", placeholder: "Enter section" },
];

function Students() {
  const [showForm, setShowForm] = useState(false);
  const [studentData, setStudentData] = useState(initialForm);
  const [students, setStudents] = useState([]);

  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [editingStudentId, setEditingStudentId] = useState(null);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedStudentId, setSelectedStudentId] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // Fetch all students
  const fetchStudents = async () => {
    setFetchLoading(true);

    try {
      const response = await fetch(`${API_URL}/students/`);

      if (!response.ok) {
        throw new Error("Failed to fetch students");
      }

      const data = await response.json();
      setStudents(data.students || []);
    } catch (err) {
      setError(err.message || "Unable to load students.");
    } finally {
      setFetchLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setStudentData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setStudentData(initialForm);
    setEditingStudentId(null);
    setShowForm(false);
  };

  // Add or update student
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setError("");

    try {
      const isEditing = editingStudentId !== null;

      const url = isEditing
        ? `${API_URL}/students/${editingStudentId}`
        : `${API_URL}/students/`;

      const payload = isEditing
        ? {
            full_name: studentData.full_name,
            email: studentData.email,
            class_name: studentData.class_name,
            section: studentData.section,
          }
        : studentData;

      const response = await fetch(url, {
        method: isEditing ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          typeof data.detail === "string"
            ? data.detail
            : "Unable to save student details."
        );
      }

      setMessage(
        isEditing
          ? "Student updated successfully!"
          : "Student added successfully!"
      );

      resetForm();
      await fetchStudents();
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  // Edit student
  const handleEdit = (student) => {
    setStudentData({
      student_id: student.student_id || "",
      full_name: student.full_name || "",
      email: student.email || "",
      class_name: student.class_name || "",
      section: student.section || "",
    });

    setEditingStudentId(student.student_id);
    setShowForm(true);
    setMessage("");
    setError("");
  };

  const openDeleteModal = (studentId) => {
    setSelectedStudentId(studentId);
    setShowDeleteModal(true);
    setMessage("");
    setError("");
  };

  const closeDeleteModal = () => {
    if (deleteLoading) return;

    setShowDeleteModal(false);
    setSelectedStudentId(null);
  };

  // Delete student
  const handleDelete = async () => {
    if (!selectedStudentId) return;

    const studentId = selectedStudentId;

    setDeleteLoading(true);
    setMessage("");
    setError("");

    try {
      const response = await fetch(
        `${API_URL}/students/${studentId}`,
        { method: "DELETE" }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          typeof data.detail === "string"
            ? data.detail
            : "Unable to delete student."
        );
      }

      setMessage("Student deleted successfully!");

      if (editingStudentId === studentId) {
        resetForm();
      }

      setShowDeleteModal(false);
      setSelectedStudentId(null);

      await fetchStudents();
    } catch (err) {
      setError(err.message || "Something went wrong.");
      setShowDeleteModal(false);
      setSelectedStudentId(null);
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <div className="h-screen overflow-hidden bg-slate-100 flex flex-col">
      <div className="shrink-0">
        <Navbar />
      </div>

      <div className="flex flex-1 min-h-0 overflow-hidden">
        <div className="hidden md:block h-full shrink-0 overflow-y-auto">
          <Sidebar />
        </div>

        <main className="flex-1 min-w-0 min-h-0 overflow-y-auto p-4 md:p-6">
          <div className="max-w-7xl mx-auto">

            {/* Page Heading */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <div>
                <h1 className="text-2xl font-bold text-slate-800">
                  Student Management
                </h1>
                <p className="text-sm text-slate-500 mt-1">
                  Manage student profiles, classes and sections.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (showForm) {
                    resetForm();
                  } else {
                    setShowForm(true);
                  }

                  setMessage("");
                  setError("");
                }}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-medium transition"
              >
                {showForm ? "Close Form" : "+ Add Student"}
              </button>
            </div>

            {message && (
              <div className="mb-5 p-3 rounded-lg bg-green-100 border border-green-200 text-green-700 text-sm">
                {message}
              </div>
            )}

            {error && (
              <div className="mb-5 p-3 rounded-lg bg-red-100 border border-red-200 text-red-700 text-sm">
                {error}
              </div>
            )}

            {/* Add / Edit Student Form */}
            {showForm && (
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 md:p-6 mb-6">
                <h2 className="text-lg font-semibold text-slate-800 mb-5">
                  {editingStudentId ? "Edit Student" : "Add New Student"}
                </h2>

                <form onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {fields.map((field) => (
                      <div key={field.name}>
                        <label
                          htmlFor={field.name}
                          className="block text-sm font-medium text-slate-700 mb-2"
                        >
                          {field.label}
                        </label>

                        <input
                          id={field.name}
                          name={field.name}
                          type={field.type || "text"}
                          placeholder={field.placeholder}
                          value={studentData[field.name]}
                          onChange={handleChange}
                          disabled={
                            field.name === "student_id" &&
                            editingStudentId !== null
                          }
                          required
                          className="w-full px-3 py-2.5 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm disabled:bg-slate-100 disabled:cursor-not-allowed"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row justify-end gap-3 mt-6">
                    <button
                      type="button"
                      onClick={() => {
                        resetForm();
                        setError("");
                      }}
                      className="px-5 py-2.5 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 font-medium transition"
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      disabled={loading}
                      className="px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium disabled:opacity-60 transition"
                    >
                      {loading
                        ? "Saving..."
                        : editingStudentId
                        ? "Update Student"
                        : "Save Student"}
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Student List */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200">
              <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <h2 className="text-lg font-semibold text-slate-800">
                    Student List
                  </h2>
                  <p className="text-sm text-slate-500 mt-1">
                    Total Students: {students.length}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={fetchStudents}
                  disabled={fetchLoading}
                  className="text-sm font-medium text-indigo-600 hover:text-indigo-800 disabled:opacity-50"
                >
                  {fetchLoading ? "Refreshing..." : "Refresh List"}
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[800px] text-left">
                  <thead className="bg-slate-50">
                    <tr>
                      {[
                        "Student ID",
                        "Name",
                        "Email",
                        "Class",
                        "Section",
                        "Actions",
                      ].map((heading) => (
                        <th
                          key={heading}
                          className="px-5 py-4 text-xs font-semibold text-slate-600 uppercase"
                        >
                          {heading}
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {fetchLoading && (
                      <tr>
                        <td colSpan="6" className="px-5 py-10 text-center text-slate-500">
                          Loading students...
                        </td>
                      </tr>
                    )}

                    {!fetchLoading && students.length === 0 && (
                      <tr>
                        <td colSpan="6" className="px-5 py-10 text-center text-slate-500">
                          No students found. Add your first student.
                        </td>
                      </tr>
                    )}

                    {!fetchLoading &&
                      students.map((student) => (
                        <tr
                          key={student._id || student.student_id}
                          className="hover:bg-slate-50 transition"
                        >
                          <td className="px-5 py-4 text-sm font-medium text-indigo-600">
                            {student.student_id}
                          </td>

                          <td className="px-5 py-4 text-sm text-slate-800 font-medium">
                            {student.full_name}
                          </td>

                          <td className="px-5 py-4 text-sm text-slate-600">
                            {student.email}
                          </td>

                          <td className="px-5 py-4 text-sm text-slate-600">
                            {student.class_name}
                          </td>

                          <td className="px-5 py-4 text-sm text-slate-600">
                            {student.section}
                          </td>

                          <td className="px-5 py-4">
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => handleEdit(student)}
                                className="px-3 py-1.5 text-sm font-medium text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition"
                              >
                                Edit
                              </button>

                              <button
                                type="button"
                                onClick={() => openDeleteModal(student.student_id)}
                                className="px-3 py-1.5 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition"
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </main>
      </div>

      <div className="shrink-0">
        <Footer />
      </div>

      <ConfirmModal
        isOpen={showDeleteModal}
        title="Delete Student?"
        message={`Are you sure you want to delete student ${selectedStudentId || ""}? This action cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={closeDeleteModal}
        loading={deleteLoading}
      />
    </div>
  );
}

export default Students;
