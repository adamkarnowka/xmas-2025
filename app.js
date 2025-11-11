// Seeded Random Number Generator (Mulberry32)
class SeededRandom {
    constructor(seed) {
        this.seed = seed;
    }

    next() {
        let t = this.seed += 0x6D2B79F5;
        t = Math.imul(t ^ t >>> 15, t | 1);
        t ^= t + Math.imul(t ^ t >>> 7, t | 61);
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
    }
}

// Hash function for generating member codes
function simpleHash(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
    }
    return Math.abs(hash).toString(36).toUpperCase().padStart(6, '0');
}

// Validate and perform Secret Santa matching
function performMatching(members, exclusions, seed) {
    if (members.length < 2) {
        throw new Error('Potrzeba co najmniej 2 uczestników');
    }

    const rng = new SeededRandom(seed);
    const givers = [...members];
    let receivers = [...members];
    const assignments = {};
    const maxAttempts = 1000;

    // Try to find a valid matching
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
        // Shuffle receivers using seeded random
        const shuffled = [...receivers];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(rng.next() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }

        // Try to assign
        let valid = true;
        const tempAssignments = {};

        for (let i = 0; i < givers.length; i++) {
            const giver = givers[i];
            const receiver = shuffled[i];

            // Check if giver gets themselves
            if (giver === receiver) {
                valid = false;
                break;
            }

            // Check exclusion rules
            const exclusionKey = `${giver}|${receiver}`;
            if (exclusions.includes(exclusionKey)) {
                valid = false;
                break;
            }

            tempAssignments[giver] = receiver;
        }

        if (valid) {
            Object.assign(assignments, tempAssignments);
            return assignments;
        }
    }

    throw new Error('Nie udało się znaleźć prawidłowego dopasowania. Spróbuj dostosować zasady wykluczeń lub użyć innego ziarna.');
}

// Generate shareable codes for each member
function generateMemberCodes(members, assignments, masterSeed) {
    const codes = {};
    members.forEach(member => {
        const codeData = `${member}:${masterSeed}`;
        codes[member] = simpleHash(codeData);
    });
    return codes;
}

// Encode state into URL parameter
function encodeState(members, exclusions, seed, assignments) {
    const state = {
        m: members,
        e: exclusions,
        s: seed,
        a: assignments
    };
    return btoa(JSON.stringify(state));
}

// Decode state from URL parameter
function decodeState(encoded) {
    try {
        const state = JSON.parse(atob(encoded));
        return {
            members: state.m || [],
            exclusions: state.e || [],
            seed: state.s || 0,
            assignments: state.a || {}
        };
    } catch (e) {
        return null;
    }
}

// Verify member code and get assignment
function verifyCode(code, encoded) {
    const state = decodeState(encoded);
    if (!state) return null;

    const { members, seed, assignments } = state;
    
    for (const member of members) {
        const expectedCode = simpleHash(`${member}:${seed}`);
        if (expectedCode === code.toUpperCase()) {
            return {
                member: member,
                assignment: assignments[member]
            };
        }
    }
    
    return null;
}

