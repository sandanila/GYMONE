"use client";

import { useEffect, useState } from "react";

import {
  getMembershipPlans,
  toggleMembershipPlanStatus,
  deleteMembershipPlan,
} from "@/components/features/admin/plans/planService";

import AddPlanForm from "@/components/features/admin/plans/AddPlanForm";
import EditPlanForm from "@/components/features/admin/plans/EditPlanForm";

function MembershipPlansPage() {
  const [plans, setPlans] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedPlan, setSelectedPlan] = useState(null);

  // Load membership plans
  async function loadPlans() {
    try {
      setIsLoading(true);

      const data = await getMembershipPlans();

      setPlans(data);
      setError("");
    } catch (error) {
      console.error("Failed to load membership plans:", error);
      setError("Unable to load membership plans.");
    } finally {
      setIsLoading(false);
    }
  }

  async function handleToggleStatus(plan) {
    try {
      await toggleMembershipPlanStatus(
        plan.id,
        plan.isActive
      );

      await loadPlans();

    } catch (error) {
      console.log("Failed to update plan status:", error);
      setError("Unable to update plan status.")
    }
  }

  async function handleDeletePlan(plan) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${plan.name}"?`
    );

    if (!confirmed) {
      return;
    }

    try {
      await deleteMembershipPlan(plan.id);
      await loadPlans();

      alert("Membership plan deleted successfully.");

    } catch (error) {
      console.log("Failed to delete plan:", error);
      setError("Unable to delete membership plan.");
    }
  }

  //Load plans when page opens
  useEffect(() => {
    loadPlans();
  }, []);

  return (
    <main className="min-h-screen p-8 bg-gray-100">
      <h1 className="text-3xl font-bold text-gray-800">Membership Plans</h1>

      <p className="mt-2 text-gray-600">
        Manage available gym membership plans.
      </p>

      {/* Add Plan Form */}
      <div className="mt-8">
        <AddPlanForm onPlanAdded={loadPlans} />
      </div>

      {/* Edit Plan Form */}
      {selectedPlan && (
        <div className="mt-8">
          <EditPlanForm
            key={selectedPlan.id}
            plan={selectedPlan}
            onPlanUpdated={loadPlans}
            onCancel={() => setSelectedPlan(null)}
          />
        </div>
      )}

      {/* Membership Plans List */}
      {isLoading ? (
        <p className="mt-8">Loading plans...</p>
      ) : error ? (
        <p className="mt-8 text-red-500">{error}</p>
      ) : plans.length === 0 ? (
        <p className="mt-8">No membership plans found.</p>
      ) : (
        <div className="grid grid-cols-1 gap-6 mt-8 sm:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan) => (
            <div key={plan.id} className="p-6 bg-white shadow-sm rounded-xl">
              <h2 className="text-xl font-bold text-gray-800">{plan.name}</h2>

              <p className="mt-3 text-gray-600">
                Duration: {plan.durationDays} days
              </p>

              <p className="mt-4 text-2xl font-bold text-gray-900">
                Rs. {plan.price.toLocaleString("en-LK")}
              </p>

              <span
                className={`mt-4 inline-block rounded-full px-3 py-1 text-sm ${
                  plan.isActive
                    ? "bg-gray-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {plan.isActive ? "Active" : "Inactive"}
              </span>

              {/* Edit Button */}
              <button
                type="button"
                onClick={() => setSelectedPlan(plan)}
                className="w-full px-4 py-2 mt-5 font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700"
              >
                Edit Plan
              </button>

              <button
                type="button"
                onClick={() => handleToggleStatus(plan)}
                className={`mt-3 w-full rounded-lg px-4 py-2 font-semibold ${
                  plan.isActive
                    ? "bg-red-100 text-red-700 hover:bg-red-200"
                    : "bg-green-100 text-green-700 hover:bg-green-200"
                }`}
              >
                {plan.isActive ? "Deactivate Plan" : "Activate Plan"}
              </button>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

export default MembershipPlansPage;
