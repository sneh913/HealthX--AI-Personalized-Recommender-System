/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("medicines");

  const existing = collection.fields.getByName("disease_id");
  if (existing) {
    if (existing.type === "text") {
      return; // field already exists with correct type, skip
    }
    collection.fields.removeByName("disease_id"); // exists with wrong type, remove first
  }

  collection.fields.add(new TextField({
    name: "disease_id",
    required: false
  }));

  return app.save(collection);
}, (app) => {
  const collection = app.findCollectionByNameOrId("medicines");
  collection.fields.removeByName("disease_id");
  return app.save(collection);
})