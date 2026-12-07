"use client";

import AssignMembershipForm from "@/components/features/admin/memberships/AssignMembershipForm";
import MembershipList from "@/components/features/admin/memberships/MembershipList";

function MembershipsPage() {
  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Membership Management
        </h1>

        <p className="mt-2 text-gray-600">
          Assign membership plans to gym members.
        </p>
      </div>

      {/* Assign Membership Form */}
      <div className="mb-10 max-w-2xl">
        <AssignMembershipForm />
      </div>

      {/* Membership List */}
      <div>
        <h2 className="mb-5 text-2xl font-bold text-gray-800">
          All Memberships
        </h2>

        <MembershipList />
      </div>
    </main>
  );
}

export default MembershipsPage;
