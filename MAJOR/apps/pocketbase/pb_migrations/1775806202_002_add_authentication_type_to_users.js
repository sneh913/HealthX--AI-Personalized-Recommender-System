/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("users");

  const existing = collection.fields.getByName("authentication_type");
  if (existing) {
    if (existing.type === "select") {
      return; // field already exists with correct type, skip
    }
    collection.fields.removeByName("authentication_type"); // exists with wrong type, remove first
  }

  collection.fields.add(new SelectField({
    name: "authentication_type",
    values: ["OTP", "Google", "Guest"]
  }));

  return app.save(collection);
}, (app) => {
  const collection = app.findCollectionByNameOrId("users");
  collection.fields.removeByName("authentication_type");
  return app.save(collection);
})