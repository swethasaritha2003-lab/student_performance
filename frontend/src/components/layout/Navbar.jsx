import { useNavigate } from "react-router-dom"

function Navbar() {
  const navigate = useNavigate()
  const userRole = localStorage.getItem("user_role")

  const handleLogout = () => {
    localStorage.removeItem("access_token")
    localStorage.removeItem("user_role")
    navigate("/login", { replace: true })
  }

  return (
    <nav className="bg-white border-b border-slate-200 shadow-sm px-6 py-4">
      <div className="max-w-9xl mx-auto flex items-center justify-between">

        {/* Logo and Branding */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
            <span className="text-white text-lg font-bold">SP</span>
          </div>

          <div>
            <h1 className="text-lg font-bold text-slate-800">
              Student Performance
            </h1>
            <p className="text-xs text-slate-500">
              Prediction System
            </p>
          </div>
        </div>

        {/* Navigation and Logout */}
        <div className="flex items-center gap-3">
          {userRole === "Admin" && (
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
            >
              Logout
            </button>
          )}
        </div>

      </div>
    </nav>
  )
}

export default Navbar