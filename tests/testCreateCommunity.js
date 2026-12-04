import { createCommunity } from "../src/services/communitiesService.js";
import { getAllInterests } from "../src/services/interestsService.js";

// Tests creating a community linked to an existing interest.
async function testCreateCommunity() {

    try {

        // Retrieves the interests already stored in Firestore.
        const interests = await getAllInterests();

        if (interests.length === 0) {
            throw new Error(
                "No interests found. Create an interest first."
            );
        }

        // Uses the first existing interest as a reference.
        const interestId = interests[0].id;

        // Creates a community linked to that interest.
        const communityId = await createCommunity(
            "Technology Community",
            [interestId]
        );

        console.log("Community created successfully!");
        console.log(`Community ID: ${communityId}`);
        console.log(`Related interest ID: ${interestId}`);

    } catch (error) {

        console.error("Failed to create community:");
        console.error(error.message);

        process.exitCode = 1;
    }
}

testCreateCommunity();