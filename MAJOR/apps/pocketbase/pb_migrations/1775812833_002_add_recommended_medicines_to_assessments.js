/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const medicinesCollection = app.findCollectionByNameOrId("medicines");
  const collection = app.findCollectionByNameOrId("assessments");

  const existing = collection.fields.getByName("recommended_medicines");
  if (existing) {
    if (existing.type === "relation") {
      return; // field already exists with correct type, skip
    }
    collection.fields.removeByName("recommended_medicines"); // exists with wrong type, remove first
  }

  collection.fields.add(new RelationField({
    name: "recommended_medicines",
    collectionId: medicinesCollection.id,
    maxSelect: 10
  }));

  return app.save(collection);
}, (app) => {
  const collection = app.findCollectionByNameOrId("assessments");
  collection.fields.removeByName("recommended_medicines");
  return app.save(collection);
})