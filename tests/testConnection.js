import { db } from "../src/config/firebase.js";

// Tests the connection by querying the Firestore database.
async function testConnection() {
    try {
        const snapshot = await db.collection("interests").get();

        console.log("Successfully connected to Firestore!");
        console.log(`Documents found: ${snapshot.size}`);

    } catch (error) {
        console.error("Firestore connection failed:");
        console.error(error.message);
        process.exitCode = 1;
    }
}

testConnection();