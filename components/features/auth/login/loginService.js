import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

import { auth, db } from "@/lib/firebaseConfig";

export async function loginUser(email, password) {
    // 1. firebase authentication login
    const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
    );

    const user = userCredential.user;

    // 2. Get user document from Firestore
    const userRef = doc(db, "users", user.uid);
    const userSnap = await getDoc(userRef);

    // 3. Check whether user document exists
    if (!userSnap.exists()) {
        throw new Error("User profile not found.");
    }

    // 4. get user role
    const userData = userSnap.data();

    return {
        user,
        role: userData.role,
    };

    return userCredential.user;
}