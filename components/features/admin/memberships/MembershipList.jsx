"use client";

import { useEffect, useState } from "react";

import {
  getAllMemberships,
  getMemberMembershipHistory,
} from "@/components/features/admin/memberships/membershipService";
import RenewMembershipModal from "@/components/features/admin/memberships/RenewMembershipModal";

import MembershipHistoryModal from "@/components/features/admin/memberships/MembershipHistoryModal";

// Check membership status using end date
function getMembershipStatus(membership) {
  if (membership.status === "expired") {
    return "expired";
  }

  if (!membership.endDate?.toDate) {
    return "expired";
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const endDate = membership.endDate.toDate();
  endDate.setHours(0, 0, 0, 0);

  if (endDate < today) {
    return "expired";
  }

  return "active";
}

function MembershipList() {
  const [memberships, setMemberships] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");
  const [selectedMembership, setSelectedMembership] = useState(null);
  const [selectedMemberHistory, setSelectedMemberHistory] = useState(null);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [historyError, setHistoryError] = useState("");

  async function handleViewHistory(membership) {
    try {
      setHistoryLoading(true);
      setHistoryError("");
      setSelectedMemberHistory(null);

      const history = await getMemberMembershipHistory(membership.userId);

      setSelectedMemberHistory({
        memberName: membership.memberName,
        memberEmail: membership.memberEmail,
        records: history,
      });

    } catch (error) {
      console.error("Failed to load membership history:", error);
      setHistoryError(error.message || "Unable to load membership history.");

    } finally {
      setHistoryLoading(false);
    }
  }

  // Load memberships
  async function refreshMemberships() {
    try {
      setError("");

      const data = await getAllMemberships();

      setMemberships(data);
    } catch (error) {
      console.error("Failed to refresh memberships:", error);
      setError(error.message || "Unable to refresh memberships.");
    }
  }

  useEffect(() => {
    async function loadMemberships() {
      try {
        setIsLoading(true);
        await refreshMemberships();
      } finally {
        setIsLoading(false);
      }
    }

    loadMemberships();
  }, []);

  // Filter memberships
  const filteredMemberships = memberships.filter((membership) => {
    const status = getMembershipStatus(membership);

    return filter === "all" || status === filter;
  });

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
              <th className="p-4">Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredMemberships.length === 0 ? (
              <tr>
                <td colSpan="7" className="p-6 text-center text-gray-500">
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

                    <td className="p-4">
                      <div className="flex flex-wrap gap-2">
                        {/* View Membership History */}
                        <button
                          onClick={() => handleViewHistory(membership)}
                          className="rounded-lg bg-gray-800 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700"
                        >
                          View History
                        </button>

                        {/* Renew Expired Membership */}
                        {status === "expired" && (
                          <button
                            onClick={() => setSelectedMembership(membership)}
                            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                          >
                            Renew
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Renew Membership Modal */}
      {selectedMembership && (
        <RenewMembershipModal
          membership={selectedMembership}
          onClose={() => setSelectedMembership(null)}
          onRenewed={refreshMemberships}
        />
      )}

      {(selectedMemberHistory || historyLoading || historyError) && (
        <MembershipHistoryModal
          member={selectedMemberHistory}
          history={selectedMemberHistory?.records || []}
          isLoading={historyLoading}
          error={historyError}
          onClose={() => {
            setSelectedMemberHistory(null);
            setHistoryError("");
          }}
        />
      )}
    </div>
  );
}

export default MembershipList;
