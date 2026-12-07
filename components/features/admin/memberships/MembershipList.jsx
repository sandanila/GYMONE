"use client";

import { useEffect, useState } from "react";

import { getAllMemberships } from "@/components/features/admin/memberships/membershipService";

// Check membership status using end date
function getMembershipStatus(membership) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const endDate = membership.endDate.toDate();
  endDate.setHours(0, 0, 0, 0);

  if (endDate < today) {
    return "expired";
  }

  return membership.status;
}
function MembershipList() {
  const [memberships, setMemberships] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");

  // Filter memberships based on selected status
  const filteredMemberships = memberships.filter((membership) => {
    const status = getMembershipStatus(membership);

    if (filter === "all") {
      return true;
    }

    return status === filter;
  });

  useEffect(() => {
    async function loadMemberships() {
      try {
        setIsLoading(true);
        setError("");

        const data = await getAllMemberships();

        setMemberships(data);
      } catch (error) {
        console.error("Failed to load memberships:", error);
        setError(error.message || "Unable to load memberships.");
      } finally {
        setIsLoading(false);
      }
    }

    loadMemberships();
  }, []);

  if (isLoading) {
    return <p className="p-4 text-gray-600">Loading memberships...</p>;
  }

  if (error) {
    return <p className="p-4 text-red-600">{error}</p>;
  }

  return (
    <div>
      {/* Membership Filter Buttons */}
      <div className="mb-5 flex flex-wrap gap-3">
        <button
          onClick={() => setFilter("all")}
          className={`rounded-lg px-4 py-2 ${
            filter === "all"
              ? "bg-gray-800 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          All
        </button>

        <button
          onClick={() => setFilter("active")}
          className={`rounded-lg px-4 py-2 ${
            filter === "active"
              ? "bg-green-600 text-white"
              : "bg-green-100 text-green-700"
          }`}
        >
          Active
        </button>

        <button
          onClick={() => setFilter("expired")}
          className={`rounded-lg px-4 py-2 ${
            filter === "expired"
              ? "bg-red-600 text-white"
              : "bg-red-100 text-red-700"
          }`}
        >
          Expired
        </button>
      </div>

      {/* Membership Table */}
      <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="p-4">Member</th>
              <th className="p-4">Plan</th>
              <th className="p-4">Price</th>
              <th className="p-4">Start Date</th>
              <th className="p-4">End Date</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>

          <tbody>
            {filteredMemberships.length === 0 ? (
              <tr>
                <td colSpan="6" className="p-6 text-center text-gray-500">
                  No memberships found.
                </td>
              </tr>
            ) : (
              filteredMemberships.map((membership) => {
                const status = getMembershipStatus(membership);

                return (
                  <tr key={membership.id} className="border-t">
                    <td className="p-4">
                      <p className="font-medium text-gray-800">
                        {membership.memberName}
                      </p>
                      <p className="text-gray-500">{membership.memberEmail}</p>
                    </td>

                    <td className="p-4">{membership.planName}</td>

                    <td className="p-4">
                      Rs. {Number(membership.price).toLocaleString("en-LK")}
                    </td>

                    <td className="p-4">
                      {membership.startDate
                        ?.toDate()
                        .toLocaleDateString("en-GB")}
                    </td>

                    <td className="p-4">
                      {membership.endDate?.toDate().toLocaleDateString("en-GB")}
                    </td>

                    <td className="p-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          status === "expired"
                            ? "bg-red-100 text-red-700"
                            : "bg-green-100 text-green-700"
                        }`}
                      >
                        {status}
                      </span>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default MembershipList;
