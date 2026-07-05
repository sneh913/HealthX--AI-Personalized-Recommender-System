/// <reference path="../pb_data/types.d.ts" />
// Stores 4-digit OTP codes issued by the custom Express auth endpoint.
// The code itself is stored as a bcrypt hash, not in plain text.
//
// IMPORTANT: All API rules are locked ("") so only the superuser (the API)
// can read/write this collection. End users must never be able to list
// records from this collection — that would leak hashes and email metadata.

migrate((app) => {
    const collection = new Collection({
        // Locked: only superuser (via API) can touch this collection.
        listRule: null,
        viewRule: null,
        createRule: null,
        updateRule: null,
        deleteRule: null,

        id: "pbc_otp_codes_col",
        name: "otp_codes",
        type: "base",
        system: false,
        fields: [
            {
                id: "text_otp_id",
                name: "id",
                type: "text",
                primaryKey: true,
                required: true,
                system: true,
                min: 15,
                max: 15,
                pattern: "^[a-z0-9]+$",
                autogeneratePattern: "[a-z0-9]{15}",
            },
            {
                id: "text_otp_email",
                name: "email",
                type: "text",
                required: true,
                min: 1,
                max: 320, // RFC 5321 max email length
            },
            {
                // bcrypt hash of the 4-digit code. Never store plain codes.
                id: "text_otp_code_hash",
                name: "code_hash",
                type: "text",
                required: true,
                min: 1,
                max: 200,
            },
            {
                // ISO timestamp string — when this OTP becomes invalid.
                id: "date_otp_expires_at",
                name: "expires_at",
                type: "date",
                required: true,
            },
            {
                // Increments on each failed verify attempt for this record.
                id: "num_otp_attempts",
                name: "attempts",
                type: "number",
                required: false,
                min: 0,
                onlyInt: true,
            },
            {
                // Once true, this code is dead and cannot be used again.
                id: "bool_otp_used",
                name: "used",
                type: "bool",
                required: false,
            },
            {
                id: "autodate_otp_created",
                name: "created",
                type: "autodate",
                onCreate: true,
                onUpdate: false,
            },
            {
                id: "autodate_otp_updated",
                name: "updated",
                type: "autodate",
                onCreate: true,
                onUpdate: true,
            },
        ],
        indexes: [
            // Fast lookup by email when verifying / rate-limiting.
            "CREATE INDEX `idx_otp_codes_email` ON `otp_codes` (`email`)",
            // Helps the verify path find the newest unused code.
            "CREATE INDEX `idx_otp_codes_email_created` ON `otp_codes` (`email`, `created`)",
        ],
    });

    return app.save(collection);
}, (app) => {
    try {
        const collection = app.findCollectionByNameOrId("otp_codes");
        return app.delete(collection);
    } catch (e) {
        if (e.message && e.message.includes("no rows in result set")) {
            return;
        }
        throw e;
    }
});
