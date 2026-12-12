// import { NavLink, Link } from "react-router-dom";

// function Sidebar() {
//   const navigationItems = [
//     {
//       name: "Dashboard",
//       path: "/",
//       icon: "▦",
//     },
//     {
//       name: "Students",
//       path: "/students",
//       icon: "♙",
//     },
//     {
//       name: "Teachers",
//       path: "/teachers",
//       icon: "♟",
//     },
//     {
//       name: "Classes & Sections",
//       path: "/classes",
//       icon: "▤",
//     },
//     {
//       name: "Teacher Assignments",
//       path: "/assignments",
//       icon: "♧",
//     },
//   ];

//   return (
//     <aside className="w-64 min-h-screen shrink-0 bg-slate-900 p-5 text-white">

//       {/* Sidebar Heading */}
//       <div className="mb-8">
//         <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
//           Main Menu
//         </p>
//       </div>

//       {/* Navigation Links */}
//       <nav className="space-y-2">

//         {navigationItems.map((item) => (
//           <NavLink
//             key={item.path}
//             to={item.path}
//             end={item.path === "/"}
//             className={({ isActive }) =>
//               `flex items-center gap-3 rounded-lg px-4 py-3 font-medium transition-colors ${
//                 isActive
//                   ? "bg-blue-600 text-white"
//                   : "text-slate-300 hover:bg-slate-800 hover:text-white"
//               }`
//             }
//           >
//             <span>{item.icon}</span>
//             {item.name}
//           </NavLink>
//         ))}

//         {/* Prediction Options */}
//         <div className="border-t border-slate-700 my-5 pt-5">

//           <p className="mb-3 px-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
//             Predictions
//           </p>

//           <Link
//             to="/#prediction-form"
//             className="flex items-center gap-3 rounded-lg px-4 py-3 text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
//           >
//             <span>＋</span>
//             New Prediction
//           </Link>

//           <div className="flex items-center justify-between px-4 py-3 text-slate-500">
//             <div className="flex items-center gap-3">
//               <span>◷</span>
//               Prediction History
//             </div>
//             <span className="text-xs">Soon</span>
//           </div>

//         </div>

//       </nav>

//       {/* Sidebar Bottom */}
//       <div className="mt-12 border-t border-slate-700 pt-5">
//         <p className="text-xs text-slate-400">
//           Student Performance
//         </p>
//         <p className="mt-1 text-xs text-slate-500">
//           ML Prediction System
//         </p>
//       </div>

//     </aside>
//   );
// }

// export default Sidebar;



import { NavLink, Link } from "react-router-dom";

function Sidebar() {
  const navigationItems = [
    { name: "Dashboard", path: "/", icon: "▦" },
    { name: "Students", path: "/students", icon: "♙" },
    { name: "Teachers", path: "/teachers", icon: "♟" },
    { name: "Classes & Sections", path: "/classes", icon: "▤" },
    { name: "Teacher Assignments", path: "/assignments", icon: "♧" },
  ];

  return (
    <aside className="flex h-full w-64 shrink-0 flex-col overflow-y-auto bg-slate-900 p-5 text-white">

      {/* Sidebar Heading */}
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Main Menu
        </p>
      </div>

      {/* Navigation Links */}
      <nav className="space-y-2">
        {navigationItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-4 py-3 font-medium transition-colors ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`
            }
          >
            <span>{item.icon}</span>
            {item.name}
          </NavLink>
        ))}

        {/* Prediction Options */}
        <div className="my-5 border-t border-slate-700 pt-5">
          <p className="mb-3 px-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Predictions
          </p>

          <Link
            to="/#prediction-form"
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
          >
            <span>＋</span>
            New Prediction
          </Link>

          <NavLink
  to="/prediction-history"
  className={({ isActive }) =>
    `flex items-center gap-3 rounded-lg px-4 py-3 font-medium transition-colors ${
      isActive
        ? "bg-blue-600 text-white"
        : "text-slate-300 hover:bg-slate-800 hover:text-white"
    }`
  }
>
  <span>◷</span>
  Prediction History
</NavLink>
        </div>
      </nav>

      {/* Sidebar Bottom */}
      <div className="mt-auto border-t border-slate-700 pt-5">
        <p className="text-xs text-slate-400">
          Student Performance
        </p>
        <p className="mt-1 text-xs text-slate-500">
          ML Prediction System
        </p>
      </div>

    </aside>
  );
}

export default Sidebar;
