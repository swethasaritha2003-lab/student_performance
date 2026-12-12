// // import { useState } from "react"
// import { useState, useEffect } from "react"
// import { useNavigate } from "react-router-dom"

// import Navbar from "../../components/layout/Navbar"
// import Sidebar from "../../components/layout/Sidebar"
// import Footer from "../../components/layout/Footer"
// import InputField from "../../components/common/InputField"
// import SummaryCard from "../../components/common/SummaryCard"

// function Dashboard() {
//   const [studentData, setStudentData] = useState({
//     study_hours: "",
//     attendance: "",
//     previous_marks: "",
//   })
// const navigate = useNavigate()

// const handleLogout = () => {
//   localStorage.removeItem("access_token")
//   localStorage.removeItem("user_role")

//   navigate("/login", { replace: true })
// }
//   const [result, setResult] = useState("")
//   const [error, setError] = useState("")
//   const [loading, setLoading] = useState(false)

//   // Dashboard statistics
//   const [stats, setStats] = useState({
//     total: 0,
//     pass: 0,
//     fail: 0,
//   })

//   const [adminStats, setAdminStats] = useState({
//   total_students: 0,
//   total_teachers: 0,
//   total_classes: 0,
//   total_assignments: 0
// })

// useEffect(() => {
//   const fetchAdminStats = async () => {
//     try {
//       const token = localStorage.getItem("access_token")

//       const response = await fetch("http://127.0.0.1:8000/admin/stats", {
//         method: "GET",
//         headers: {
//           Authorization: `Bearer ${token}`
//         }
//       })

//       if (!response.ok) {
//         throw new Error("Failed to fetch dashboard statistics")
//       }

//       const data = await response.json()
//       setAdminStats(data)

//     } catch (error) {
//       console.error("Error fetching admin statistics:", error)
//     }
//   }

//   fetchAdminStats()
// }, [])

//   const passPercentage =
//     stats.total > 0
//       ? ((stats.pass / stats.total) * 100).toFixed(1)
//       : 0

//   // Handle input changes
//   const handleChange = (e) => {
//     const { name, value } = e.target

//     setStudentData((prevData) => ({
//       ...prevData,
//       [name]: value,
//     }))
//   }

//   // Prediction API
//   const handlePredict = async (e) => {
//     e.preventDefault()

//     setResult("")
//     setError("")

//     if (
//       studentData.study_hours === "" ||
//       studentData.attendance === "" ||
//       studentData.previous_marks === ""
//     ) {
//       setError("Please fill in all student details.")
//       return
//     }

//     const studyHours = Number(studentData.study_hours)
//     const attendance = Number(studentData.attendance)
//     const previousMarks = Number(studentData.previous_marks)

//     if (
//       !Number.isFinite(studyHours) ||
//       !Number.isFinite(attendance) ||
//       !Number.isFinite(previousMarks) ||
//       studyHours < 0 || studyHours > 24 ||
//       attendance < 0 || attendance > 100 ||
//       previousMarks < 0 || previousMarks > 100
//     ) {
//       setError("Please enter valid values within the allowed ranges.")
//       return
//     }

//     setLoading(true)

//     try {
//       const response = await fetch("http://127.0.0.1:8000/predict", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           study_hours: studyHours,
//           attendance: attendance,
//           previous_marks: previousMarks,
//         }),
//       })

//       if (!response.ok) {
//         throw new Error("Prediction request failed.")
//       }

//       const data = await response.json()
//       const prediction = data.predicted_result

//       setResult(prediction)

//       // Update dashboard statistics
//       setStats((prevStats) => ({
//         total: prevStats.total + 1,
//         pass: prevStats.pass + (prediction.toLowerCase() === "pass" ? 1 : 0),
//         fail: prevStats.fail + (prediction.toLowerCase() === "fail" ? 1 : 0),
//       }))

//     } catch (err) {
//       setError("Unable to connect to the prediction server. Please try again.")
//       console.error(err)
//     } finally {
//       setLoading(false)
//     }
//   }

//   // Reset form
//   const handleReset = () => {
//     setStudentData({
//       study_hours: "",
//       attendance: "",
//       previous_marks: "",
//     })

//     setResult("")
//     setError("")
//   }

//   return (
//     <div className="flex h-screen flex-col overflow-hidden bg-slate-100">

//   {/* Fixed Navbar */}
//         <div className="shrink-0">
//           <Navbar />
//         </div>

//         {/* Main Application Layout */}
//         <div className="flex flex-1 min-h-0 overflow-hidden">

//           {/* Fixed Sidebar */}
//           <div className="hidden md:block h-full shrink-0">
//             <Sidebar />
//           </div>

//           {/* Scrollable Dashboard Content */}
//           <main className="flex-1 min-w-0 min-h-0 overflow-y-auto p-5 md:p-8">
            
//           {/* Page Heading */}
//           <div className="mb-8">
//             <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
//               Dashboard Overview
//             </h2>

//             <p className="text-slate-500 mt-2">
//               Monitor student performance and generate predictions.
//             </p>
//           </div>

//           {/* Summary Cards */}
//           <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

//             {/* <SummaryCard
//               title="Total Predictions"
//               value={stats.total}
//               description="Total predictions made"
//               icon="▦"
//               color="blue"
//             />

//             <SummaryCard
//               title="Passed Students"
//               value={stats.pass}
//               description="Predicted to pass"
//               icon="✓"
//               color="green"
//             />

//             <SummaryCard
//               title="Failed Students"
//               value={stats.fail}
//               description="Predicted to fail"
//               icon="✕"
//               color="red"
//             />

//             <SummaryCard
//               title="Pass Percentage"
//               value={`${passPercentage}%`}
//               description="Based on predictions made"
//               icon="%"
//               color="purple"
//             /> */}
//             <SummaryCard
//                 title="Total Students"
//                 value={adminStats.total_students}
//                 icon="👨‍🎓"
//               />

//               <SummaryCard
//                 title="Total Teachers"
//                 value={adminStats.total_teachers}
//                 icon="👨‍🏫"
//               />

//               <SummaryCard
//                 title="Total Classes"
//                 value={adminStats.total_classes}
//                 icon="🏫"
//               />

//               <SummaryCard
//                 title="Teacher Assignments"
//                 value={adminStats.total_assignments}
//                 icon="📚"
//               />
//           </div>
//             {/* Overall Student Performance */}
//           <div className="bg-white rounded-xl shadow-sm p-6 mt-6">
//             <h2 className="text-xl font-semibold text-slate-800 mb-5">
//               Overall Student Performance
//             </h2>

//             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

//               <div>
//                 <p className="text-sm text-slate-500">Total Predictions</p>
//                 <h3 className="text-2xl font-bold text-slate-800 mt-2">
//                   {stats.total}
//                 </h3>
//               </div>

//               <div>
//                 <p className="text-sm text-slate-500">Passed Students</p>
//                 <h3 className="text-2xl font-bold text-green-600 mt-2">
//                   {stats.pass}
//                 </h3>
//               </div>

//               <div>
//                 <p className="text-sm text-slate-500">Failed Students</p>
//                 <h3 className="text-2xl font-bold text-red-600 mt-2">
//                   {stats.fail}
//                 </h3>
//               </div>

//             </div>

//             <div className="mt-6">
//               <div className="flex justify-between mb-2">
//                 <span className="text-sm font-medium text-slate-600">
//                   Pass Percentage
//                 </span>

//                 <span className="text-sm font-semibold text-green-600">
//                   {passPercentage}%
//                 </span>
//               </div>

//               <div className="w-full bg-slate-200 rounded-full h-3">
//                 <div
//                   className="bg-green-500 h-3 rounded-full transition-all duration-500"
//                   style={{ width: `${passPercentage}%` }}
//                 ></div>
//               </div>
//             </div>
//           </div>

//           {/* Prediction Form */}
//           <div
//             id="prediction-form"
//             className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 md:p-8"
//           >

//             <div className="mb-6">
//               <h3 className="text-xl font-bold text-slate-800">
//                 Student Prediction
//               </h3>

//               <p className="text-sm text-slate-500 mt-1">
//                 Enter the student's academic details below.
//               </p>
//             </div>

//             <form onSubmit={handlePredict}>

//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

//                 <InputField
//                   label="Study Hours"
//                   name="study_hours"
//                   value={studentData.study_hours}
//                   onChange={handleChange}
//                   placeholder="Enter study hours"
//                   min="0"
//                   max="24"
//                   step="0.5"
//                 />

//                 <InputField
//                   label="Attendance (%)"
//                   name="attendance"
//                   value={studentData.attendance}
//                   onChange={handleChange}
//                   placeholder="Enter attendance percentage"
//                   min="0"
//                   max="100"
//                 />

//                 <InputField
//                   label="Previous Marks"
//                   name="previous_marks"
//                   value={studentData.previous_marks}
//                   onChange={handleChange}
//                   placeholder="Enter previous marks"
//                   min="0"
//                   max="100"
//                 />

//               </div>

//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="w-full mt-8 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 rounded-lg transition-colors"
//               >
//                 {loading ? "Predicting..." : "Predict Performance"}
//               </button>

//             </form>

//             {error && (
//               <p className="mt-5 text-center text-red-600 font-medium">
//                 {error}
//               </p>
//             )}

//             {/* Prediction Result */}
//             {result && (
//               <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-6">

//                 <div className="flex items-center justify-between mb-5">
//                   <h3 className="text-lg font-semibold text-slate-800">
//                     Prediction Result
//                   </h3>

//                   <span
//                     className={`px-4 py-1 rounded-full text-sm font-semibold ${
//                       result.toLowerCase() === "pass"
//                         ? "bg-green-100 text-green-700"
//                         : "bg-red-100 text-red-700"
//                     }`}
//                   >
//                     {result}
//                   </span>
//                 </div>

//                 <div className="text-center py-5">
//                   <h2
//                     className={`text-4xl font-bold ${
//                       result.toLowerCase() === "pass"
//                         ? "text-green-600"
//                         : "text-red-600"
//                     }`}
//                   >
//                     {result.toUpperCase()}
//                   </h2>

//                   <p className="text-slate-500 mt-2">
//                     {result.toLowerCase() === "pass"
//                       ? "The model predicts that this student will pass."
//                       : "The model predicts that this student may fail."}
//                   </p>
//                 </div>

//                 <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-5">

//                   <div className="bg-white rounded-lg p-4 text-center">
//                     <p className="text-sm text-slate-500">Study Hours</p>
//                     <p className="text-2xl font-bold text-slate-800">
//                       {studentData.study_hours}
//                     </p>
//                   </div>

//                   <div className="bg-white rounded-lg p-4 text-center">
//                     <p className="text-sm text-slate-500">Attendance</p>
//                     <p className="text-2xl font-bold text-slate-800">
//                       {studentData.attendance}%
//                     </p>
//                   </div>

//                   <div className="bg-white rounded-lg p-4 text-center">
//                     <p className="text-sm text-slate-500">Previous Marks</p>
//                     <p className="text-2xl font-bold text-slate-800">
//                       {studentData.previous_marks}
//                     </p>
//                   </div>

//                 </div>

//                 <button
//                   type="button"
//                   onClick={handleReset}
//                   className="w-full mt-6 bg-slate-800 hover:bg-slate-900 text-white font-semibold py-3 rounded-lg transition-colors"
//                 >
//                   Predict Another Student
//                 </button>

//               </div>
//             )}

//           </div>

//       </main>

//     </div>
//     <Footer />
//   </div>
//   )
// }

// export default Dashboard



import { useState, useEffect } from "react"

import Navbar from "../../components/layout/Navbar"
import Sidebar from "../../components/layout/Sidebar"
import Footer from "../../components/layout/Footer"
import SummaryCard from "../../components/common/SummaryCard"

function Dashboard() {
  const [adminStats, setAdminStats] = useState({
    total_students: 0,
    total_teachers: 0,
    total_classes: 0,
    total_assignments: 0,
  })

  const [teacherPerformance, setTeacherPerformance] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchDashboardData = async () => {
      const token = localStorage.getItem("access_token")

      try {
        const headers = {
          Authorization: `Bearer ${token}`,
        }

        // Fetch Admin Dashboard Statistics
        const statsResponse = await fetch(
          "http://127.0.0.1:8000/admin/stats",
          { headers }
        )

        if (!statsResponse.ok) {
          throw new Error("Failed to fetch dashboard statistics")
        }

        const statsData = await statsResponse.json()
        setAdminStats(statsData)

        // Fetch Teacher Performance Analytics
        const performanceResponse = await fetch(
          "http://127.0.0.1:8000/admin/teacher-performance",
          { headers }
        )

        if (!performanceResponse.ok) {
          throw new Error("Failed to fetch teacher performance")
        }

        const performanceData = await performanceResponse.json()

        setTeacherPerformance(
          performanceData.teacher_performance || []
        )

      } catch (err) {
        console.error("Dashboard error:", err)
        setError(err.message || "Unable to load dashboard data")
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [])

  const getStatusStyle = (status) => {
    switch (status) {
      case "Excellent":
        return "bg-green-100 text-green-700"

      case "Good":
        return "bg-blue-100 text-blue-700"

      case "Average":
        return "bg-yellow-100 text-yellow-700"

      case "Needs Improvement":
        return "bg-red-100 text-red-700"

      default:
        return "bg-slate-100 text-slate-600"
    }
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-slate-100">

      {/* Navbar */}
      <div className="shrink-0">
        <Navbar />
      </div>

      {/* Main Layout */}
      <div className="flex flex-1 min-h-0 overflow-hidden">

        {/* Sidebar */}
        <div className="hidden md:block h-full shrink-0">
          <Sidebar />
        </div>

        {/* Dashboard Content */}
        <main className="flex-1 min-w-0 min-h-0 overflow-y-auto p-5 md:p-8">

          {/* Page Heading */}
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
              Dashboard Overview
            </h2>

            <p className="text-slate-500 mt-2">
              Monitor student records, teachers and overall academic performance.
            </p>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

            <SummaryCard
              title="Total Students"
              value={adminStats.total_students}
              icon="👨‍🎓"
            />

            <SummaryCard
              title="Total Teachers"
              value={adminStats.total_teachers}
              icon="👨‍🏫"
            />

            <SummaryCard
              title="Total Classes"
              value={adminStats.total_classes}
              icon="🏫"
            />

            <SummaryCard
              title="Teacher Assignments"
              value={adminStats.total_assignments}
              icon="📚"
            />

          </div>

          {/* Teacher Performance Analytics */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">

            <div className="mb-6">
              <h2 className="text-xl font-semibold text-slate-800">
                Teacher Performance Analytics
              </h2>

              <p className="text-sm text-slate-500 mt-2">
                Performance analysis based on students' latest prediction results.
              </p>
            </div>

            {loading ? (
              <div className="py-10 text-center text-slate-500">
                Loading teacher performance...
              </div>
            ) : error ? (
              <div className="py-10 text-center text-red-600">
                {error}
              </div>
            ) : teacherPerformance.length === 0 ? (
              <div className="py-10 text-center text-slate-500">
                No teacher performance data available.
              </div>
            ) : (
              <div className="overflow-x-auto">

                <table className="w-full min-w-[850px] text-left">

                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50">
                      <th className="px-4 py-4 text-sm font-semibold text-slate-600">
                        Teacher ID
                      </th>

                      <th className="px-4 py-4 text-sm font-semibold text-slate-600">
                        Teacher Name
                      </th>

                      <th className="px-4 py-4 text-sm font-semibold text-slate-600 text-center">
                        Students
                      </th>

                      <th className="px-4 py-4 text-sm font-semibold text-slate-600 text-center">
                        Pass
                      </th>

                      <th className="px-4 py-4 text-sm font-semibold text-slate-600 text-center">
                        Fail
                      </th>

                      <th className="px-4 py-4 text-sm font-semibold text-slate-600 text-center">
                        Pass %
                      </th>

                      <th className="px-4 py-4 text-sm font-semibold text-slate-600 text-center">
                        Fail %
                      </th>

                      <th className="px-4 py-4 text-sm font-semibold text-slate-600 text-center">
                        Performance
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {teacherPerformance.map((teacher) => (
                      <tr
                        key={teacher.teacher_id}
                        className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                      >

                        <td className="px-4 py-4 text-sm font-medium text-slate-700">
                          {teacher.teacher_id}
                        </td>

                        <td className="px-4 py-4 text-sm font-medium text-slate-800">
                          {teacher.teacher_name}
                        </td>

                        <td className="px-4 py-4 text-sm text-center text-slate-700">
                          {teacher.total_students}
                        </td>

                        <td className="px-4 py-4 text-sm text-center font-semibold text-green-600">
                          {teacher.pass_count}
                        </td>

                        <td className="px-4 py-4 text-sm text-center font-semibold text-red-600">
                          {teacher.fail_count}
                        </td>

                        <td className="px-4 py-4 text-sm text-center font-medium text-green-600">
                          {teacher.pass_percentage !== null
                            ? `${teacher.pass_percentage}%`
                            : "-"}
                        </td>

                        <td className="px-4 py-4 text-sm text-center font-medium text-red-600">
                          {teacher.fail_percentage !== null
                            ? `${teacher.fail_percentage}%`
                            : "-"}
                        </td>

                        <td className="px-4 py-4 text-center">
                          <span
                            className={`inline-block px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${getStatusStyle(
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
            )}

            <div className="mt-5 text-xs text-slate-500">
              Performance categories: Excellent (85%+), Good (70–84%),
              Average (50–69%), Needs Improvement (below 50%).
            </div>

          </div>

        </main>

      </div>

      <Footer />

    </div>
  )
}

export default Dashboard
