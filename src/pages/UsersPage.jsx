import React from "react";

const UsersPage = () => {
  return (
    <div>
      <h2 className="text-base font-semibold mb-4">Users</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full text-xs md:text-sm">
          <thead className="text-slate-400 text-left">
            <tr>
              <th className="pb-2 pr-4">Name</th>
              <th className="pb-2 pr-4">Email</th>
              <th className="pb-2 pr-4">Status</th>
            </tr>
          </thead>
          <tbody className="text-slate-100">
            <tr className="border-t border-slate-800">
              <td className="py-2 pr-4">JRadip</td>
              <td className="py-2 pr-4">jahisradipta@gmail.com</td>
              <td className="py-2 pr-4">Active</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UsersPage;
