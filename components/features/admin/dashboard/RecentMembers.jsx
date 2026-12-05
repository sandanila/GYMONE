"use client";

import { useEffect, useState } from "react";
import { getRecentMembers } from "./adminDashboardService";

function RecentMembers() {
  const [members, setMembers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadMembers() {
      try {
        const data = await getRecentMembers();
        setMembers(data);
      } catch (error) {
        console.error("Failed to load members:", error);
        setError("Unable to load members.");
      } finally {
        setIsLoading(false);
      }
    }

    loadMembers();
  }, []);

  if (isLoading) {
    return <p className="mt-8">Loading members...</p>;
  }

  if (error) {
    return <p className="mt-8 text-red-600">{error}</p>;
  }

  return (
    <section className="mt-8 rounded-xl bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-lg font-semibold text-gray-800">
        Recent Members
      </h2>

      {members.length === 0 ? (
        <p className="text-sm text-gray-500">
          No members found.
        </p>
      ) : (
        <div className="space-y-4">
          {members.map((member) => (
            <div
              key={member.id}
              className="flex flex-col gap-2 border-b border-gray-100 pb-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <h3 className="font-medium text-gray-800">
                  {member.name || "Unknown"}
                </h3>
                <p className="text-sm text-gray-500">
                  {member.email}
                </p>
              </div>

              <span className="text-sm text-gray-500">
                {member.createdAt?.toDate().toLocaleDateString("en-GB") || "N/A"}
              </span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default RecentMembers;
