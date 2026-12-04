import { db } from "../config/firebase.js";

// Creates a community linked to existing interests in Firestore.
async function createCommunity(name, interestIds) {

    // Validates the community name.
    if (typeof name !== "string" || !name.trim()) {
        throw new Error("Community name is required.");
    }

    // Validates the list of interest IDs.
    if (
        !Array.isArray(interestIds) ||
        interestIds.length === 0
    ) {
        throw new Error("At least one interest is required.");
    }

    // Checks whether all referenced interests exist.
    for (const interestId of interestIds) {

        const interestDoc = await db
            .collection("interests")
            .doc(interestId)
            .get();

        if (!interestDoc.exists) {
            throw new Error(
                `Interest not found: ${interestId}`
            );
        }
    }

    // Creates a new community with references to interest documents.
    const communityDoc = await db.collection("communities").add({
        name: name.trim(),
        interestIds: interestIds
    });

    // Returns the Firestore-generated document ID.
    return communityDoc.id;
}

// Retrieves a community and its related interests from Firestore.
async function getCommunityWithInterests(communityId) {

    // Validates the community ID.
    if (typeof communityId !== "string" || !communityId.trim()) {
        throw new Error("Community ID is required.");
    }

    // Retrieves the community document.
    const communityDoc = await db
        .collection("communities")
        .doc(communityId)
        .get();

    // Checks whether the community exists.
    if (!communityDoc.exists) {
        throw new Error("Community not found.");
    }

    // Extracts the community data.
    const community = communityDoc.data();

    // Retrieves each interest referenced by the community.
    const relatedInterests = await Promise.all(
        community.interestIds.map(async (interestId) => {

            const interestDoc = await db
                .collection("interests")
                .doc(interestId)
                .get();

            // Returns the interest data when the document exists.
            if (interestDoc.exists) {
                return {
                    id: interestDoc.id,
                    ...interestDoc.data()
                };
            }

            return null;
        })
    );

    // Returns the community with its related interests.
    return {
        id: communityDoc.id,
        ...community,
        interests: relatedInterests.filter(
            interest => interest !== null
        )
    };
}

export { createCommunity, getCommunityWithInterests };