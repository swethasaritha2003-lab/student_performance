
// import { useState, useEffect } from "react";

// import Navbar from "../../components/layout/Navbar";
// import Sidebar from "../../components/layout/Sidebar";
// import Footer from "../../components/layout/Footer";
// import ConfirmModal from "../../components/common/ConfirmModal";

// const initialForm = {
//   teacher_id: "",
//   full_name: "",
//   email: "",
//   phone: "",
//   department: "",
//   subject: "",
//   qualification: "",
// };

// const fields = [
//   { name: "teacher_id", label: "Teacher ID", type: "text", placeholder: "Enter teacher ID" },
//   { name: "full_name", label: "Full Name", type: "text", placeholder: "Enter full name" },
//   { name: "email", label: "Email", type: "email", placeholder: "Enter email address" },
//   { name: "phone", label: "Phone Number", type: "tel", placeholder: "Enter phone number" },
//   { name: "department", label: "Department", type: "text", placeholder: "Enter department" },
//   { name: "subject", label: "Subject", type: "text", placeholder: "Enter subject" },
//   { name: "qualification", label: "Qualification", type: "text", placeholder: "Enter qualification" },
// ];

// function Teachers() {
//   const [showForm, setShowForm] = useState(false);
//   const [teacherData, setTeacherData] = useState(initialForm);
//   const [teachers, setTeachers] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [fetchLoading, setFetchLoading] = useState(false);
//   const [message, setMessage] = useState("");
//   const [error, setError] = useState("");
//   const [editingTeacherId, setEditingTeacherId] = useState(null);
//   const [temporaryAccount, setTemporaryAccount] = useState(null);

//   // Delete modal states
//   const [showDeleteModal, setShowDeleteModal] = useState(false);
//   const [selectedTeacherId, setSelectedTeacherId] = useState(null);
//   const [deleteLoading, setDeleteLoading] = useState(false);

//   // Fetch all teachers
//   const fetchTeachers = async () => {
//     setFetchLoading(true);

//     try {
//       const response = await fetch("http://127.0.0.1:8000/teachers/");

//       if (!response.ok) {
//         throw new Error("Failed to fetch teachers");
//       }

//       const data = await response.json();
//       setTeachers(data.teachers || []);
//     } catch (err) {
//       setError(err.message || "Unable to load teachers.");
//     } finally {
//       setFetchLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchTeachers();
//   }, []);

//   // Handle input changes
//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setTeacherData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

// const handleSubmit = async (e) => {
//   e.preventDefault();

//   setLoading(true);
//   setMessage("");
//   setError("");
//   setTemporaryAccount(null);

//   try {
//     const url = editingTeacherId
//       ? `http://127.0.0.1:8000/teachers/${editingTeacherId}`
//       : "http://127.0.0.1:8000/teachers/";

//     const response = await fetch(url, {
//       method: editingTeacherId ? "PUT" : "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(
//         editingTeacherId
//           ? {
//               full_name: teacherData.full_name,
//               email: teacherData.email,
//               phone: teacherData.phone,
//               department: teacherData.department,
//               subject: teacherData.subject,
//               qualification: teacherData.qualification,
//             }
//           : teacherData
//       ),
//     });

//     const data = await response.json();

//     if (!response.ok) {
//       throw new Error(
//         typeof data.detail === "string"
//           ? data.detail
//           : "Unable to save teacher details."
//       );
//     }

//     // Create login account only when adding a new teacher
//     if (!editingTeacherId) {
//       const token = localStorage.getItem("access_token");

//       const accountResponse = await fetch(
//         "http://127.0.0.1:8000/auth/create-user",
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${token}`,
//           },
//           body: JSON.stringify({
//             role: "Teacher",
//             reference_id: teacherData.teacher_id,
//           }),
//         }
//       );

//       const accountData = await accountResponse.json();

//       if (!accountResponse.ok) {
//         throw new Error(
//           typeof accountData.detail === "string"
//             ? `Teacher added, but login account creation failed: ${accountData.detail}`
//             : "Teacher added, but login account creation failed."
//         );
//       }

//       setTemporaryAccount(accountData);
//       setMessage("Teacher and login account created successfully!");
//     } else {
//       setMessage("Teacher updated successfully!");
//     }

//     setTeacherData(initialForm);
//     setEditingTeacherId(null);
//     setShowForm(false);

//     await fetchTeachers();

//   } catch (err) {
//     setError(err.message || "Something went wrong.");
//   } finally {
//     setLoading(false);
//   }
// };


//   // Edit teacher
//   const handleEdit = (teacher) => {
//     setTeacherData({
//       teacher_id: teacher.teacher_id,
//       full_name: teacher.full_name,
//       email: teacher.email,
//       phone: teacher.phone,
//       department: teacher.department,
//       subject: teacher.subject,
//       qualification: teacher.qualification,
//     });

//     setEditingTeacherId(teacher.teacher_id);
//     setShowForm(true);
//     setMessage("");
//     setError("");
//   };

//   // Open delete modal
//   const openDeleteModal = (teacherId) => {
//     setSelectedTeacherId(teacherId);
//     setShowDeleteModal(true);
//     setMessage("");
//     setError("");
//   };

//   // Close delete modal
//   const closeDeleteModal = () => {
//     if (deleteLoading) return;

//     setShowDeleteModal(false);
//     setSelectedTeacherId(null);
//   };

//   // Delete teacher
//   const handleDelete = async () => {
//     if (!selectedTeacherId) return;

//     const teacherId = selectedTeacherId;

//     setMessage("");
//     setError("");
//     setDeleteLoading(true);

//     try {
//       const response = await fetch(
//         `http://127.0.0.1:8000/teachers/${teacherId}`,
//         {
//           method: "DELETE",
//         }
//       );

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(
//           typeof data.detail === "string"
//             ? data.detail
//             : "Unable to delete teacher."
//         );
//       }

//       setMessage("Teacher deleted successfully!");

//       if (editingTeacherId === teacherId) {
//         setTeacherData(initialForm);
//         setEditingTeacherId(null);
//         setShowForm(false);
//       }

//       setShowDeleteModal(false);
//       setSelectedTeacherId(null);

//       await fetchTeachers();
//     } catch (err) {
//       setError(err.message || "Something went wrong.");
//       setShowDeleteModal(false);
//       setSelectedTeacherId(null);
//     } finally {
//       setDeleteLoading(false);
//     }
//   };

//   return (
//     // <div className="min-h-screen bg-slate-100 flex flex-col">
//       <div className="h-screen overflow-hidden bg-slate-100 flex flex-col">
//       <Navbar />

//       {/* <div className="flex flex-1"> */}
//       <div className="flex flex-1 min-h-0 overflow-hidden">
//         <div className="hidden md:block">
//           <Sidebar />
//         </div>

//         {/* <main className="flex-1 min-w-0 p-4 md:p-6"> */}
//         <main className="flex-1 min-w-0 min-h-0 overflow-hidden flex flex-col p-4 md:p-6">
//           {/* <div className="max-w-7xl mx-auto"> */}
//           <div className="max-w-7xl mx-auto w-full flex-1 min-h-0 flex flex-col">

//             {/* Page Heading */}
//             <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
//               <div>
//                 <h1 className="text-2xl font-bold text-slate-800">
//                   Teacher Management
//                 </h1>

//                 <p className="text-sm text-slate-500 mt-1">
//                   Manage teacher details and information.
//                 </p>
//               </div>

//               <button
//                 type="button"
//                 onClick={() => {
//                   setShowForm(!showForm);
//                   setMessage("");
//                   setError("");

//                   if (showForm) {
//                     setTeacherData(initialForm);
//                     setEditingTeacherId(null);
//                   }
//                 }}
//                 className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-medium transition"
//               >
//                 {showForm ? "Close Form" : "+ Add Teacher"}
//               </button>
//             </div>

//             {/* Messages */}
//             {message && (
//               <div className="mb-5 p-3 rounded-lg bg-green-100 border border-green-200 text-green-700 text-sm">
//                 {message}
//               </div>
//             )}

//             {error && (
//               <div className="mb-5 p-3 rounded-lg bg-red-100 border border-red-200 text-red-700 text-sm">
//                 {error}
//               </div>
//             )}

//             {temporaryAccount && (
//   <div className="mb-5 rounded-xl border border-indigo-200 bg-indigo-50 p-5">
//     <h3 className="text-lg font-semibold text-indigo-900">
//       Teacher Login Credentials
//     </h3>

//     <p className="mt-2 text-sm text-indigo-700">
//       Share these credentials securely with the teacher.
//     </p>

//     <div className="mt-4 space-y-2 text-sm">
//       <p>
//         <strong>Name:</strong> {temporaryAccount.full_name}
//       </p>
//       <p>
//         <strong>Email:</strong> {temporaryAccount.email}
//       </p>
//       <p>
//         <strong>Role:</strong> {temporaryAccount.role}
//       </p>
//       <p>
//         <strong>Temporary Password:</strong>{" "}
//         <span className="font-bold text-indigo-900">
//           {temporaryAccount.temporary_password}
//         </span>
//       </p>
//     </div>

//     <button
//       type="button"
//       onClick={() =>
//         navigator.clipboard.writeText(
//           `Email: ${temporaryAccount.email}\nPassword: ${temporaryAccount.temporary_password}`
//         )
//       }
//       className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
//     >
//       Copy Credentials
//     </button>

//     <button
//       type="button"
//       onClick={() => setTemporaryAccount(null)}
//       className="ml-3 mt-4 rounded-lg border border-indigo-300 px-4 py-2 text-sm font-medium text-indigo-700"
//     >
//       Close
//     </button>
//   </div>
// )}

//             {/* Add / Edit Teacher Form */}
//             {showForm && (
//               <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 md:p-6 mb-6">

//                 <h2 className="text-lg font-semibold text-slate-800 mb-5">
//                   {editingTeacherId ? "Edit Teacher" : "Add New Teacher"}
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
//                           placeholder={field.placeholder}
//                           value={teacherData[field.name]}
//                           onChange={handleChange}
//                           required
//                           disabled={
//                             field.name === "teacher_id" &&
//                             editingTeacherId !== null
//                           }
//                           className="w-full px-3 py-2.5 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm disabled:bg-slate-100 disabled:cursor-not-allowed"
//                         />
//                       </div>
//                     ))}
//                   </div>

//                   <div className="flex flex-col sm:flex-row justify-end gap-3 mt-6">
//                     <button
//                       type="button"
//                       onClick={() => {
//                         setShowForm(false);
//                         setTeacherData(initialForm);
//                         setEditingTeacherId(null);
//                         setError("");
//                       }}
//                       className="px-5 py-2.5 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 font-medium"
//                     >
//                       Cancel
//                     </button>

//                     <button
//                       type="submit"
//                       disabled={loading}
//                       className="px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium disabled:opacity-60"
//                     >
//                       {loading
//                         ? "Saving..."
//                         : editingTeacherId
//                         ? "Update Teacher"
//                         : "Save Teacher"}
//                     </button>
//                   </div>
//                 </form>
//               </div>
//             )}

//             {/* Teacher List */}
//             {/* <div className="bg-white rounded-xl shadow-sm border border-slate-200"> */}
//             <div className="bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col flex-1 min-h-0 overflow-hidden">
//               <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
//                 <div>
//                   <h2 className="text-lg font-semibold text-slate-800">
//                     Teacher List
//                   </h2>

//                   <p className="text-sm text-slate-500 mt-1">
//                     Total Teachers: {teachers.length}
//                   </p>
//                 </div>

//                 <button
//                   type="button"
//                   onClick={fetchTeachers}
//                   disabled={fetchLoading}
//                   className="text-sm font-medium text-indigo-600 hover:text-indigo-800 disabled:opacity-50"
//                 >
//                   {fetchLoading ? "Refreshing..." : "Refresh List"}
//                 </button>
//               </div>

//               {/* <div className="overflow-x-auto"> */}
//               <div className="flex-1 min-h-0 overflow-auto">
//                 <table className="w-full min-w-[950px] text-left">
//                   <thead className="bg-slate-50">
//                     <tr>
//                       {[
//                         "Teacher ID",
//                         "Name",
//                         "Email",
//                         "Phone",
//                         "Department",
//                         "Subject",
//                         "Qualification",
//                         "Action",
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
//                           Loading teachers...
//                         </td>
//                       </tr>
//                     )}

//                     {!fetchLoading && teachers.length === 0 && (
//                       <tr>
//                         <td
//                           colSpan="8"
//                           className="px-5 py-10 text-center text-slate-500"
//                         >
//                           No teachers found. Add your first teacher.
//                         </td>
//                       </tr>
//                     )}

//                     {!fetchLoading &&
//                       teachers.map((teacher) => (
//                         <tr
//                           key={teacher._id || teacher.teacher_id}
//                           className="hover:bg-slate-50 transition"
//                         >
//                           <td className="px-5 py-4 text-sm font-medium text-indigo-600">
//                             {teacher.teacher_id}
//                           </td>

//                           <td className="px-5 py-4 text-sm text-slate-800 font-medium">
//                             {teacher.full_name}
//                           </td>

//                           <td className="px-5 py-4 text-sm text-slate-600">
//                             {teacher.email}
//                           </td>

//                           <td className="px-5 py-4 text-sm text-slate-600">
//                             {teacher.phone}
//                           </td>

//                           <td className="px-5 py-4 text-sm text-slate-600">
//                             {teacher.department}
//                           </td>

//                           <td className="px-5 py-4 text-sm text-slate-600">
//                             {teacher.subject}
//                           </td>

//                           <td className="px-5 py-4 text-sm text-slate-600">
//                             {teacher.qualification}
//                           </td>

//                           <td className="px-5 py-4">
//                             <div className="flex items-center gap-2">
//                               <button
//                                 type="button"
//                                 onClick={() => handleEdit(teacher)}
//                                 className="px-3 py-1.5 text-sm font-medium text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition"
//                               >
//                                 Edit
//                               </button>

//                               <button
//                                 type="button"
//                                 onClick={() =>
//                                   openDeleteModal(teacher.teacher_id)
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

//       <Footer />

//       {/* Custom Delete Confirmation Modal */}
//       <ConfirmModal
//         isOpen={showDeleteModal}
//         title="Delete Teacher?"
//         message={`Are you sure you want to delete teacher ${selectedTeacherId || ""}? This action cannot be undone.`}
//         onConfirm={handleDelete}
//         onCancel={closeDeleteModal}
//         loading={deleteLoading}
//       />
//     </div>
//   );
// }

// export default Teachers;



import { useState, useEffect } from "react";

import Navbar from "../../components/layout/Navbar";
import Sidebar from "../../components/layout/Sidebar";
import Footer from "../../components/layout/Footer";
import ConfirmModal from "../../components/common/ConfirmModal";

const initialForm = {
  teacher_id: "",
  full_name: "",
  email: "",
  phone: "",
  department: "",
  subject: "",
  qualification: "",
};

const fields = [
  { name: "teacher_id", label: "Teacher ID", type: "text", placeholder: "Enter teacher ID" },
  { name: "full_name", label: "Full Name", type: "text", placeholder: "Enter full name" },
  { name: "email", label: "Email", type: "email", placeholder: "Enter email address" },
  { name: "phone", label: "Phone Number", type: "tel", placeholder: "Enter phone number" },
  { name: "department", label: "Department", type: "text", placeholder: "Enter department" },
  { name: "subject", label: "Subject", type: "text", placeholder: "Enter subject" },
  { name: "qualification", label: "Qualification", type: "text", placeholder: "Enter qualification" },
];

function Teachers() {
  const [showForm, setShowForm] = useState(false);
  const [teacherData, setTeacherData] = useState(initialForm);
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [editingTeacherId, setEditingTeacherId] = useState(null);
  const [temporaryAccount, setTemporaryAccount] = useState(null);

  // Delete modal states
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedTeacherId, setSelectedTeacherId] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // Fetch all teachers
  const fetchTeachers = async () => {
    setFetchLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:8000/teachers/", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch teachers");
      }

      const data = await response.json();
      setTeachers(data.teachers || []);
    } catch (err) {
      setError(err.message || "Unable to load teachers.");
    } finally {
      setFetchLoading(false);
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setTeacherData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  
const handleSubmit = async (e) => {
  e.preventDefault();

  setLoading(true);
  setMessage("");
  setError("");
  setTemporaryAccount(null);

  try {
    const url = editingTeacherId
      ? `http://127.0.0.1:8000/teachers/${editingTeacherId}`
      : "http://127.0.0.1:8000/teachers/";

    const response = await fetch(url, {
      method: editingTeacherId ? "PUT" : "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("access_token")}`,
      },
      body: JSON.stringify(
        editingTeacherId
          ? {
              full_name: teacherData.full_name,
              email: teacherData.email,
              phone: teacherData.phone,
              department: teacherData.department,
              subject: teacherData.subject,
              qualification: teacherData.qualification,
            }
          : teacherData
      ),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        typeof data.detail === "string"
          ? data.detail
          : "Unable to save teacher details."
      );
    }

    // Create login account only when adding a new teacher
    if (!editingTeacherId) {
      const token = localStorage.getItem("access_token");

      const accountResponse = await fetch(
        "http://127.0.0.1:8000/auth/create-user",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            role: "Teacher",
            reference_id: teacherData.teacher_id,
          }),
        }
      );

      const accountData = await accountResponse.json();

      if (!accountResponse.ok) {
        throw new Error(
          typeof accountData.detail === "string"
            ? `Teacher added, but login account creation failed: ${accountData.detail}`
            : "Teacher added, but login account creation failed."
        );
      }

      setTemporaryAccount(accountData);
      setMessage("Teacher and login account created successfully!");
    } else {
      setMessage("Teacher updated successfully!");
    }

    setTeacherData(initialForm);
    setEditingTeacherId(null);
    setShowForm(false);

    await fetchTeachers();

  } catch (err) {
    setError(err.message || "Something went wrong.");
  } finally {
    setLoading(false);
  }
};


  // Edit teacher
  const handleEdit = (teacher) => {
    setTeacherData({
      teacher_id: teacher.teacher_id,
      full_name: teacher.full_name,
      email: teacher.email,
      phone: teacher.phone,
      department: teacher.department,
      subject: teacher.subject,
      qualification: teacher.qualification,
    });

    setEditingTeacherId(teacher.teacher_id);
    setShowForm(true);
    setMessage("");
    setError("");
  };

  // Open delete modal
  const openDeleteModal = (teacherId) => {
    setSelectedTeacherId(teacherId);
    setShowDeleteModal(true);
    setMessage("");
    setError("");
  };

  // Close delete modal
  const closeDeleteModal = () => {
    if (deleteLoading) return;

    setShowDeleteModal(false);
    setSelectedTeacherId(null);
  };

  // Delete teacher
  const handleDelete = async () => {
    if (!selectedTeacherId) return;

    const teacherId = selectedTeacherId;

    setMessage("");
    setError("");
    setDeleteLoading(true);

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/teachers/${teacherId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          typeof data.detail === "string"
            ? data.detail
            : "Unable to delete teacher."
        );
      }

      setMessage("Teacher deleted successfully!");

      if (editingTeacherId === teacherId) {
        setTeacherData(initialForm);
        setEditingTeacherId(null);
        setShowForm(false);
      }

      setShowDeleteModal(false);
      setSelectedTeacherId(null);

      await fetchTeachers();
    } catch (err) {
      setError(err.message || "Something went wrong.");
      setShowDeleteModal(false);
      setSelectedTeacherId(null);
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    // <div className="min-h-screen bg-slate-100 flex flex-col">
      <div className="h-screen overflow-hidden bg-slate-100 flex flex-col">
      <Navbar />

      {/* <div className="flex flex-1"> */}
      <div className="flex flex-1 min-h-0 overflow-hidden">
        <div className="hidden md:block">
          <Sidebar />
        </div>

        {/* <main className="flex-1 min-w-0 p-4 md:p-6"> */}
        <main className="flex-1 min-w-0 min-h-0 overflow-hidden flex flex-col p-4 md:p-6">
          {/* <div className="max-w-7xl mx-auto"> */}
          <div className="max-w-7xl mx-auto w-full flex-1 min-h-0 flex flex-col">

            {/* Page Heading */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <div>
                <h1 className="text-2xl font-bold text-slate-800">
                  Teacher Management
                </h1>

                <p className="text-sm text-slate-500 mt-1">
                  Manage teacher details and information.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setShowForm(!showForm);
                  setMessage("");
                  setError("");

                  if (showForm) {
                    setTeacherData(initialForm);
                    setEditingTeacherId(null);
                  }
                }}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-medium transition"
              >
                {showForm ? "Close Form" : "+ Add Teacher"}
              </button>
            </div>

            {/* Messages */}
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

            {temporaryAccount && (
  <div className="mb-5 rounded-xl border border-indigo-200 bg-indigo-50 p-5">
    <h3 className="text-lg font-semibold text-indigo-900">
      Teacher Login Credentials
    </h3>

    <p className="mt-2 text-sm text-indigo-700">
      Share these credentials securely with the teacher.
    </p>

    <div className="mt-4 space-y-2 text-sm">
      <p>
        <strong>Name:</strong> {temporaryAccount.full_name}
      </p>
      <p>
        <strong>Email:</strong> {temporaryAccount.email}
      </p>
      <p>
        <strong>Role:</strong> {temporaryAccount.role}
      </p>
      <p>
        <strong>Temporary Password:</strong>{" "}
        <span className="font-bold text-indigo-900">
          {temporaryAccount.temporary_password}
        </span>
      </p>
    </div>

    <button
      type="button"
      onClick={() =>
        navigator.clipboard.writeText(
          `Email: ${temporaryAccount.email}\nPassword: ${temporaryAccount.temporary_password}`
        )
      }
      className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
    >
      Copy Credentials
    </button>

    <button
      type="button"
      onClick={() => setTemporaryAccount(null)}
      className="ml-3 mt-4 rounded-lg border border-indigo-300 px-4 py-2 text-sm font-medium text-indigo-700"
    >
      Close
    </button>
  </div>
)}

            {/* Add / Edit Teacher Form */}
            {showForm && (
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 md:p-6 mb-6">

                <h2 className="text-lg font-semibold text-slate-800 mb-5">
                  {editingTeacherId ? "Edit Teacher" : "Add New Teacher"}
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
                          type={field.type}
                          placeholder={field.placeholder}
                          value={teacherData[field.name]}
                          onChange={handleChange}
                          required
                          disabled={
                            field.name === "teacher_id" &&
                            editingTeacherId !== null
                          }
                          className="w-full px-3 py-2.5 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm disabled:bg-slate-100 disabled:cursor-not-allowed"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row justify-end gap-3 mt-6">
                    <button
                      type="button"
                      onClick={() => {
                        setShowForm(false);
                        setTeacherData(initialForm);
                        setEditingTeacherId(null);
                        setError("");
                      }}
                      className="px-5 py-2.5 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 font-medium"
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      disabled={loading}
                      className="px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium disabled:opacity-60"
                    >
                      {loading
                        ? "Saving..."
                        : editingTeacherId
                        ? "Update Teacher"
                        : "Save Teacher"}
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Teacher List */}
            {/* <div className="bg-white rounded-xl shadow-sm border border-slate-200"> */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col flex-1 min-h-0 overflow-hidden">
              <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <h2 className="text-lg font-semibold text-slate-800">
                    Teacher List
                  </h2>

                  <p className="text-sm text-slate-500 mt-1">
                    Total Teachers: {teachers.length}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={fetchTeachers}
                  disabled={fetchLoading}
                  className="text-sm font-medium text-indigo-600 hover:text-indigo-800 disabled:opacity-50"
                >
                  {fetchLoading ? "Refreshing..." : "Refresh List"}
                </button>
              </div>

              {/* <div className="overflow-x-auto"> */}
              <div className="flex-1 min-h-0 overflow-auto">
                <table className="w-full min-w-[950px] text-left">
                  <thead className="bg-slate-50">
                    <tr>
                      {[
                        "Teacher ID",
                        "Name",
                        "Email",
                        "Phone",
                        "Department",
                        "Subject",
                        "Qualification",
                        "Action",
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
                        <td
                          colSpan="8"
                          className="px-5 py-10 text-center text-slate-500"
                        >
                          Loading teachers...
                        </td>
                      </tr>
                    )}

                    {!fetchLoading && teachers.length === 0 && (
                      <tr>
                        <td
                          colSpan="8"
                          className="px-5 py-10 text-center text-slate-500"
                        >
                          No teachers found. Add your first teacher.
                        </td>
                      </tr>
                    )}

                    {!fetchLoading &&
                      teachers.map((teacher) => (
                        <tr
                          key={teacher._id || teacher.teacher_id}
                          className="hover:bg-slate-50 transition"
                        >
                          <td className="px-5 py-4 text-sm font-medium text-indigo-600">
                            {teacher.teacher_id}
                          </td>

                          <td className="px-5 py-4 text-sm text-slate-800 font-medium">
                            {teacher.full_name}
                          </td>

                          <td className="px-5 py-4 text-sm text-slate-600">
                            {teacher.email}
                          </td>

                          <td className="px-5 py-4 text-sm text-slate-600">
                            {teacher.phone}
                          </td>

                          <td className="px-5 py-4 text-sm text-slate-600">
                            {teacher.department}
                          </td>

                          <td className="px-5 py-4 text-sm text-slate-600">
                            {teacher.subject}
                          </td>

                          <td className="px-5 py-4 text-sm text-slate-600">
                            {teacher.qualification}
                          </td>

                          <td className="px-5 py-4">
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => handleEdit(teacher)}
                                className="px-3 py-1.5 text-sm font-medium text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition"
                              >
                                Edit
                              </button>

                              <button
                                type="button"
                                onClick={() =>
                                  openDeleteModal(teacher.teacher_id)
                                }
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

      <Footer />

      {/* Custom Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={showDeleteModal}
        title="Delete Teacher?"
        message={`Are you sure you want to delete teacher ${selectedTeacherId || ""}? This action cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={closeDeleteModal}
        loading={deleteLoading}
      />
    </div>
  );
}

export default Teachers;
