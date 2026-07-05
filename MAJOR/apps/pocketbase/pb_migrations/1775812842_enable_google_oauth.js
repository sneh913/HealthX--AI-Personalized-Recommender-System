/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("users");

  const clientId = $os.getenv("GOOGLE_CLIENT_ID") || "dummy_client_id";
  const clientSecret = $os.getenv("GOOGLE_CLIENT_SECRET") || "dummy_client_secret";

  collection.oauth2.enabled = true;

  const googleProvider = {
    name: "google",
    displayName: "Google",
    clientId: clientId,
    clientSecret: clientSecret,
    authURL: "https://accounts.google.com/o/oauth2/v2/auth",
    tokenURL: "https://oauth2.googleapis.com/token",
    userInfoURL: "https://www.googleapis.com/oauth2/v3/userinfo"
  };

  let providers = [];
  if (collection.oauth2.providers) {
    for (let i = 0; i < collection.oauth2.providers.length; i++) {
      const p = collection.oauth2.providers[i];
      if (p && p.name !== "google") {
        providers.push(p);
      }
    }
  }
  providers.push(googleProvider);
  collection.oauth2.providers = providers;

  return app.save(collection);
}, (app) => {
  const collection = app.findCollectionByNameOrId("users");
  if (collection.oauth2.providers) {
    let providers = [];
    for (let i = 0; i < collection.oauth2.providers.length; i++) {
      const p = collection.oauth2.providers[i];
      if (p && p.name !== "google") {
        providers.push(p);
      }
    }
    collection.oauth2.providers = providers;
  }
  return app.save(collection);
})
