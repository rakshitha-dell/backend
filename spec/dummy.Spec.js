const courseManager = require('../index');

describe('Course Manager Test Suite', function() {

    // Test 1 - REGISTER: Valid participant (4 marks)
    it('Test 1 - should register a participant successfully', function() {
        const result = courseManager("REGISTER", [], {
            fullName: "Alice Johnson",
            email: "alice@academy.com",
            program: "AI Engineering"
        });

        expect(result).toEqual({
            success: true,
            message: "Participant registered successfully",
            data: [{
                id: 1,
                fullName: "Alice Johnson",
                email: "alice@academy.com",
                program: "AI Engineering",
                active: true
            }]
        });
    });

    // Test 2 - REGISTER: Missing required field (4 marks)
    it('Test 2 - should fail when fullName is missing', function() {
        const result = courseManager("REGISTER", [], {
            email: "test@academy.com",
            program: "Web Dev"
        });

        expect(result).toEqual({
            success: false,
            message: "Missing required fields",
            data: []
        });
    });

    // Test 3 - REGISTER: Missing email (4 marks)
    it('Test 3 - should fail when email is missing', function() {
        const result = courseManager("REGISTER", [], {
            fullName: "Sample User",
            program: "Cybersecurity"
        });

        expect(result).toEqual({
            success: false,
            message: "Missing required fields",
            data: []
        });
    });

    // Test 4 - FETCH: Get all participants (4 marks)
    it('Test 4 - should fetch all participants when no ID provided', function() {
        const participants = [
            { id: 1, fullName: "Alice", email: "alice@academy.com", program: "DS", active: true },
            { id: 2, fullName: "Bob", email: "bob@academy.com", program: "ML", active: true }
        ];

        const result = courseManager("FETCH", participants, {});

        expect(result).toEqual({
            success: true,
            message: "Participants retrieved successfully",
            data: participants
        });
    });

    // Test 5 - FETCH: Fetch by ID (4 marks)
    it('Test 5 - should return the participant with given ID', function() {
        const participants = [
            { id: 1, fullName: "Alice", email: "alice@academy.com", program: "DS", active: true },
            { id: 2, fullName: "Bob", email: "bob@academy.com", program: "ML", active: true }
        ];

        const result = courseManager("FETCH", participants, { id: 2 });

        expect(result).toEqual({
            success: true,
            message: "Participant found",
            data: [{
                id: 2,
                fullName: "Bob",
                email: "bob@academy.com",
                program: "ML",
                active: true
            }]
        });
    });

    // Test 6 - FETCH: ID not found (3 marks)
    it('Test 6 - should fail when participant ID does not exist', function() {
        const participants = [
            { id: 1, fullName: "Alice", email: "alice@academy.com", program: "DS", active: true }
        ];

        const result = courseManager("FETCH", participants, { id: 500 });

        expect(result).toEqual({
            success: false,
            message: "Participant not found",
            data: []
        });
    });

    // Test 7 - REMOVE: Remove participant (3 marks)
    it('Test 7 - should remove participant successfully', function() {
        const participants = [
            { id: 1, fullName: "Alice", email: "alice@academy.com", program: "DS", active: true },
            { id: 2, fullName: "Bob", email: "bob@academy.com", program: "ML", active: true }
        ];

        const result = courseManager("REMOVE", participants, { id: 1 });

        expect(result).toEqual({
            success: true,
            message: "Participant removed successfully",
            data: [
                { id: 2, fullName: "Bob", email: "bob@academy.com", program: "ML", active: true }
            ]
        });
    });

    // Test 8 - REMOVE: ID does not exist (3 marks)
    it('Test 8 - should return error when trying to remove non-existing participant', function() {
        const participants = [
            { id: 1, fullName: "Alice", email: "alice@academy.com", program: "DS", active: true }
        ];

        const result = courseManager("REMOVE", participants, { id: 999 });

        expect(result).toEqual({
            success: false,
            message: "Participant not found",
            data: participants
        });
    });

    // Test 9 - Invalid action (3 marks)
    it('Test 9 - should handle invalid action', function() {
        const participants = [];

        const result = courseManager("UNKNOWN", participants, {});

        expect(result).toEqual({
            success: false,
            message: "Invalid action",
            data: participants
        });
    });

    // Test 10 - REGISTER: Missing multiple fields (3 marks)
    it('Test 10 - should fail when multiple required fields are missing', function() {
        const result = courseManager("REGISTER", [], {
            fullName: "Test User"
            // missing email, program
        });

        expect(result).toEqual({
            success: false,
            message: "Missing required fields",
            data: []
        });
    });

});
