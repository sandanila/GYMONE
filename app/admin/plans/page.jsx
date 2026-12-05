"use client";

import { useEffect, useState } from "react";

import {
  getMembershipPlans,
  addMembershipPlan
} from "@/components/features/admin/dashboard/adminDashboardService";

import AddPlanForm from "@/components/features/admin/plans/AddPlanForm";

function MembershipPlansPage() {
    const [plans, setPlans] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
      console.log("Membership Plans page loaded");

      async function loadPlans() {
        console.log("Starting to fetch plans...");

        try {
          const data = await getMembershipPlans();

          console.log("Membership plans:", data);
          console.log("Plans count:", data.length);

          setPlans(data);
        } catch (error) {
          console.error("Failed to load membership plans:", error);
          setError("Unable to load membership plans.");
        } finally {
          setIsLoading(false);
        }
      }

      loadPlans();
    }, []);

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-gray-800">
        Membership Plans
      </h1>

      <p className="mt-2 text-gray-600">
        Manage available gym membership plans.
      </p>

      <div className="mt-8">
        <AddPlanForm/>
      </div>

      {isLoading ? (
        <p className="mt-8">Loading plans...</p>
      ) : error ? (
        <p className="mt-8 text-red-500">{error}</p>
      ) : plans.length === 0 ? (
        <p className="mt-8">No membership plans found.</p>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className="rounded-xl bg-white p-6 shadow-sm"
            >
              <h2 className="text-xl font-bold text-gray-800">
                {plan.name}
              </h2>
              
              <p className="mt-3 text-gray-600">
                Duration: {plan.durationDays} days
              </p>

              <p className="mt-4 text-2xl font-bold text-gray-900">
                Rs. {plan.price.toLocaleString("en-LK")}
              </p>

              <span className="mt-4 inline-block rounded-full bg-green-100 px-3 py-1 text-sm text-green-700">
                Active
              </span>

            </div>
          ))}

        </div>
      )}

    </main>
  )
}

export default MembershipPlansPage;
