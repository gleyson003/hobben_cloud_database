import assert from "node:assert/strict";

import {
    createInterest,
    updateInterest,
    deleteInterest
} from "../src/services/interestsService.js";

import {
    createCommunity,
    getCommunityWithInterests
} from "../src/services/communitiesService.js";

// Runs a test and displays its result.
async function runTest(name, testFunction) {
    try {
        await testFunction();
        console.log(`PASS: ${name}`);
    } catch (error) {
        console.error(`FAIL: ${name}`);
        console.error(error.message);
        process.exitCode = 1;
    }
}

// Test 1: Rejects an empty interest name.
await runTest("Rejects empty interest names", async () => {
    await assert.rejects(
        createInterest(""),
        /Interest name is required/
    );
});

// Test 2: Rejects an invalid interest ID.
await runTest("Rejects invalid interest IDs", async () => {
    await assert.rejects(
        updateInterest("", "Technology"),
        /Interest ID is required/
    );
});

// Test 3: Rejects deletion without an ID.
await runTest("Rejects deletion without an ID", async () => {
    await assert.rejects(
        deleteInterest(""),
        /Interest ID is required/
    );
});

// Test 4: Rejects communities without interests.
await runTest("Rejects communities without interests", async () => {
    await assert.rejects(
        createCommunity("Test Community", []),
        /At least one interest is required/
    );
});

// Test 5: Rejects retrieving a community without an ID.
await runTest("Rejects empty community IDs", async () => {
    await assert.rejects(
        getCommunityWithInterests(""),
        /Community ID is required/
    );
});