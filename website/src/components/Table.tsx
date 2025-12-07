// Table.tsx
// import React, { useState } from "react";
// import data from "../data.json";

// interface Row {
//   id: number;
//   firstName: string | null;
//   lastName: string;
//   age: number | null;
// }

// const Table = () => {
//   const [rows, setRows] = useState<Row[]>(data as Row[]);
//   const [firstName, setFirstName] = useState("");
//   const [lastName, setLastName] = useState("");
//   const [age, setAge] = useState<string>(""); // Use string for input, convert to number/null

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();

//     if (!firstName.trim() || !lastName.trim()) {
//       alert("Please enter both first and last name.");
//       return;
//     }

//     // Parse age: if empty → null, if invalid → null, else number
//     const parsedAge = age.trim() === "" ? null : Number(age.trim());
//     const finalAge = isNaN(parsedAge!) ? null : parsedAge;

//     const newRow: Row = {
//       id: Math.max(...rows.map((r) => r.id)) + 1,
//       firstName: firstName.trim(),
//       lastName: lastName.trim(),
//       age: finalAge,
//     };

//     setRows([...rows, newRow]);
//     setFirstName("");
//     setLastName("");
//     setAge(""); // reset age input
//   };

//   return (
//     <div>
//       {/* ✅ Form with First Name, Last Name, and Age */}
//       <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
//         <h3>Add New Person</h3>
//         <div
//           style={{
//             display: "flex",
//             gap: "10px",
//             alignItems: "center",
//             flexWrap: "wrap",
//           }}
//         >
//           <input
//             type="text"
//             value={firstName}
//             onChange={(e) => setFirstName(e.target.value)}
//             placeholder="First Name"
//             style={{
//               padding: "6px",
//               border: "1px solid #ccc",
//               borderRadius: "4px",
//             }}
//           />
//           <input
//             type="text"
//             value={lastName}
//             onChange={(e) => setLastName(e.target.value)}
//             placeholder="Last Name"
//             style={{
//               padding: "6px",
//               border: "1px solid #ccc",
//               borderRadius: "4px",
//             }}
//           />
//           <input
//             type="number"
//             value={age}
//             onChange={(e) => setAge(e.target.value)}
//             placeholder="Age"
//             style={{
//               padding: "6px",
//               border: "1px solid #ccc",
//               borderRadius: "4px",
//               width: "100px",
//             }}
//           />
//           <button
//             type="submit"
//             style={{
//               padding: "6px 12px",
//               backgroundColor: "#007bff",
//               color: "white",
//               border: "none",
//               borderRadius: "4px",
//               cursor: "pointer",
//             }}
//           >
//             Submit
//           </button>
//         </div>
//       </form>

//       {/*  Table */}
//       <table style={{ borderCollapse: "collapse", width: "100%" }}>
//         <thead>
//           <tr>
//             <th style={{ border: "1px solid #000", padding: "8px" }}>ID</th>
//             <th style={{ border: "1px solid #000", padding: "8px" }}>
//               Last Name
//             </th>
//             <th style={{ border: "1px solid #000", padding: "8px" }}>
//               First Name
//             </th>
//             <th style={{ border: "1px solid #000", padding: "8px" }}>Age</th>
//           </tr>
//         </thead>
//         <tbody>
//           {rows.map((row) => (
//             <tr key={row.id}>
//               <td style={{ border: "1px solid #000", padding: "8px" }}>
//                 {row.id}
//               </td>
//               <td style={{ border: "1px solid #000", padding: "8px" }}>
//                 {row.lastName}
//               </td>
//               <td style={{ border: "1px solid #000", padding: "8px" }}>
//                 {row.firstName ?? "—"}
//               </td>
//               <td style={{ border: "1px solid #000", padding: "8px" }}>
//                 {row.age ?? "—"}
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default Table;

// // Table.tsx
// import data from "../data.json"; // ✅ MUST HAVE THIS LINE

// interface Row {
//   id: number;
//   lastName: string;
//   firstName: string | null;
//   age: number | null;
// }

// const Table = () => {
//   const rows = data as Row[]; // ✅ Type assertion

//   return (
//     <table style={{ borderCollapse: "collapse" }}>
//       <thead>
//         <tr>
//           <th style={{ border: "1px solid black", padding: "8px" }}>ID</th>
//           <th style={{ border: "1px solid black", padding: "8px" }}>
//             Last Name
//           </th>
//           <th style={{ border: "1px solid black", padding: "8px" }}>
//             First Name
//           </th>
//           <th style={{ border: "1px solid black", padding: "8px" }}>Age</th>
//         </tr>
//       </thead>
//       <tbody>
//         {rows.map((row) => (
//           <tr key={row.id}>
//             <td style={{ border: "1px solid black", padding: "8px" }}>
//               {row.id}
//             </td>
//             <td style={{ border: "1px solid black", padding: "8px" }}>
//               {row.lastName}
//             </td>
//             <td style={{ border: "1px solid black", padding: "8px" }}>
//               {row.firstName ?? "—"}
//             </td>
//             <td style={{ border: "1px solid black", padding: "8px" }}>
//               {row.age ?? "—"}
//             </td>
//           </tr>
//         ))}
//       </tbody>
//     </table>
//   );
// };

// export default Table;

import React, { useState } from "react";
import data from "../data.json";

interface Row {
  id: number;
  firstName: string | null;
  lastName: string;
  age: number | null;
}

const Table = () => {
  const [rows, setRows] = useState<Row[]>(data as Row[]);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [age, setAge] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!firstName.trim() || !lastName.trim()) {
      alert("Please enter both first and last name.");
      return;
    }

    const parsedAge = age.trim() === "" ? null : Number(age.trim());
    const finalAge = isNaN(parsedAge!) ? null : parsedAge;

    const newRow: Row = {
      id: Math.max(...rows.map((r) => r.id)) + 1,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      age: finalAge,
    };

    setRows([...rows, newRow]);
    setFirstName("");
    setLastName("");
    setAge("");
  };

  return (
    <div>
      {/* Form */}
      <form onSubmit={handleSubmit} className="mb-5">
        <h3>Add New Person</h3>
        <div className="flex flex-col gap-3">
          <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="First Name"
            className="p-2 border border-gray-300 rounded"
          />
          <input
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="Last Name"
            className="p-2 border border-gray-300 rounded"
          />
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="Age"
            className="p-2 border border-gray-300 rounded w-24"
          />
          <button
            type="submit"
            className="px-3 py-2 bg-blue-600 text-white rounded cursor-pointer"
          >
            Submit
          </button>
        </div>
      </form>

      {/* Table */}
      <table className="border-collapse w-full">
        <thead>
          <tr>
            <th className="border border-black p-2">ID</th>
            <th className="border border-black p-2">Last Name</th>
            <th className="border border-black p-2">First Name</th>
            <th className="border border-black p-2">Age</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td className="border border-black p-2">{row.id}</td>
              <td className="border border-black p-2">{row.lastName}</td>
              <td className="border border-black p-2">
                {row.firstName ?? "—"}
              </td>
              <td className="border border-black p-2">{row.age ?? "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
