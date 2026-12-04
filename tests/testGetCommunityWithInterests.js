import {
    getCommunityWithInterests
} from "../src/services/communitiesService.js";

// Tests retrieving a community with its related interests.
async function testGetCommunityWithInterests() {

    try {

        // ID of the community created in the previous test.
        const communityId = "LtQA5OX3YLMXWUSgfNBf";

        const community = await getCommunityWithInterests(
            communityId
        );

        console.log("Community retrieved successfully!");
        console.log("Community:", community.name);

        console.log("Related interests:");
        console.table(community.interests);

    } catch (error) {

        console.error("Failed to retrieve community:");
        console.error(error.message);

        process.exitCode = 1;
    }
}

testGetCommunityWithInterests();