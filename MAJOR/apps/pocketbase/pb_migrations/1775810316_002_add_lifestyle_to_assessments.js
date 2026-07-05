/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("assessments");

  const existing = collection.fields.getByName("lifestyle");
  if (existing) {
    if (existing.type === "json") {
      return; // field already exists with correct type, skip
    }
    collection.fields.removeByName("lifestyle"); // exists with wrong type, remove first
  }

  collection.fields.add(new JSONField({
    name: "lifestyle",
    required: false
  }));

  return app.save(collection);
}, (app) => {
  const collection = app.findCollectionByNameOrId("assessments");
  collection.fields.removeByName("lifestyle");
  return app.save(collection);
})