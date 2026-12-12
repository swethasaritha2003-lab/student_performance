// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// function Login() {
//   const navigate = useNavigate();

//   const [selectedRole, setSelectedRole] = useState("Admin");

//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//   });

//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const roles = [
//     { name: "Admin", icon: "🛡️" },
//     { name: "Teacher", icon: "👨‍🏫" },
//     { name: "Student", icon: "🎓" },
//   ];

//   const handleRoleChange = (role) => {
//     setSelectedRole(role);
//     setError("");
//     setFormData({ email: "", password: "" });
//     setShowPassword(false);
//   };

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     setError("");
//     setLoading(true);

//     try {
//       const response = await fetch("http://127.0.0.1:8000/auth/login", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(formData),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.detail || "Login failed");
//       }

//       // Verify selected login role
//       if (data.role !== selectedRole) {
//         throw new Error(
//           `This account is not registered as ${selectedRole}. Please select the correct login type.`
//         );
//       }

//       // Store authentication details
//       localStorage.setItem("access_token", data.access_token);
//       localStorage.setItem("user_role", data.role);
//       localStorage.setItem("user_name", data.full_name);

//       // Redirect according to selected role
//       if (data.role === "Admin") {
//         navigate("/admin-dashboard");
//       } else if (data.role === "Teacher") {
//         navigate("/teacher-dashboard");
//       } else if (data.role === "Student") {
//         navigate("/student-dashboard");
//       }

//     } catch (err) {
//       setError(err.message || "Unable to connect to server");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="h-dvh overflow-hidden flex items-center justify-center bg-slate-100 px-4 py-4">

//       <div className="grid w-full max-w-5xl max-h-full grid-rows-[minmax(0,1fr)] overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-2">

//         {/* Left Section - Unchanged */}
//         <div className="hidden md:flex flex-col justify-between bg-gradient-to-br from-blue-700 to-indigo-900 p-12 text-white">

//           <div>
//             <div className="mb-12 flex items-center gap-3">
//               <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 text-2xl font-bold">
//                 S
//               </div>

//               <div>
//                 <h1 className="text-xl font-bold">
//                   Student Performance
//                 </h1>
//                 <p className="text-sm text-blue-200">
//                   Prediction System
//                 </p>
//               </div>
//             </div>

//             <h2 className="text-4xl font-bold leading-tight">
//               Empowering Education Through Data
//             </h2>

//             <p className="mt-6 leading-7 text-blue-100">
//               Monitor academic performance, manage students,
//               track progress and make smarter educational decisions
//               with machine learning.
//             </p>
//           </div>

//           <div>
//             <p className="text-sm text-blue-200">
//               Smart Analytics • Better Learning • Brighter Futures
//             </p>
//           </div>
//         </div>

//         {/* Right Section - Updated */}
//         <div className="flex min-h-0 overflow-y-auto p-6 sm:p-8">

//           <div className="m-auto w-full max-w-md">

//             <div className="mb-5">
//               <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
//                 Welcome Back
//               </p>

//               <h2 className="mt-2 text-3xl font-bold text-slate-900">
//                 Sign in to your account
//               </h2>

//               <p className="mt-3 text-sm text-slate-500">
//                 Select your account type to continue.
//               </p>
//             </div>

//             {/* Role Selection */}
//             <div className="mb-5 grid grid-cols-3 gap-3">

//               {roles.map((role) => (
//                 <button
//                   key={role.name}
//                   type="button"
//                   onClick={() => handleRoleChange(role.name)}
//                   className={`flex flex-col items-center justify-center gap-2 rounded-xl border-2 px-2 py-4 transition ${
//                     selectedRole === role.name
//                       ? "border-blue-600 bg-blue-50 text-blue-700 shadow-sm"
//                       : "border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:bg-slate-50"
//                   }`}
//                 >
//                   <span className="text-2xl">{role.icon}</span>

//                   <span className="text-sm font-semibold">
//                     {role.name}
//                   </span>
//                 </button>
//               ))}

//             </div>

//             {/* Selected Role */}
//             <div className="mb-4">
//               <h3 className="text-xl font-bold text-slate-900">
//                 {selectedRole} Login
//               </h3>

//               <p className="mt-1 text-sm text-slate-500">
//                 Enter your {selectedRole.toLowerCase()} credentials.
//               </p>
//             </div>

//             {/* Login Form */}
//             <form onSubmit={handleSubmit} className="space-y-4">

//               {/* Email */}
//               <div>
//                 <label className="mb-2 block text-sm font-semibold text-slate-700">
//                   Email Address
//                 </label>

//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   placeholder="Enter your email"
//                   required
//                   className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
//                 />
//               </div>

//               {/* Password */}
//               <div>
//                 <label className="mb-2 block text-sm font-semibold text-slate-700">
//                   Password
//                 </label>

//                 <div className="relative">
//                   <input
//                     type={showPassword ? "text" : "password"}
//                     name="password"
//                     value={formData.password}
//                     onChange={handleChange}
//                     placeholder="Enter your password"
//                     required
//                     className="w-full rounded-xl border border-slate-200 px-4 py-3 pr-20 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
//                   />

//                   <button
//                     type="button"
//                     onClick={() => setShowPassword(!showPassword)}
//                     className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-blue-600 hover:text-blue-800"
//                   >
//                     {showPassword ? "Hide" : "Show"}
//                   </button>
//                 </div>
//               </div>

//               {/* Error */}
//               {error && (
//                 <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
//                   {error}
//                 </div>
//               )}

//               {/* Login Button */}
//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="w-full rounded-xl bg-blue-600 py-3.5 font-semibold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
//               >
//                 {loading
//                   ? "Signing in..."
//                   : `Sign In as ${selectedRole}`}
//               </button>

//             </form>

//             <div className="mt-5 border-t border-slate-100 pt-4 text-center">
//               <p className="text-xs text-slate-400">
//                 Secure access for Admin, Teachers and Students
//               </p>

//               <p className="mt-2 text-xs text-slate-400">
//                 Student Performance Prediction System © 2026
//               </p>
//             </div>

//           </div>
//         </div>

//       </div>
//     </div>
//   );
// }

// export default Login;




import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [selectedRole, setSelectedRole] = useState("Admin");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // First login password states
  const [showFirstLoginChoice, setShowFirstLoginChoice] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);

  const roles = [
    { name: "Admin", icon: "🛡️" },
    { name: "Teacher", icon: "👨‍🏫" },
    { name: "Student", icon: "🎓" },
  ];

  const handleRoleChange = (role) => {
    setSelectedRole(role);
    setError("");
    setFormData({ email: "", password: "" });
    setShowPassword(false);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Redirect according to role
  const redirectToDashboard = (role) => {
    if (role === "Admin") {
      navigate("/admin-dashboard");
    } else if (role === "Teacher") {
      navigate("/teacher-dashboard");
    } else if (role === "Student") {
      navigate("/student-dashboard");
    }
  };

  // Login
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:8000/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Login failed");
      }

      if (data.role !== selectedRole) {
        throw new Error(
          `This account is not registered as ${selectedRole}. Please select the correct login type.`
        );
      }

      // Store authentication details
      localStorage.setItem("access_token", data.access_token);
      localStorage.setItem("user_role", data.role);
      localStorage.setItem("user_name", data.full_name);

      // First login password choice
      if (data.must_change_password === true && data.role !== "Admin") {
        setShowFirstLoginChoice(true);
      } else {
        redirectToDashboard(data.role);
      }

    } catch (err) {
      setError(err.message || "Unable to connect to server");
    } finally {
      setLoading(false);
    }
  };

  // Change password
  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setError("");

    if (newPassword.length < 8) {
      setError("New password must contain at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("New password and confirm password do not match.");
      return;
    }

    if (newPassword === formData.password) {
      setError("New password must be different from current password.");
      return;
    }

    setLoading(true);

    try {
      const token = localStorage.getItem("access_token");

      const response = await fetch(
        "http://127.0.0.1:8000/auth/change-password",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            current_password: formData.password,
            new_password: newPassword,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Password change failed");
      }

      alert("Password changed successfully!");

      redirectToDashboard(selectedRole);

    } catch (err) {
      setError(err.message || "Unable to change password");
    } finally {
      setLoading(false);
    }
  };

  // Continue with existing password
  const handleContinueWithCurrentPassword = async () => {
    setError("");
    setLoading(true);

    try {
      const token = localStorage.getItem("access_token");

      const response = await fetch(
        "http://127.0.0.1:8000/auth/continue-with-current-password",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Unable to continue");
      }

      redirectToDashboard(selectedRole);

    } catch (err) {
      setError(err.message || "Unable to continue");
    } finally {
      setLoading(false);
    }
  };

  // First login password choice screen
  if (showFirstLoginChoice) {
    return (
      <div className="min-h-dvh flex items-center justify-center bg-slate-100 px-4 py-8">

        <div className="w-full max-w-lg rounded-3xl bg-white p-8 shadow-xl">

          <div className="mb-6 text-center">

            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-3xl">
              🔐
            </div>

            <h2 className="text-2xl font-bold text-slate-900">
              Welcome, {localStorage.getItem("user_name")}!
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              This is your first login. You are currently using your
              default password. You can change it now or continue
              with your current password.
            </p>

          </div>

          {error && (
            <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}

          {/* Change Password Form */}
          <form onSubmit={handlePasswordChange} className="space-y-4">

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                New Password
              </label>

              <div className="relative">
                <input
                  type={showNewPassword ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter new password"
                  minLength={8}
                  required
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 pr-20 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />

                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-blue-600"
                >
                  {showNewPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Confirm New Password
              </label>

              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter new password"
                required
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-blue-600 py-3.5 font-semibold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Updating Password..." : "Change Password Now"}
            </button>

          </form>

          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-slate-200"></div>
            <span className="text-xs font-medium text-slate-400">OR</span>
            <div className="h-px flex-1 bg-slate-200"></div>
          </div>

          <button
            type="button"
            onClick={handleContinueWithCurrentPassword}
            disabled={loading}
            className="w-full rounded-xl border border-slate-300 bg-white py-3.5 font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
          >
            {loading ? "Please wait..." : "Continue with Current Password"}
          </button>

          <p className="mt-5 text-center text-xs text-slate-400">
            You can change your password later from your profile settings.
          </p>

        </div>
      </div>
    );
  }

  // Normal login screen
  return (
    <div className="h-dvh overflow-hidden flex items-center justify-center bg-slate-100 px-4 py-4">

      <div className="grid w-full max-w-5xl max-h-full grid-rows-[minmax(0,1fr)] overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-2">

        {/* Left Section */}
        <div className="hidden md:flex flex-col justify-between bg-gradient-to-br from-blue-700 to-indigo-900 p-12 text-white">

          <div>
            <div className="mb-12 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 text-2xl font-bold">
                S
              </div>

              <div>
                <h1 className="text-xl font-bold">
                  Student Performance
                </h1>
                <p className="text-sm text-blue-200">
                  Prediction System
                </p>
              </div>
            </div>

            <h2 className="text-4xl font-bold leading-tight">
              Empowering Education Through Data
            </h2>

            <p className="mt-6 leading-7 text-blue-100">
              Monitor academic performance, manage students,
              track progress and make smarter educational decisions
              with machine learning.
            </p>
          </div>

          <div>
            <p className="text-sm text-blue-200">
              Smart Analytics • Better Learning • Brighter Futures
            </p>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex min-h-0 overflow-y-auto p-4 sm:p-4">

          <div className="m-auto w-full max-w-md">

            <div className="mb-3">
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
                Welcome Back
              </p>

              <h2 className="mt-1 text-3xl font-bold text-slate-900">
                Sign in to your account
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Select your account type to continue.
              </p>
            </div>

            {/* Role Selection */}
            <div className="mb-2 grid grid-cols-3 gap-3">

              {roles.map((role) => (
                <button
                  key={role.name}
                  type="button"
                  onClick={() => handleRoleChange(role.name)}
                  className={`flex flex-col items-center justify-center gap-2 rounded-xl border-2 px-2 py-4 transition ${
                    selectedRole === role.name
                      ? "border-blue-600 bg-blue-50 text-blue-700 shadow-sm"
                      : "border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:bg-slate-50"
                  }`}
                >
                  <span className="text-2xl">{role.icon}</span>

                  <span className="text-sm font-semibold">
                    {role.name}
                  </span>
                </button>
              ))}

            </div>

            <div className="mb-4">
              <h3 className="text-xl font-bold text-slate-900">
                {selectedRole} Login
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Enter your {selectedRole.toLowerCase()} credentials.
              </p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-3">

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Password
                </label>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    required
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 pr-20 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-blue-600 hover:text-blue-800"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>
              <div className="flex justify-end mt-2">
                <button
                  type="button"
                  onClick={() => navigate("/forgot-password")}
                  className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                >
                  Forgot Password?
                </button>
              </div>

              {error && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-1 text-sm text-red-600">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-blue-600 py-2 font-semibold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading
                  ? "Signing in..."
                  : `Sign In as ${selectedRole}`}
              </button>

            </form>

            <div className="mt-2 border-t border-slate-100 pt-2 text-center">
              {/* <p className="text-xs text-slate-400">
                Secure access for Admin, Teachers and Students
              </p> */}

              <p className="mt-2 text-xs text-slate-400">
                Student Performance Prediction System © 2026
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Login;
