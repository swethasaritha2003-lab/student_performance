// // import { useEffect, useState } from "react";
// // import Navbar from "../../components/layout/Navbar";
// // import Sidebar from "../../components/layout/Sidebar";
// // import Footer from "../../components/layout/Footer";
// // import ConfirmModal from "../../components/common/ConfirmModal";

// // function Classes() {
// //   const [classes, setClasses] = useState([]);
// //   const [className, setClassName] = useState("");
// //   const [sections, setSections] = useState([""]);
// //   const [editingClassName, setEditingClassName] = useState(null);
// //   const [loading, setLoading] = useState(false);
// //   const [message, setMessage] = useState("");
// //   const [error, setError] = useState("");

// //   // Delete modal states
// //   const [showDeleteModal, setShowDeleteModal] = useState(false);
// //   const [selectedClassName, setSelectedClassName] = useState(null);
// //   const [deleteLoading, setDeleteLoading] = useState(false);

// //   const API_URL = "http://127.0.0.1:8000/classes/";

// //   // Fetch all classes
// //   const fetchClasses = async () => {
// //     try {
// //       const response = await fetch(API_URL);

// //       if (!response.ok) {
// //         throw new Error("Failed to fetch classes");
// //       }

// //       const data = await response.json();
// //       setClasses(data.classes || []);
// //     } catch (err) {
// //       setError(err.message);
// //     }
// //   };

// //   useEffect(() => {
// //     fetchClasses();
// //   }, []);

// //   // Add another section input
// //   const addSection = () => {
// //     setSections([...sections, ""]);
// //   };

// //   // Update section value
// //   const handleSectionChange = (index, value) => {
// //     const updatedSections = [...sections];
// //     updatedSections[index] = value;
// //     setSections(updatedSections);
// //   };

// //   // Remove section input
// //   const removeSection = (index) => {
// //     if (sections.length === 1) return;
// //     setSections(sections.filter((_, i) => i !== index));
// //   };

// //   // Reset form
// //   const resetForm = () => {
// //     setClassName("");
// //     setSections([""]);
// //     setEditingClassName(null);
// //   };

// //   // Add or update class
// //   const handleSubmit = async (e) => {
// //     e.preventDefault();

// //     setMessage("");
// //     setError("");

// //     const cleanedClassName = className.trim();
// //     const cleanedSections = sections
// //       .map((section) => section.trim())
// //       .filter(Boolean);

// //     if (!cleanedClassName || cleanedSections.length === 0) {
// //       setError("Please enter a class name and at least one section.");
// //       return;
// //     }

// //     if (
// //       new Set(cleanedSections.map((s) => s.toLowerCase())).size !==
// //       cleanedSections.length
// //     ) {
// //       setError("Duplicate sections are not allowed.");
// //       return;
// //     }

// //     const payload = {
// //       class_name: cleanedClassName,
// //       sections: cleanedSections,
// //     };

// //     setLoading(true);

// //     try {
// //       const isEditing = editingClassName !== null;

// //       const response = await fetch(
// //         isEditing
// //           ? `${API_URL}${encodeURIComponent(editingClassName)}`
// //           : API_URL,
// //         {
// //           method: isEditing ? "PUT" : "POST",
// //           headers: {
// //             "Content-Type": "application/json",
// //           },
// //           body: JSON.stringify(payload),
// //         }
// //       );

// //       const data = await response.json();

// //       if (!response.ok) {
// //         throw new Error(data.detail || "Unable to save class.");
// //       }

// //       setMessage(data.message || "Class saved successfully!");
// //       resetForm();
// //       await fetchClasses();
// //     } catch (err) {
// //       setError(err.message);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   // Edit class
// //   const handleEdit = (classItem) => {
// //     setClassName(classItem.class_name);
// //     setSections(classItem.sections || [""]);
// //     setEditingClassName(classItem.class_name);
// //     setMessage("");
// //     setError("");

// //     window.scrollTo({ top: 0, behavior: "smooth" });
// //   };

// //   // Open delete modal
// //   const openDeleteModal = (name) => {
// //     setSelectedClassName(name);
// //     setShowDeleteModal(true);
// //     setMessage("");
// //     setError("");
// //   };

// //   // Close delete modal
// //   const closeDeleteModal = () => {
// //     if (deleteLoading) return;

// //     setShowDeleteModal(false);
// //     setSelectedClassName(null);
// //   };

// //   // Delete class
// //   const handleDelete = async () => {
// //     if (!selectedClassName) return;

// //     const name = selectedClassName;

// //     setMessage("");
// //     setError("");
// //     setDeleteLoading(true);

// //     try {
// //       const response = await fetch(
// //         `${API_URL}${encodeURIComponent(name)}`,
// //         { method: "DELETE" }
// //       );

// //       const data = await response.json();

// //       if (!response.ok) {
// //         throw new Error(data.detail || "Unable to delete class.");
// //       }

// //       setMessage(data.message || "Class deleted successfully!");

// //       if (editingClassName === name) {
// //         resetForm();
// //       }

// //       setShowDeleteModal(false);
// //       setSelectedClassName(null);

// //       await fetchClasses();
// //     } catch (err) {
// //       setError(err.message);
// //       setShowDeleteModal(false);
// //       setSelectedClassName(null);
// //     } finally {
// //       setDeleteLoading(false);
// //     }
// //   };

// //   return (
// //     <div className="min-h-screen bg-slate-50">
// //       <Navbar />

// //       <div className="flex">
// //         <Sidebar />

// //         <main className="min-w-0 flex-1 p-6 lg:p-8">
// //           <div className="mx-auto max-w-7xl">

// //             {/* Page Header */}
// //             <div className="mb-8">
// //               <p className="text-sm font-medium text-indigo-600">
// //                 Management / Classes
// //               </p>

// //               <h1 className="mt-2 text-2xl font-bold text-slate-800">
// //                 Class & Section Management
// //               </h1>

// //               <p className="mt-1 text-sm text-slate-500">
// //                 Manage classes and their sections.
// //               </p>
// //             </div>

// //             {/* Summary Card */}
// //             <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
// //               <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
// //                 <p className="text-sm text-slate-500">Total Classes</p>
// //                 <h2 className="mt-2 text-3xl font-bold text-slate-800">
// //                   {classes.length}
// //                 </h2>
// //               </div>

// //               <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
// //                 <p className="text-sm text-slate-500">Total Sections</p>
// //                 <h2 className="mt-2 text-3xl font-bold text-indigo-600">
// //                   {classes.reduce(
// //                     (total, item) => total + (item.sections?.length || 0),
// //                     0
// //                   )}
// //                 </h2>
// //               </div>
// //             </div>

// //             {/* Add / Edit Form */}
// //             <div className="mb-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
// //               <div className="mb-5 flex items-center justify-between">
// //                 <h2 className="text-lg font-semibold text-slate-800">
// //                   {editingClassName ? "Edit Class" : "Add New Class"}
// //                 </h2>

// //                 {editingClassName && (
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
// //                 <div className="mb-5">
// //                   <label className="mb-2 block text-sm font-medium text-slate-700">
// //                     Class Name
// //                   </label>

// //                   <input
// //                     type="text"
// //                     value={className}
// //                     onChange={(e) => setClassName(e.target.value)}
// //                     placeholder="Example: Class 10"
// //                     required
// //                     className="w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
// //                   />
// //                 </div>

// //                 <div className="mb-5">
// //                   <div className="mb-3 flex items-center justify-between">
// //                     <label className="text-sm font-medium text-slate-700">
// //                       Sections
// //                     </label>

// //                     <button
// //                       type="button"
// //                       onClick={addSection}
// //                       className="rounded-lg bg-indigo-50 px-3 py-2 text-sm font-medium text-indigo-600 hover:bg-indigo-100"
// //                     >
// //                       + Add Section
// //                     </button>
// //                   </div>

// //                   <div className="space-y-3">
// //                     {sections.map((section, index) => (
// //                       <div key={index} className="flex gap-3">
// //                         <input
// //                           type="text"
// //                           value={section}
// //                           onChange={(e) =>
// //                             handleSectionChange(index, e.target.value)
// //                           }
// //                           placeholder={`Section ${index + 1} (Example: A)`}
// //                           required
// //                           className="w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
// //                         />

// //                         <button
// //                           type="button"
// //                           onClick={() => removeSection(index)}
// //                           disabled={sections.length === 1}
// //                           className="rounded-lg border border-red-200 px-4 text-red-500 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-30"
// //                         >
// //                           Remove
// //                         </button>
// //                       </div>
// //                     ))}
// //                   </div>
// //                 </div>

// //                 <button
// //                   type="submit"
// //                   disabled={loading}
// //                   className="rounded-lg bg-indigo-600 px-6 py-2.5 font-medium text-white hover:bg-indigo-700 disabled:opacity-60"
// //                 >
// //                   {loading
// //                     ? "Saving..."
// //                     : editingClassName
// //                     ? "Update Class"
// //                     : "Save Class"}
// //                 </button>
// //               </form>
// //             </div>

// //             {/* Classes Table */}
// //             <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
// //               <div className="flex items-center justify-between border-b border-slate-200 p-5">
// //                 <h2 className="text-lg font-semibold text-slate-800">
// //                   All Classes
// //                 </h2>

// //                 <button
// //                   type="button"
// //                   onClick={fetchClasses}
// //                   className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
// //                 >
// //                   Refresh
// //                 </button>
// //               </div>

// //               <div className="overflow-x-auto">
// //                 <table className="w-full min-w-[650px] text-left">
// //                   <thead className="bg-slate-50">
// //                     <tr className="text-xs uppercase tracking-wider text-slate-500">
// //                       <th className="px-6 py-4">S.No</th>
// //                       <th className="px-6 py-4">Class Name</th>
// //                       <th className="px-6 py-4">Sections</th>
// //                       <th className="px-6 py-4">Total Sections</th>
// //                       <th className="px-6 py-4">Actions</th>
// //                     </tr>
// //                   </thead>

// //                   <tbody className="divide-y divide-slate-100">
// //                     {classes.length === 0 ? (
// //                       <tr>
// //                         <td
// //                           colSpan="5"
// //                           className="px-6 py-10 text-center text-sm text-slate-500"
// //                         >
// //                           No classes found. Add your first class above.
// //                         </td>
// //                       </tr>
// //                     ) : (
// //                       classes.map((item, index) => (
// //                         <tr
// //                           key={item._id || item.class_name}
// //                           className="hover:bg-slate-50"
// //                         >
// //                           <td className="px-6 py-4 text-sm text-slate-500">
// //                             {index + 1}
// //                           </td>

// //                           <td className="px-6 py-4 text-sm font-semibold text-slate-800">
// //                             {item.class_name}
// //                           </td>

// //                           <td className="px-6 py-4">
// //                             <div className="flex flex-wrap gap-2">
// //                               {(item.sections || []).map((section) => (
// //                                 <span
// //                                   key={section}
// //                                   className="rounded-md bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700"
// //                                 >
// //                                   {section}
// //                                 </span>
// //                               ))}
// //                             </div>
// //                           </td>

// //                           <td className="px-6 py-4 text-sm text-slate-600">
// //                             {item.sections?.length || 0}
// //                           </td>

// //                           <td className="px-6 py-4">
// //                             <div className="flex gap-3">
// //                               <button
// //                                 type="button"
// //                                 onClick={() => handleEdit(item)}
// //                                 className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
// //                               >
// //                                 Edit
// //                               </button>

// //                               <button
// //                                 type="button"
// //                                 onClick={() =>
// //                                   openDeleteModal(item.class_name)
// //                                 }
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

          
// //         </main>
// //       </div>
// //       <Footer />

// //       {/* Custom Delete Confirmation Modal */}
// //       <ConfirmModal
// //         isOpen={showDeleteModal}
// //         title="Delete Class?"
// //         message={`Are you sure you want to delete ${selectedClassName || "this class"}? This action cannot be undone.`}
// //         onConfirm={handleDelete}
// //         onCancel={closeDeleteModal}
// //         loading={deleteLoading}
// //       />
// //     </div>
// //   );
// // }

// // export default Classes;



// import { useEffect, useRef, useState } from "react";
// import Navbar from "../../components/layout/Navbar";
// import Sidebar from "../../components/layout/Sidebar";
// import Footer from "../../components/layout/Footer";
// import ConfirmModal from "../../components/common/ConfirmModal";

// function Classes() {
//   const [classes, setClasses] = useState([]);
//   const [className, setClassName] = useState("");
//   const [sections, setSections] = useState([""]);
//   const [editingClassName, setEditingClassName] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState("");
//   const [error, setError] = useState("");

//   // Main scroll container ref
//   const mainRef = useRef(null);

//   // Delete modal states
//   const [showDeleteModal, setShowDeleteModal] = useState(false);
//   const [selectedClassName, setSelectedClassName] = useState(null);
//   const [deleteLoading, setDeleteLoading] = useState(false);

//   const API_URL = "http://127.0.0.1:8000/classes/";

//   // Fetch all classes
//   const fetchClasses = async () => {
//     try {
//       const response = await fetch(API_URL);

//       if (!response.ok) {
//         throw new Error("Failed to fetch classes");
//       }

//       const data = await response.json();
//       setClasses(data.classes || []);
//     } catch (err) {
//       setError(err.message);
//     }
//   };

//   useEffect(() => {
//     fetchClasses();
//   }, []);

//   // Add another section input
//   const addSection = () => {
//     setSections([...sections, ""]);
//   };

//   // Update section value
//   const handleSectionChange = (index, value) => {
//     const updatedSections = [...sections];
//     updatedSections[index] = value;
//     setSections(updatedSections);
//   };

//   // Remove section input
//   const removeSection = (index) => {
//     if (sections.length === 1) return;
//     setSections(sections.filter((_, i) => i !== index));
//   };

//   // Reset form
//   const resetForm = () => {
//     setClassName("");
//     setSections([""]);
//     setEditingClassName(null);
//   };

//   // Add or update class
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     setMessage("");
//     setError("");

//     const cleanedClassName = className.trim();
//     const cleanedSections = sections
//       .map((section) => section.trim())
//       .filter(Boolean);

//     if (!cleanedClassName || cleanedSections.length === 0) {
//       setError("Please enter a class name and at least one section.");
//       return;
//     }

//     if (
//       new Set(cleanedSections.map((s) => s.toLowerCase())).size !==
//       cleanedSections.length
//     ) {
//       setError("Duplicate sections are not allowed.");
//       return;
//     }

//     const payload = {
//       class_name: cleanedClassName,
//       sections: cleanedSections,
//     };

//     setLoading(true);

//     try {
//       const isEditing = editingClassName !== null;

//       const response = await fetch(
//         isEditing
//           ? `${API_URL}${encodeURIComponent(editingClassName)}`
//           : API_URL,
//         {
//           method: isEditing ? "PUT" : "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify(payload),
//         }
//       );

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.detail || "Unable to save class.");
//       }

//       setMessage(data.message || "Class saved successfully!");
//       resetForm();
//       await fetchClasses();
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Edit class
//   const handleEdit = (classItem) => {
//     setClassName(classItem.class_name);
//     setSections(classItem.sections || [""]);
//     setEditingClassName(classItem.class_name);
//     setMessage("");
//     setError("");

//     // Scroll the main container (not window) to top
//     mainRef.current?.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   // Open delete modal
//   const openDeleteModal = (name) => {
//     setSelectedClassName(name);
//     setShowDeleteModal(true);
//     setMessage("");
//     setError("");
//   };

//   // Close delete modal
//   const closeDeleteModal = () => {
//     if (deleteLoading) return;

//     setShowDeleteModal(false);
//     setSelectedClassName(null);
//   };

//   // Delete class
//   const handleDelete = async () => {
//     if (!selectedClassName) return;

//     const name = selectedClassName;

//     setMessage("");
//     setError("");
//     setDeleteLoading(true);

//     try {
//       const response = await fetch(
//         `${API_URL}${encodeURIComponent(name)}`,
//         { method: "DELETE" }
//       );

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.detail || "Unable to delete class.");
//       }

//       setMessage(data.message || "Class deleted successfully!");

//       if (editingClassName === name) {
//         resetForm();
//       }

//       setShowDeleteModal(false);
//       setSelectedClassName(null);

//       await fetchClasses();
//     } catch (err) {
//       setError(err.message);
//       setShowDeleteModal(false);
//       setSelectedClassName(null);
//     } finally {
//       setDeleteLoading(false);
//     }
//   };

//   return (
//     <div className="flex h-screen flex-col overflow-hidden bg-slate-50">
//       {/* Navbar - fixed at top */}
//       <div className="shrink-0">
//         <Navbar />
//       </div>

//       {/* Sidebar + Main - fills remaining height */}
//       <div className="flex min-h-0 flex-1">
//         <Sidebar />

//         {/* Only this area scrolls */}
//         <main
//           ref={mainRef}
//           className="min-w-0 flex-1 overflow-y-auto p-6 lg:p-8"
//         >
//           <div className="mx-auto max-w-7xl">

//             {/* Page Header */}
//             <div className="mb-8">
//               <p className="text-sm font-medium text-indigo-600">
//                 Management / Classes
//               </p>

//               <h1 className="mt-2 text-2xl font-bold text-slate-800">
//                 Class & Section Management
//               </h1>

//               <p className="mt-1 text-sm text-slate-500">
//                 Manage classes and their sections.
//               </p>
//             </div>

//             {/* Summary Card */}
//             <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
//               <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
//                 <p className="text-sm text-slate-500">Total Classes</p>
//                 <h2 className="mt-2 text-3xl font-bold text-slate-800">
//                   {classes.length}
//                 </h2>
//               </div>

//               <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
//                 <p className="text-sm text-slate-500">Total Sections</p>
//                 <h2 className="mt-2 text-3xl font-bold text-indigo-600">
//                   {classes.reduce(
//                     (total, item) => total + (item.sections?.length || 0),
//                     0
//                   )}
//                 </h2>
//               </div>
//             </div>

//             {/* Add / Edit Form */}
//             <div className="mb-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
//               <div className="mb-5 flex items-center justify-between">
//                 <h2 className="text-lg font-semibold text-slate-800">
//                   {editingClassName ? "Edit Class" : "Add New Class"}
//                 </h2>

//                 {editingClassName && (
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
//                 <div className="mb-5">
//                   <label className="mb-2 block text-sm font-medium text-slate-700">
//                     Class Name
//                   </label>

//                   <input
//                     type="text"
//                     value={className}
//                     onChange={(e) => setClassName(e.target.value)}
//                     placeholder="Example: Class 10"
//                     required
//                     className="w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
//                   />
//                 </div>

//                 <div className="mb-5">
//                   <div className="mb-3 flex items-center justify-between">
//                     <label className="text-sm font-medium text-slate-700">
//                       Sections
//                     </label>

//                     <button
//                       type="button"
//                       onClick={addSection}
//                       className="rounded-lg bg-indigo-50 px-3 py-2 text-sm font-medium text-indigo-600 hover:bg-indigo-100"
//                     >
//                       + Add Section
//                     </button>
//                   </div>

//                   <div className="space-y-3">
//                     {sections.map((section, index) => (
//                       <div key={index} className="flex gap-3">
//                         <input
//                           type="text"
//                           value={section}
//                           onChange={(e) =>
//                             handleSectionChange(index, e.target.value)
//                           }
//                           placeholder={`Section ${index + 1} (Example: A)`}
//                           required
//                           className="w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
//                         />

//                         <button
//                           type="button"
//                           onClick={() => removeSection(index)}
//                           disabled={sections.length === 1}
//                           className="rounded-lg border border-red-200 px-4 text-red-500 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-30"
//                         >
//                           Remove
//                         </button>
//                       </div>
//                     ))}
//                   </div>
//                 </div>

//                 <button
//                   type="submit"
//                   disabled={loading}
//                   className="rounded-lg bg-indigo-600 px-6 py-2.5 font-medium text-white hover:bg-indigo-700 disabled:opacity-60"
//                 >
//                   {loading
//                     ? "Saving..."
//                     : editingClassName
//                     ? "Update Class"
//                     : "Save Class"}
//                 </button>
//               </form>
//             </div>

//             {/* Classes Table */}
//             <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
//               <div className="flex items-center justify-between border-b border-slate-200 p-5">
//                 <h2 className="text-lg font-semibold text-slate-800">
//                   All Classes
//                 </h2>

//                 <button
//                   type="button"
//                   onClick={fetchClasses}
//                   className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
//                 >
//                   Refresh
//                 </button>
//               </div>

//               <div className="overflow-x-auto">
//                 <table className="w-full min-w-[650px] text-left">
//                   <thead className="bg-slate-50">
//                     <tr className="text-xs uppercase tracking-wider text-slate-500">
//                       <th className="px-6 py-4">S.No</th>
//                       <th className="px-6 py-4">Class Name</th>
//                       <th className="px-6 py-4">Sections</th>
//                       <th className="px-6 py-4">Total Sections</th>
//                       <th className="px-6 py-4">Actions</th>
//                     </tr>
//                   </thead>

//                   <tbody className="divide-y divide-slate-100">
//                     {classes.length === 0 ? (
//                       <tr>
//                         <td
//                           colSpan="5"
//                           className="px-6 py-10 text-center text-sm text-slate-500"
//                         >
//                           No classes found. Add your first class above.
//                         </td>
//                       </tr>
//                     ) : (
//                       classes.map((item, index) => (
//                         <tr
//                           key={item._id || item.class_name}
//                           className="hover:bg-slate-50"
//                         >
//                           <td className="px-6 py-4 text-sm text-slate-500">
//                             {index + 1}
//                           </td>

//                           <td className="px-6 py-4 text-sm font-semibold text-slate-800">
//                             {item.class_name}
//                           </td>

//                           <td className="px-6 py-4">
//                             <div className="flex flex-wrap gap-2">
//                               {(item.sections || []).map((section) => (
//                                 <span
//                                   key={section}
//                                   className="rounded-md bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700"
//                                 >
//                                   {section}
//                                 </span>
//                               ))}
//                             </div>
//                           </td>

//                           <td className="px-6 py-4 text-sm text-slate-600">
//                             {item.sections?.length || 0}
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
//                                 onClick={() =>
//                                   openDeleteModal(item.class_name)
//                                 }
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
//         </main>
//       </div>

//       {/* Footer - fixed at bottom */}
//       <div className="shrink-0">
//         <Footer />
//       </div>

//       {/* Custom Delete Confirmation Modal */}
//       <ConfirmModal
//         isOpen={showDeleteModal}
//         title="Delete Class?"
//         message={`Are you sure you want to delete ${selectedClassName || "this class"}? This action cannot be undone.`}
//         onConfirm={handleDelete}
//         onCancel={closeDeleteModal}
//         loading={deleteLoading}
//       />
//     </div>
//   );
// }

// export default Classes;



import { useEffect, useRef, useState } from "react";
import Navbar from "../../components/layout/Navbar";
import Sidebar from "../../components/layout/Sidebar";
import Footer from "../../components/layout/Footer";
import ConfirmModal from "../../components/common/ConfirmModal";

function Classes() {
  const [classes, setClasses] = useState([]);
  const [className, setClassName] = useState("");
  const [sections, setSections] = useState([""]);
  const [editingClassName, setEditingClassName] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Main scroll container ref
  const mainRef = useRef(null);

  // Delete modal states
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedClassName, setSelectedClassName] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const API_URL = "http://127.0.0.1:8000/classes/";

  // Fetch all classes
  const fetchClasses = async () => {
    try {
      const response = await fetch(API_URL, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch classes");
      }

      const data = await response.json();
      setClasses(data.classes || []);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchClasses();
  }, []);

  // Add another section input
  const addSection = () => {
    setSections([...sections, ""]);
  };

  // Update section value
  const handleSectionChange = (index, value) => {
    const updatedSections = [...sections];
    updatedSections[index] = value;
    setSections(updatedSections);
  };

  // Remove section input
  const removeSection = (index) => {
    if (sections.length === 1) return;
    setSections(sections.filter((_, i) => i !== index));
  };

  // Reset form
  const resetForm = () => {
    setClassName("");
    setSections([""]);
    setEditingClassName(null);
  };

  // Add or update class
  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    const cleanedClassName = className.trim();
    const cleanedSections = sections
      .map((section) => section.trim())
      .filter(Boolean);

    if (!cleanedClassName || cleanedSections.length === 0) {
      setError("Please enter a class name and at least one section.");
      return;
    }

    if (
      new Set(cleanedSections.map((s) => s.toLowerCase())).size !==
      cleanedSections.length
    ) {
      setError("Duplicate sections are not allowed.");
      return;
    }

    const payload = {
      class_name: cleanedClassName,
      sections: cleanedSections,
    };

    setLoading(true);

    try {
      const isEditing = editingClassName !== null;

      const response = await fetch(
        isEditing
          ? `${API_URL}${encodeURIComponent(editingClassName)}`
          : API_URL,
        {
          method: isEditing ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Unable to save class.");
      }

      setMessage(data.message || "Class saved successfully!");
      resetForm();
      await fetchClasses();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Edit class
  const handleEdit = (classItem) => {
    setClassName(classItem.class_name);
    setSections(classItem.sections || [""]);
    setEditingClassName(classItem.class_name);
    setMessage("");
    setError("");

    // Scroll the main container (not window) to top
    mainRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Open delete modal
  const openDeleteModal = (name) => {
    setSelectedClassName(name);
    setShowDeleteModal(true);
    setMessage("");
    setError("");
  };

  // Close delete modal
  const closeDeleteModal = () => {
    if (deleteLoading) return;

    setShowDeleteModal(false);
    setSelectedClassName(null);
  };

  // Delete class
  const handleDelete = async () => {
    if (!selectedClassName) return;

    const name = selectedClassName;

    setMessage("");
    setError("");
    setDeleteLoading(true);

    try {
      const response = await fetch(
        `${API_URL}${encodeURIComponent(name)}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Unable to delete class.");
      }

      setMessage(data.message || "Class deleted successfully!");

      if (editingClassName === name) {
        resetForm();
      }

      setShowDeleteModal(false);
      setSelectedClassName(null);

      await fetchClasses();
    } catch (err) {
      setError(err.message);
      setShowDeleteModal(false);
      setSelectedClassName(null);
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-slate-50">
      {/* Navbar - fixed at top */}
      <div className="shrink-0">
        <Navbar />
      </div>

      {/* Sidebar + Main - fills remaining height */}
      <div className="flex min-h-0 flex-1">
        <Sidebar />

        {/* Only this area scrolls */}
        <main
          ref={mainRef}
          className="min-w-0 flex-1 overflow-y-auto p-6 lg:p-8"
        >
          <div className="mx-auto max-w-7xl">

            {/* Page Header */}
            <div className="mb-8">
              <p className="text-sm font-medium text-indigo-600">
                Management / Classes
              </p>

              <h1 className="mt-2 text-2xl font-bold text-slate-800">
                Class & Section Management
              </h1>

              <p className="mt-1 text-sm text-slate-500">
                Manage classes and their sections.
              </p>
            </div>

            {/* Summary Card */}
            <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-sm text-slate-500">Total Classes</p>
                <h2 className="mt-2 text-3xl font-bold text-slate-800">
                  {classes.length}
                </h2>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-sm text-slate-500">Total Sections</p>
                <h2 className="mt-2 text-3xl font-bold text-indigo-600">
                  {classes.reduce(
                    (total, item) => total + (item.sections?.length || 0),
                    0
                  )}
                </h2>
              </div>
            </div>

            {/* Add / Edit Form */}
            <div className="mb-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-slate-800">
                  {editingClassName ? "Edit Class" : "Add New Class"}
                </h2>

                {editingClassName && (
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
                <div className="mb-5">
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Class Name
                  </label>

                  <input
                    type="text"
                    value={className}
                    onChange={(e) => setClassName(e.target.value)}
                    placeholder="Example: Class 10"
                    required
                    className="w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                  />
                </div>

                <div className="mb-5">
                  <div className="mb-3 flex items-center justify-between">
                    <label className="text-sm font-medium text-slate-700">
                      Sections
                    </label>

                    <button
                      type="button"
                      onClick={addSection}
                      className="rounded-lg bg-indigo-50 px-3 py-2 text-sm font-medium text-indigo-600 hover:bg-indigo-100"
                    >
                      + Add Section
                    </button>
                  </div>

                  <div className="space-y-3">
                    {sections.map((section, index) => (
                      <div key={index} className="flex gap-3">
                        <input
                          type="text"
                          value={section}
                          onChange={(e) =>
                            handleSectionChange(index, e.target.value)
                          }
                          placeholder={`Section ${index + 1} (Example: A)`}
                          required
                          className="w-full rounded-lg border border-slate-300 px-4 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                        />

                        <button
                          type="button"
                          onClick={() => removeSection(index)}
                          disabled={sections.length === 1}
                          className="rounded-lg border border-red-200 px-4 text-red-500 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="rounded-lg bg-indigo-600 px-6 py-2.5 font-medium text-white hover:bg-indigo-700 disabled:opacity-60"
                >
                  {loading
                    ? "Saving..."
                    : editingClassName
                    ? "Update Class"
                    : "Save Class"}
                </button>
              </form>
            </div>

            {/* Classes Table */}
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-200 p-5">
                <h2 className="text-lg font-semibold text-slate-800">
                  All Classes
                </h2>

                <button
                  type="button"
                  onClick={fetchClasses}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
                >
                  Refresh
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[650px] text-left">
                  <thead className="bg-slate-50">
                    <tr className="text-xs uppercase tracking-wider text-slate-500">
                      <th className="px-6 py-4">S.No</th>
                      <th className="px-6 py-4">Class Name</th>
                      <th className="px-6 py-4">Sections</th>
                      <th className="px-6 py-4">Total Sections</th>
                      <th className="px-6 py-4">Actions</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {classes.length === 0 ? (
                      <tr>
                        <td
                          colSpan="5"
                          className="px-6 py-10 text-center text-sm text-slate-500"
                        >
                          No classes found. Add your first class above.
                        </td>
                      </tr>
                    ) : (
                      classes.map((item, index) => (
                        <tr
                          key={item._id || item.class_name}
                          className="hover:bg-slate-50"
                        >
                          <td className="px-6 py-4 text-sm text-slate-500">
                            {index + 1}
                          </td>

                          <td className="px-6 py-4 text-sm font-semibold text-slate-800">
                            {item.class_name}
                          </td>

                          <td className="px-6 py-4">
                            <div className="flex flex-wrap gap-2">
                              {(item.sections || []).map((section) => (
                                <span
                                  key={section}
                                  className="rounded-md bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700"
                                >
                                  {section}
                                </span>
                              ))}
                            </div>
                          </td>

                          <td className="px-6 py-4 text-sm text-slate-600">
                            {item.sections?.length || 0}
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
                                onClick={() =>
                                  openDeleteModal(item.class_name)
                                }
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

      {/* Footer - fixed at bottom */}
      <div className="shrink-0">
        <Footer />
      </div>

      {/* Custom Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={showDeleteModal}
        title="Delete Class?"
        message={`Are you sure you want to delete ${selectedClassName || "this class"}? This action cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={closeDeleteModal}
        loading={deleteLoading}
      />
    </div>
  );
}

export default Classes;