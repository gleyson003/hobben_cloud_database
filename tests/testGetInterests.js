import { getAllInterests } from "../src/services/interestsService.js";

// Tests retrieving all interests from Cloud Firestore.
async function testGetInterests() {

    try {

        const interests = await getAllInterests();

        console.log("Interests retrieved successfully!");

        // Displays the retrieved documents in a table.
        console.table(interests);

    } catch (error) {

        console.error("Failed to retrieve interests:");
        console.error(error.message);

        process.exitCode = 1;
    }
}

testGetInterests();