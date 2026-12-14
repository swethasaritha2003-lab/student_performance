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
