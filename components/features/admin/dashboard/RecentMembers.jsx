const recentMembers = [
  {
    id: 1,
    name: "Kasun Perera",
    email: "kasun@gmail.com",
    joinedDate: "Dec 02, 2026",
    status: "Active",
  },
  {
    id: 2,
    name: "Nimal Silva",
    email: "nimal@gmail.com",
    joinedDate: "Dec 01, 2026",
    status: "Active",
  },
  {
    id: 3,
    name: "Amal Fernando",
    email: "amal@gmail.com",
    joinedDate: "Nov 30, 2026",
    status: "Pending",
  },
];

function RecentMembers() {
  return (
    <section className="mt-8 rounded-xl bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-800">Recent Members</h2>

        <button className="text-sm font-medium text-blue-600 hover:text-blue-800">
          View All
        </button>
      </div>

      <div className="space-y-4">
        {recentMembers.map((member) => (
          <div
            key={member.id}
            className="flex flex-col gap-2 border-b border-gray-100 pb-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <h3 className="font-medium text-gray-800">{member.name}</h3>
              <p className="text-sm text-gray-500">{member.email}</p>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-500">{member.joinedDate}</span>

              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  member.status === "Active"
                    ? "bg-green-100 text-green-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {member.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default RecentMembers;
