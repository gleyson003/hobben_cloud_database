import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

import { readFileSync } from "node:fs";

// Loads the Firebase service account credentials.
// The JSON file is excluded from Git for security reasons.
const serviceAccount = JSON.parse(
    readFileSync(
        new URL("../../serviceAccountKey.json", import.meta.url),
        "utf8"
    )
);

// Initializes the Firebase Admin SDK.
initializeApp({
    credential: cert(serviceAccount)
});

// Creates the Firestore database connection.
const db = getFirestore();

// Exports the database connection for use in other modules.
export { db };