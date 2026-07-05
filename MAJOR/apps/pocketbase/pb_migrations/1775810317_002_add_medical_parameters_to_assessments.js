/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("assessments");

  const existing = collection.fields.getByName("medical_parameters");
  if (existing) {
    if (existing.type === "json") {
      return; // field already exists with correct type, skip
    }
    collection.fields.removeByName("medical_parameters"); // exists with wrong type, remove first
  }

  collection.fields.add(new JSONField({
    name: "medical_parameters",
    required: false
  }));

  return app.save(collection);
}, (app) => {
  const collection = app.findCollectionByNameOrId("assessments");
  collection.fields.removeByName("medical_parameters");
  return app.save(collection);
})