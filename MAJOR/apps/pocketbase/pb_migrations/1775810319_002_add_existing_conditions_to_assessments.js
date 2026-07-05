/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("assessments");

  const existing = collection.fields.getByName("existing_conditions");
  if (existing) {
    if (existing.type === "json") {
      return; // field already exists with correct type, skip
    }
    collection.fields.removeByName("existing_conditions"); // exists with wrong type, remove first
  }

  collection.fields.add(new JSONField({
    name: "existing_conditions",
    required: false
  }));

  return app.save(collection);
}, (app) => {
  const collection = app.findCollectionByNameOrId("assessments");
  collection.fields.removeByName("existing_conditions");
  return app.save(collection);
})