
import { jest, describe, test, expect, beforeEach } from "@jest/globals";

// 1. Créer les fonctions simulées des models
const mockUserFindById = jest.fn();
const mockInterventionFindOne = jest.fn();
const mockInterventionFindById = jest.fn();
const mockInterventionAggregate = jest.fn();
const mockInterventionFindOneAndUpdate = jest.fn();

// 2. Simuler les models avant d'importer le controller
await jest.unstable_mockModule("../src/models/user.js", () => ({
    default: {
        findById: mockUserFindById
    }
}));

await jest.unstable_mockModule("../src/models/intervention.js", () => ({
    default: {
        findOne: mockInterventionFindOne,
        findById: mockInterventionFindById,
        aggregate: mockInterventionAggregate,
        findOneAndUpdate: mockInterventionFindOneAndUpdate
    }
}));

await jest.unstable_mockModule("../src/models/site.js", () => ({
    default: {}
}));

// 3. Importer le controller après les mocks
const {
    claimIntervention,
    updateInterventionStatus
} = await import("../src/controllers/intervention.controller.js");

// 4. Créer une réponse Express simulée
function createResponse() {
    const res = {
        status: jest.fn(),
        json: jest.fn()
    };

    res.status.mockReturnValue(res);

    return res;
}

beforeEach(() => {
    jest.clearAllMocks();
});

describe("claimIntervention", () => {

    // TEST 1 : réclamation valide
    test("should assign an intervention to an available technician", async () => {

        const req = {
            params: { id: "intervention-1" },
            query: { radius: "5" },
            user: { id: "technician-1" }
        };

        const res = createResponse();
        const next = jest.fn();

        mockUserFindById.mockResolvedValue({
            _id: "technician-1",
            availability: true,
            location: {
                type: "Point",
                coordinates: [-7.6, 33.5]
            }
        });

        mockInterventionFindOne.mockResolvedValue(null);

        mockInterventionFindById.mockResolvedValue({
            _id: "intervention-1",
            status: "a_prendre_en_charge",
            technician: null
        });

        mockInterventionAggregate.mockResolvedValue([{}]);

        mockInterventionFindOneAndUpdate.mockResolvedValue({
            _id: "intervention-1",
            status: "affectee",
            technician: "technician-1",
            history: [{ status: "affectee" }]
        });

        await claimIntervention(req, res, next);

        expect(res.status).toHaveBeenCalledWith(200);

        expect(res.json).toHaveBeenCalledWith(
            expect.objectContaining({
                message: "Intervention assigned successfully"
            })
        );

        expect(mockInterventionFindOneAndUpdate).toHaveBeenCalledWith(
            expect.objectContaining({
                _id: "intervention-1",
                status: "a_prendre_en_charge",
                technician: null
            }),
            expect.objectContaining({
                $set: {
                    technician: "technician-1",
                    status: "affectee"
                },
                $push: expect.objectContaining({
                    history: expect.objectContaining({
                        status: "affectee",
                        actor: "technician-1"
                    })
                })
            }),
            expect.objectContaining({
                new: true,
                runValidators: true
            })
        );
    });


    // TEST 2 : technicien indisponible ou déjà occupé
    test.each([
        [
            "unavailable",
            false,
            null,
            "You must be available"
        ],
        [
            "busy",
            true,
            { _id: "active-intervention" },
            "You already have an active intervention"
        ]
    ])(
        "should reject claim when technician is %s",
        async (condition, availability, activeIntervention, expectedMessage) => {

            const req = {
                params: { id: "intervention-1" },
                query: { radius: "5" },
                user: { id: "technician-1" }
            };

            const res = createResponse();
            const next = jest.fn();

            mockUserFindById.mockResolvedValue({
                _id: "technician-1",
                availability,
                location: {
                    type: "Point",
                    coordinates: [-7.6, 33.5]
                }
            });

            mockInterventionFindOne.mockResolvedValue(activeIntervention);

            await claimIntervention(req, res, next);

            expect(res.status).toHaveBeenCalledWith(409);

            expect(res.json).toHaveBeenCalledWith({
                message: expectedMessage
            });

            expect(mockInterventionFindOneAndUpdate).not.toHaveBeenCalled();
        }
    );
});


describe("updateInterventionStatus", () => {

    // TEST 3 : impossible de clôturer une intervention affectée
    test("should not close an intervention that is still affectee", async () => {

        const req = {
            params: { id: "intervention-1" },
            body: { status: "terminee" },
            user: { id: "technician-1" }
        };

        const res = createResponse();
        const next = jest.fn();

        const intervention = {
            technician: "technician-1",
            status: "affectee",
            history: [],
            save: jest.fn()
        };

        mockInterventionFindById.mockResolvedValue(intervention);

        await updateInterventionStatus(req, res, next);

        expect(res.status).toHaveBeenCalledWith(409);

        expect(res.json).toHaveBeenCalledWith({
            message: "Invalid status transition"
        });

        expect(intervention.save).not.toHaveBeenCalled();
    });
});
