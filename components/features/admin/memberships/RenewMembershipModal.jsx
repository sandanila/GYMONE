"use client";

import { useEffect, useState } from "react";

import {
  getActiveMembershipPlans,
  renewMembership,
} from "@/components/features/admin/memberships/membershipService";

function RenewMembershipModal({ membership, onClose, onRenewed }) {
  const [plans, setPlans] = useState([]);
  const [selectedPlanId, setSelectedPlanId] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    async function loadPlans() {
      try {
        setIsLoading(true);
        setError("");

        const data = await getActiveMembershipPlans();

        setPlans(data);
      } catch (error) {
        console.log("Failed to load plans:", error);
        setError(error.message || "Unable to load membership plans.");
      } finally {
        setIsLoading(false);
      }
    }

    loadPlans();
  }, []);

  const selectedPlan = plans.find((plan) => plan.id === selectedPlanId);

  async function handleRenew() {
    if (!selectedPlan) {
        setError("Please select a membership plan.");
        return;
    }

    try {
        setIsSubmitting(true);
        setError("");

        await renewMembership(membership.id, selectedPlan);

        // Refresh membership list
        await onRenewed();

        // Close model
        onClose();

    } catch (error) {
        console.error("Membership renewal failed:", error);
        setError(error.message || "Unable to renew membership.");

    } finally {
        setIsSubmitting(false);
    }
  }

  if (!membership) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-lg rounded-lg bg-white p-6 shadow-xl">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-800">
            Renew Membership
          </h2>

          <button
            onClick={onClose}
            className="text-2xl text-gray-500 hover:text-gray-800"
          >
            &times;
          </button>
        </div>

        <div className="rounded-lg bg-gray-50 p-4">
          <p className="text-sm text-gray-500">Member</p>
          <p className="font-medium text-gray-800">{membership.memberName}</p>

          <p className="mt-3 text-sm text-gray-500">Current Plan</p>
          <p className="font-medium text-gray-800">{membership.planName}</p>

          <p className="mt-3 text-sm text-gray-500">Previous End Date</p>
          <p className="font-medium text-gray-800">
            {membership.endDate?.toDate().toLocaleDateString("en-GB")}
          </p>

          {/* Select New Membership Plan */}
          <div className="mt-5">
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Select New Membership Plan
            </label>

            {isLoading ? (
              <p className="text-sm text-gray-500">Loading plans...</p>
            ) : error ? (
              <p className="text-sm text-red-600">{error}</p>
            ) : plans.length === 0 ? (
              <p className="text-sm text-gray-500">
                No active membership plans available.
              </p>
            ) : (
              <select
                value={selectedPlanId}
                onChange={(e) => setSelectedPlanId(e.target.value)}
                className="w-full rounded-lg border border-gray-300 p-3 text-sm outline-none focus:border-blue-500"
              >
                <option value="">Choose a plan</option>

                {plans.map((plan) => (
                  <option key={plan.id} value={plan.id}>
                    {plan.name} - Rs.{" "}
                    {Number(plan.price).toLocaleString("en-LK")} (
                    {plan.durationDays} days)
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Selected Plan Details */}
          {selectedPlan && (
            <div className="mt-4 rounded-lg border border-blue-200 bg-blue-50 p-4">
              <h3 className="mb-3 font-semibold text-gray-800">
                New Membership Details
              </h3>

              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Plan</span>
                <span className="font-medium text-gray-800">
                  {selectedPlan.name}
                </span>
              </div>

              <div className="mt-2 flex justify-between text-sm">
                <span className="text-gray-600">Duration</span>
                <span className="font-medium text-gray-800">
                  {selectedPlan.durationDays} Days
                </span>
              </div>

              <div className="mt-2 flex justify-between text-sm">
                <span className="text-gray-600">Price</span>
                <span className="font-semibold text-blue-700">
                  Rs. {Number(selectedPlan.price).toLocaleString("en-LK")}
                </span>
              </div>
            </div>
          )}

          {/* Modal Action Buttons */}
          <div className="mt-6 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-gray-300 px-5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
            >
              Cancel
            </button>

            <button
              type="button"
              disabled={!selectedPlan || isLoading || isSubmitting}
              onClick={handleRenew}
              className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300"
            >
              {isSubmitting ? "Renewing..." : "Renew Membership"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RenewMembershipModal;
