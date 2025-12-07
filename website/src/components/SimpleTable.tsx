// const SimpleTable = () => {
//   const rows = [
//     { id: 1, lastName: "Snow", firstName: "Jon", age: 35 },
//     { id: 2, lastName: "Lannister", firstName: "Cersei", age: 42 },
//     { id: 3, lastName: "Lannister", firstName: "Jaime", age: 45 },
//     { id: 4, lastName: "Stark", firstName: "Arya", age: 16 },
//     { id: 5, lastName: "Targaryen", firstName: "Daenerys", age: null },
//     { id: 6, lastName: "Melisandre", firstName: null, age: 150 },
//     { id: 7, lastName: "Clifford", firstName: "Ferrara", age: 44 },
//     { id: 8, lastName: "Frances", firstName: "Rossini", age: 36 },
//     { id: 9, lastName: "Roxie", firstName: "Harvey", age: 65 },
//   ];

//   return (
//     <table style={{ border: "1px solid black", borderCollapse: "collapse" }}>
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

// export default SimpleTable;
