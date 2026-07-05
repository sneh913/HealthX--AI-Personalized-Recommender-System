/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("assessments");

  const existing = collection.fields.getByName("allergies");
  if (existing) {
    if (existing.type === "json") {
      return; // field already exists with correct type, skip
    }
    collection.fields.removeByName("allergies"); // exists with wrong type, remove first
  }

  collection.fields.add(new JSONField({
    name: "allergies",
    required: false
  }));

  return app.save(collection);
}, (app) => {
  const collection = app.findCollectionByNameOrId("assessments");
  collection.fields.removeByName("allergies");
  return app.save(collection);
})