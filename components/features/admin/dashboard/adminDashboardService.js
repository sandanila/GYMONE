import {
    collection,
    getDocs,
    orderBy,
    query,
    where,
    limit,
    getCountFromServer,
    serverTimestamp,
    doc,
    getDoc,
    setDoc,
} from "firebase/firestore";

import { db } from "@/lib/firebaseConfig";

export async function getRecentMembers() {
    const membersRef = collection(db, "users");

    const membersQuery = query(
        membersRef,
        where("role", "==", "member"),
        orderBy("createdAt", "desc"),
        limit(5)
    );

    const snapshot = await getDocs(membersQuery);

    return snapshot.docs.map((document) => ({
        id: document.id,
        ...document.data(),
    }));
}

export async function getTotalMembers() {
    const membersRef = collection(db, "users");

    const membersQuery = query(
        membersRef,
        where("role","==", "member")
    );

    const snapshot = await getCountFromServer(membersQuery);

    return snapshot.data().count;
}

export async function getMembershipPlans() {
    const plansRef = collection(db, "membershipPlans");

    const plansQuery = query(
        plansRef,
        where("isActive", "==", true)
    );

    const snapshot = await getDocs(plansQuery);

    return snapshot.docs.map((document) => ({
        id: document.id,
        ...document.data(),
    }));
}

export async function addMembershipPlan(planData) {
    const planId = planData.name
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-");

    console.log("Generated Plan ID:", planId);

    const plansRef = doc(db, "membershipPlans", planId);

    // Check whether the plan already exists
    const existingPlan = await getDoc(plansRef);

    console.log("Document exists:", existingPlan.exists());

    if (existingPlan.exists()) {
        throw new Error("A membership plan with this name already exists.");
    }

    await setDoc(plansRef, {
        ...planData,
        createdAt: serverTimestamp(),
    });

    console.log("Plan saved successfully");
}