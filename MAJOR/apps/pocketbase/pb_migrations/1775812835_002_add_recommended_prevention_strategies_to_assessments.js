/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const prevention_strategiesCollection = app.findCollectionByNameOrId("prevention_strategies");
  const collection = app.findCollectionByNameOrId("assessments");

  const existing = collection.fields.getByName("recommended_prevention_strategies");
  if (existing) {
    if (existing.type === "relation") {
      return; // field already exists with correct type, skip
    }
    collection.fields.removeByName("recommended_prevention_strategies"); // exists with wrong type, remove first
  }

  collection.fields.add(new RelationField({
    name: "recommended_prevention_strategies",
    collectionId: prevention_strategiesCollection.id,
    maxSelect: 10
  }));

  return app.save(collection);
}, (app) => {
  const collection = app.findCollectionByNameOrId("assessments");
  collection.fields.removeByName("recommended_prevention_strategies");
  return app.save(collection);
})