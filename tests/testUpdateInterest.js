import { updateInterest } from "../src/services/interestsService.js";

// Tests updating an existing interest in Cloud Firestore.
async function testUpdateInterest() {

    try {

        // ID of the interest created during the CREATE test.
        const interestId = "Re5pPtc7VbJQPM7Zu0aR";

        const updatedId = await updateInterest(
            interestId,
            "Artificial Intelligence and Machine Learning"
        );

        console.log("Interest updated successfully!");
        console.log(`Document ID: ${updatedId}`);

    } catch (error) {

        console.error("Failed to update interest:");
        console.error(error.message);

        process.exitCode = 1;
    }
}

testUpdateInterest();