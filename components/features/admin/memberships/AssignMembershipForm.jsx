"use client";

import { useEffect, useState } from "react";

import {
  getAllMembers,
  getActiveMembershipPlans,
  assignMembership,
} from "@/components/features/admin/memberships/membershipService";

function AssignMembershipForm({ onMembershipAssigned }) {
  const [members, setMembers] = useState([]);
  const [plans, setPlans] = useState([]);

  const [userId, setUserId] = useState("");
  const [planId, setPlanId] = useState("");
  const [startDate, setStartDate] = useState("");

  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Load members and active plans
  useEffect(() => {
    async function loadFormData() {
      try {
        setIsLoading(true);
        setError("");

        const [membersData, plansData] = await Promise.all([
          getAllMembers(),
          getActiveMembershipPlans(),
        ]);

        setMembers(membersData);
        setPlans(plansData);

      } catch (error) {
        console.error("Failed to assign membership:", error);

        setError(error.message || "Unknown error");
        
      } finally {
        setIsLoading(false);
      }
    }

    loadFormData();
  }, []);

  // Get selected plan
  const selectedPlan = plans.find((plan) => plan.id === planId);

  // Handle form submission
  async function handleSubmit(e) {
    e.preventDefault();

    if (!userId || !planId || !startDate) {
      setError("Please complete all fields.");
      return;
    }

    if (!selectedPlan) {
      setError("Please select a valid membership plan.");
      return;
    }

    try {
      setIsSubmitting(true);
      setError("");

      await assignMembership({
        userId: userId,
        planId: selectedPlan.id,
        planName: selectedPlan.name,
        price: selectedPlan.price,
        durationDays: selectedPlan.durationDays,
        startDate: startDate,
      });

      alert("Membership assigned successfully!");

      setUserId("");
      setPlanId("");
      setStartDate("");

      if (onMembershipAssigned) {
        await onMembershipAssigned();
      }

    } catch (error) {
      console.error("Failed to assign membership:", error);

      setError(error.message || "Unknown error.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isLoading) {
    return <p>Loading members and plans...</p>;
  }

  return (
    <div className="rounded-xl bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-xl font-bold text-gray-800">
        Assign Membership
      </h2>

      {error && <p className="mb-4 text-sm text-red-600">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Select Member */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Select Member
          </label>

          <select
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            required
            className="w-full rounded-lg border border-gray-300 p-3"
          >
            <option value="">Choose a member</option>

            {members.map((member) => (
                <option key={member.id} value={member.id}>
                    {member.name} - {member.email}
                </option>
            ))}
          </select>
        </div>

        {/* Select Plan */}
        <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
                Select Membership Plan
            </label>

            <select
              value={planId}
              onChange={(e) => setPlanId(e.target.value)}
              required
              className="w-full rounded-lg border border-gray-300 p-3"
            >
                <option value="">Choose a plan</option>

                {plans.map((plan) => (
                    <option key={plan.id} value={plan.id}>
                        {plan.name} - Rs. {plan.price.toLocaleString("en-LK")} ({plan.durationDays} days)
                    </option>
                ))}
            </select>
        </div>

        {/* Start Date */}
        <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
                Start Date
            </label>

            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              required
              className="w-full rounded-lg border border-gray-300 p-3"
            />
        </div>

        {/* Selected Plan Details */}
        {selectedPlan && (
            <div className="rounded-lg bg-blue-50 p-4">
                <p className="font-semibold text-gray-800">
                    {selectedPlan.name}
                </p>

                <p className="mt-1 text-sm text-gray-600">
                    Duration: {selectedPlan.durationDays} days
                </p>

                <p className="text-sm text-gray-600">
                    Price: Rs. {selectedPlan.price.toLocaleString("en-LK")}
                </p>
            </div>
        )}

        <button
          type="submit"
          disabled={
            isSubmitting ||
            members.length === 0 ||
            plans.length === 0
          }
          className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {isSubmitting ? "Assigning..." : "Assign Membership"}
        </button>

        {members.length === 0 && (
          <p className="text-sm text-orange-600">
            No members available.
          </p>
        )}

        {plans.length === 0 && (
          <p className="text-sm text-orange-600">
            No active membership plans available.
          </p>
        )}
      </form>
    </div>
  );
}

export default AssignMembershipForm;
