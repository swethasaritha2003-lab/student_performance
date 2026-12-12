
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// function ForgotPassword() {
//   const [role, setRole] = useState("Teacher");
//   const [email, setEmail] = useState("");
//   const [studentId, setStudentId] = useState("");

//   const navigate = useNavigate();

//   const handleVerify = (e) => {
//     e.preventDefault();

//     // Backend verification will be added in the next step.
//     console.log({
//       role,
//       email,
//       studentId: role === "Student" ? studentId : undefined,
//     });
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
//       <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg">
//         <h2 className="text-2xl font-bold text-gray-800 text-center">
//           Forgot Password?
//         </h2>

//         <p className="text-gray-500 text-sm text-center mt-2">
//           Verify your account to reset your password.
//         </p>

//         <form onSubmit={handleVerify} className="mt-6 space-y-4">
//           <div>
//             <label className="block text-sm font-medium mb-2">
//               Select Role
//             </label>

//             <select
//               value={role}
//               onChange={(e) => {
//                 setRole(e.target.value);
//                 setEmail("");
//                 setStudentId("");
//               }}
//               className="w-full border rounded-lg p-3"
//             >
//               <option value="Teacher">Teacher</option>
//               <option value="Student">Student</option>
//             </select>
//           </div>

//           {role === "Student" && (
//             <div>
//               <label className="block text-sm font-medium mb-2">
//                 Student ID
//               </label>

//               <input
//                 type="text"
//                 value={studentId}
//                 onChange={(e) => setStudentId(e.target.value)}
//                 placeholder="Enter your Student ID"
//                 required
//                 className="w-full border rounded-lg p-3"
//               />
//             </div>
//           )}

//           <div>
//             <label className="block text-sm font-medium mb-2">
//               Registered Email ID
//             </label>

//             <input
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               placeholder="Enter your registered email"
//               required
//               className="w-full border rounded-lg p-3"
//             />
//           </div>

//           <button
//             type="submit"
//             className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
//           >
//             Verify Account
//           </button>
//         </form>

//         <button
//           onClick={() => navigate("/login")}
//           className="w-full mt-5 text-gray-600 hover:text-blue-600"
//         >
//           Back to Login
//         </button>
//       </div>
//     </div>
//   );
// }

// export default ForgotPassword;



import { useState } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = "http://127.0.0.1:8000";

function ForgotPassword() {
  const [role, setRole] = useState("Teacher");
  const [email, setEmail] = useState("");
  const [studentId, setStudentId] = useState("");

  const [verified, setVerified] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleVerify = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(
        `${API_URL}/auth/forgot-password/verify`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            role,
            email: email.trim(),
            student_id: role === "Student" ? studentId.trim() : null,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Account verification failed.");
      }

      setVerified(true);
      setMessage("Account verified successfully. You can reset your password now.");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (newPassword.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("New password and confirm password do not match.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `${API_URL}/auth/forgot-password/reset`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            role,
            email: email.trim(),
            student_id: role === "Student" ? studentId.trim() : null,
            new_password: newPassword,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Password reset failed.");
      }

      setMessage("Password reset successfully! Redirecting to login...");

      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold text-gray-800 text-center">
          Forgot Password?
        </h2>

        <p className="text-gray-500 text-sm text-center mt-2">
          {verified
            ? "Create a new password for your account."
            : "Verify your account to reset your password."}
        </p>

        {error && (
          <div className="mt-5 p-3 rounded-lg bg-red-100 text-red-700 text-sm">
            {error}
          </div>
        )}

        {message && (
          <div className="mt-5 p-3 rounded-lg bg-green-100 text-green-700 text-sm">
            {message}
          </div>
        )}

        {!verified ? (
          <form onSubmit={handleVerify} className="mt-6 space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Select Role
              </label>

              <select
                value={role}
                onChange={(e) => {
                  setRole(e.target.value);
                  setEmail("");
                  setStudentId("");
                  setError("");
                  setMessage("");
                }}
                className="w-full border rounded-lg p-3"
              >
                <option value="Admin">Admin</option>
                <option value="Teacher">Teacher</option>
                <option value="Student">Student</option>
              </select>
            </div>

            {role === "Student" && (
              <div>
                <label className="block text-sm font-medium mb-2">
                  Student ID
                </label>

                <input
                  type="text"
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  placeholder="Enter your Student ID"
                  required
                  className="w-full border rounded-lg p-3"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium mb-2">
                Registered Email ID
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your registered email"
                required
                className="w-full border rounded-lg p-3"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? "Verifying..." : "Verify Account"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleResetPassword} className="mt-6 space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                New Password
              </label>

              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password"
                minLength={8}
                required
                className="w-full border rounded-lg p-3"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Confirm Password
              </label>

              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                minLength={8}
                required
                className="w-full border rounded-lg p-3"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? "Resetting..." : "Reset Password"}
            </button>
          </form>
        )}

        <button
          onClick={() => navigate("/login")}
          className="w-full mt-5 text-gray-600 hover:text-blue-600"
        >
          Back to Login
        </button>
      </div>
    </div>
  );
}

export default ForgotPassword;
