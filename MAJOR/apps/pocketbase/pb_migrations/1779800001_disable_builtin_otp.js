/// <reference path="../pb_data/types.d.ts" />
// We are replacing PocketBase's built-in OTP flow (8-digit, sent by PB's
// mailer hook) with a custom 4-digit OTP issued and verified by the
// Express API. Disable the built-in flow so it can't be used in parallel.
//
// To revert, the down-migration re-enables PB's OTP with the original
// settings from migration 1775807068_002_enable_otp_for_users.js.

migrate((app) => {
    const collection = app.findCollectionByNameOrId("users");
    collection.otp.enabled = false;
    return app.save(collection);
}, (app) => {
    const collection = app.findCollectionByNameOrId("users");
    collection.otp.enabled = true;
    collection.otp.duration = 300;
    collection.otp.length = 8;
    return app.save(collection);
});
