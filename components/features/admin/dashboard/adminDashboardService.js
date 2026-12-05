import {
    collection,
    getDocs,
    orderBy,
    query,
    where,
    limit,
    getCountFromServer,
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