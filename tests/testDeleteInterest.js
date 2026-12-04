import {
    createInterest,
    deleteInterest,
    getAllInterests
} from "../src/services/interestsService.js";

// Tests deleting a temporary interest from Cloud Firestore.
async function testDeleteInterest() {

    try {
        // Creates a temporary interest for testing.
        const interestId = await createInterest("Temporary Test Interest");

        console.log(`Temporary interest created: ${interestId}`);

        // Deletes the temporary interest.
        await deleteInterest(interestId);

        // Confirms that the document no longer exists.
        const interests = await getAllInterests();

        const stillExists = interests.some(
            interest => interest.id === interestId
        );

        if (stillExists) {
            throw new Error("Interest was not deleted.");
        }

        console.log("Interest deleted successfully!");

    } catch (error) {
        console.error("Failed to delete interest:");
        console.error(error.message);
        process.exitCode = 1;
    }
}

testDeleteInterest();