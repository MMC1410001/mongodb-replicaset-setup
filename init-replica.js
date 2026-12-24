rs.initiate({
  _id: "rs0",
  members: [
    { _id: 0, host: "mongo-replica:27017", priority: 2 },
    { _id: 1, host: "mongo-replica-1:27018", priority: 1 },
    { _id: 2, host: "mongo-replica-2:27019", priority: 1 }
  ]
});

console.log("Replica set initialized successfully!");
