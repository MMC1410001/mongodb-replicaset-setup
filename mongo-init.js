db = db.getSiblingDB("admin");

db.createUser({
  user: "admin",
  pwd: "secretpassword",
  roles: [{ role: "root", db: "admin" }]
});

print("Admin user created successfully!");
