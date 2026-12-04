import { createInterest } from "../src/services/interestsService.js";

// Tests the creation of an interest in Cloud Firestore.
async function testCreateInterest() {

    try {

        const interestId = await createInterest(
            "Artificial Intelligence"
        );

        console.log("Interest created successfully!");
        console.log(`Document ID: ${interestId}`);

    } catch (error) {

        console.error("Failed to create interest:");
        console.error(error.message);

        process.exitCode = 1;
    }
}

testCreateInterest();