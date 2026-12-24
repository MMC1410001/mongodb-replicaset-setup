
# TBD

> **Sanitised reference implementation.** This is a public copy of a private client project. Client, product and people names, hosts, keys and all data are replaced with made-up values; no client data, screenshots or source files are included. Git history starts fresh.

- Data saving check throughout all the replica sets 
- Data persistent after Server restart
- Migration via `tar` of the docker volume

# Generation
```markdown
### 1. Generate Keyfile
```bash
openssl rand -base64 756 > mongo-keyfile
chmod 400 mongo-keyfile
sudo chown 999:999 mongo-keyfile
```

### 2. Initialize Replica Set
```bash
docker exec -it mongo-replica mongosh -u admin -p secretpassword --authenticationDatabase admin --eval "load('/docker-entrypoint-initdb.d/init-replica.js')"
```

### 3. Check Replica Set Status
```bash
docker exec -it mongo-replica mongosh -u admin -p secretpassword --authenticationDatabase admin --eval "rs.status()"
```

### 4. Test Read/Write Operations (Primary Node)
```bash
docker exec -it mongo-replica mongosh -u admin -p secretpassword --authenticationDatabase admin --eval "db.test.insertOne({ message: 'Replica Set Working!' })"
```

### 5. Test on Secondary & Verify Data
```bash
docker exec -it mongo-replica-1 mongosh -u admin -p secretpassword --authenticationDatabase admin --eval "rs.secondaryOk(); db.test.find()"
```

### 6. Verify Replica Set Configuration
```bash
docker exec -it mongo-replica mongosh -u admin -p secretpassword --authenticationDatabase admin --eval "rs.conf()"
```

### 7. Check if Members are in Sync
```bash
docker exec -it mongo-replica mongosh -u admin -p secretpassword --authenticationDatabase admin --eval "rs.printSecondaryReplicationInfo()"
```

### 8. Take a Backup From MongoDB
```bash
docker exec mongo-replica sh -c 'mongodump --username <user> --password <password> --authenticationDatabase admin --archive' > db.dump
```

### 9. Restore Data to Another MongoDB 
```bash
docker cp PATH/db.dump mongo-replica:/db.dump
```

### 10. Then exec into the container:
```bash
docker exec -it mongo-replica bash
```

### 11. Now restore it using --archive
```bash 
mongorestore \
  --username admin \
  --password secretpassword \
  --authenticationDatabase admin \
  --drop \
  --archive=/db.dump

```

```sh
docker exec -it mongo-replica mongosh -u admin -p secretpassword
show dbs
show collections

db.Account.find().pretty()
db.Message.find().pretty()
db.Space.find().pretty()
db.SpaceMember.find().pretty()
db.Thread.find().pretty()
db.User.find().pretty()
db.VerificationRequest.find().pretty()
```

