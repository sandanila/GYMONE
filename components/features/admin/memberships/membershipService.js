import {
  collection,
  getDocs,
  getDoc,
  query,
  where,
  addDoc,
  serverTimestamp,
  Timestamp,
  doc,
  writeBatch,
} from "firebase/firestore";

import { db } from "@/lib/firebaseConfig";

// Get active membership plans
export async function getActiveMembershipPlans() {
  const plansRef = collection(db, "membershipPlans");

  const activePlansQuery = query(plansRef, where("isActive", "==", true));

  const snapshot = await getDocs(activePlansQuery);

  return snapshot.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  }));
}

// Get all members
export async function getAllMembers() {
  const membersRef = collection(db, "users");

  const membersQuery = query(membersRef, where("role", "==", "member"));

  const snapshot = await getDocs(membersQuery);

  return snapshot.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  }));
}

// Check whether a member already has an active membership
export async function hasActiveMembership(userId) {
  const membershipsRef = collection(db, "memberships");

  const activeMembershipQuery = query(
    membershipsRef,
    where("userId", "==", userId),
    where("status", "==", "active"),
  );

  const snapshot = await getDocs(activeMembershipQuery);

  return !snapshot.empty;
}

// Assign membership to a member
export async function assignMembership(membershipData) {
  // Check existing active membership
  const alreadyHasMembership = await hasActiveMembership(membershipData.userId);
  // Stop if an active membership already exists
  if (alreadyHasMembership) {
    throw new Error("This member already has an active membership.");
  }

  const membershipsRef = collection(db, "memberships");

  const startDate = new Date(membershipData.startDate);

  const endDate = new Date(startDate);

  endDate.setDate(endDate.getDate() + Number(membershipData.durationDays));

  await addDoc(membershipsRef, {
    userId: membershipData.userId,
    planId: membershipData.planId,
    planName: membershipData.planName,
    price: Number(membershipData.price),

    startDate: Timestamp.fromDate(startDate),
    endDate: Timestamp.fromDate(endDate),

    status: "active",
    createdAt: serverTimestamp(),
  });
}

// Renew an expired membership
export async function renewMembership(membershipId, newPlan) {
  // Get the existing membership
  const membershipRef = doc(db, "memberships", membershipId);

  // Get existing membership data
  const membershipSnapshot = await getDoc(membershipRef);

  // Check whether membership exists
  if (!membershipSnapshot.exists()) {
    throw new Error("Membership not found.");
  }

  // Get membership details
  const oldMembership = membershipSnapshot.data();

  // Validate selected plan
  if (
    !newPlan?.id ||
    !newPlan?.name ||
    !Number.isFinite(Number(newPlan.durationDays)) ||
    Number(newPlan.durationDays) <= 0 ||
    !Number.isFinite(Number(newPlan.price)) ||
    newPlan.isActive !== true
  ) {
    throw new Error("Please select a valid active membership plan.");
  }

  // Check whether membership is expired
  if (!oldMembership.endDate?.toDate) {
    throw new Error("Invalid membership end date.");
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const oldEndDate = oldMembership.endDate.toDate();
  oldEndDate.setHours(0, 0, 0, 0);

  if (oldEndDate >= today) {
    throw new Error("Only expired memberships can be renewed.");
  }

  // Check whether another active membership exists
  const activeMembershipQuery = query(
    collection(db, "memberships"),
    where("userId", "==", oldMembership.userId),
    where("status", "==", "active"),
  );

  const activeSnapshot = await getDocs(activeMembershipQuery);

  const hasAnotherActiveMembership = activeSnapshot.docs.some(
    (document) => document.id !== membershipId,
  );

  if (hasAnotherActiveMembership) {
    throw new Error("This member already has another active membership.");
  }

  // Calculate new membership start date
  const startDate = new Date();

  startDate.setHours(0, 0, 0, 0);

  // Calculate new membership end date
  const endDate = new Date(startDate);

  endDate.setDate(endDate.getDate() + Number(newPlan.durationDays));

  // Create a new membership document reference
  const newMembershipRef = doc(collection(db, "memberships"));

  // Create a batch
  const batch = writeBatch(db);

  // Update old membership status
  batch.update(membershipRef, {
    status: "expired",
  });

  // Create new membership
  batch.set(newMembershipRef, {
    userId: oldMembership.userId,
    planId: newPlan.id,
    planName: newPlan.name,
    price: Number(newPlan.price),

    startDate: Timestamp.fromDate(startDate),
    endDate: Timestamp.fromDate(endDate),

    status: "active",

    renewedFrom: membershipId,

    createdAt: serverTimestamp(),
  });

  // Save all changes together
  await batch.commit();

  return {
    id: newMembershipRef.id,
    renewedFrom: membershipId,
  };
}

// Get all memberships with member details
export async function getAllMemberships() {
  const membershipsRef = collection(db, "memberships");

  const snapshot = await getDocs(membershipsRef);

  // Get all registered members
  const members = await getAllMembers();

  // Create membership list with member names
  return snapshot.docs.map((document) => {
    const membership = {
      id: document.id,
      ...document.data(),
    };

    const member = members.find((item) => item.id === membership.userId);

    return {
      ...membership,
      memberName: member?.name || "Unknown Member",
      memberEmail: member?.email || "",
    };
  });
}

export async function getMemberMembershipHistory(userId) {
  const membershipsRef = collection(db, "memberships");

  const historyQuery = query(
    membershipsRef,
    where("userId", "==", userId)
  );

  const snapshot = await getDocs(historyQuery);

  const history = snapshot.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  }));

  // Sort by newest membership first
  history.sort((a, b) => {
    const dateA = a.startDate?.toDate?.()?.getTime() || 0;
    const dateB = b.startDate?.toDate?.()?.getTime() || 0;

    return dateB - dateA;
  });

  return history;
}
