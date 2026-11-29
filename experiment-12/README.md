# Experiment 12: Deploy a Full-Stack MERN (MongoDB, Express, React, Node.js) Application on a Cloud Platform (AWS / Heroku)

## 1. Aim of the Experiment
To develop a complete full-stack **MERN** (MongoDB, Express, React, Node.js) application and deploy it to a production cloud environment such as **Heroku** or **Amazon Web Services (AWS)** using managed databases (MongoDB Atlas) and cloud container workflows.

## 2. Resources Utilized
- **Database:** MongoDB Atlas (Managed Cloud Database)
- **Backend Framework:** Express.js & Node.js
- **Frontend Framework:** React.js 18, Babel Standalone, Basic Bootstrap 5 (CDN)
- **Cloud Infrastructure:** Heroku Dynos (`Procfile`), AWS App Runner / ECS (`Dockerfile`)
- **DevOps Tools:** Git, GitHub, Docker, Heroku CLI, AWS CLI

## 3. Full-Stack MERN Architecture
```
+--------------------------------------------------------------------+
|                       CLIENT LAYER (React.js)                      |
|   - Basic Bootstrap 5 Responsive UI                                |
|   - React Hooks (useState, useEffect)                              |
|   - Asynchronous Fetch API for REST communication                  |
+---------------------------------+----------------------------------+
                                  | HTTP / JSON (Port 5000)
                                  v
+--------------------------------------------------------------------+
|                   SERVER LAYER (Node.js & Express)                 |
|   - RESTful API Routing (/api/tasks)                               |
|   - CORS & Request Parsing Middleware                              |
|   - Production Static Asset Serving                                |
+---------------------------------+----------------------------------+
                                  | Mongoose ODM Protocol
                                  v
+--------------------------------------------------------------------+
|                   DATABASE LAYER (MongoDB Atlas)                   |
|   - Managed Multi-Cloud Database Cluster                           |
|   - Task Schema & Automated Indexing                               |
+--------------------------------------------------------------------+
```

## 4. Project Directory Structure
```
experiment-12/
├── package.json                # Unified full-stack manifest
├── Procfile                    # Heroku web dyno process declaration
├── Dockerfile                  # AWS App Runner / Container recipe
├── index.html                  # React SPA client with Bootstrap UI
├── style.css                   # Custom client styling
├── README.md                   # Complete lab manual
└── server/
    ├── server.js               # Express API and static server
    └── models/
        └── Task.js             # Mongoose ODM Task schema
```

## 5. Cloud Deployment Walkthrough

### Part A: Database Setup on MongoDB Atlas
1. Navigate to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas) and create a free M0 cluster.
2. Under **Database Access**, create an application database user with read/write credentials.
3. Under **Network Access**, whitelist IP `0.0.0.0/0` (Allow access from anywhere).
4. Copy the connection URI:
   `mongodb+srv://<username>:<password>@cluster0.mongodb.net/mern_lab?retryWrites=true&w=majority`

### Part B: Deployment to Heroku
```bash
# 1. Login to Heroku CLI
heroku login

# 2. Create a new Heroku application
heroku create kavya-mern-cloud-app

# 3. Configure MongoDB Atlas Connection String
heroku config:set MONGO_URI="mongodb+srv://<username>:<password>@cluster0.mongodb.net/mern_lab?retryWrites=true&w=majority"
heroku config:set NODE_ENV=production

# 4. Deploy using Git Subtree
git subtree push --prefix experiment-12 heroku main

# 5. Open deployed application
heroku open
```

### Part C: Container Deployment to AWS (App Runner or ECS)
```bash
# 1. Build and test Docker image locally
docker build -t kavya-mern-app experiment-12/
docker run -p 5000:5000 -e MONGO_URI="..." kavya-mern-app

# 2. Push to AWS Elastic Container Registry (ECR)
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin <AWS_ACCOUNT_ID>.dkr.ecr.us-east-1.amazonaws.com
docker tag kavya-mern-app:latest <AWS_ACCOUNT_ID>.dkr.ecr.us-east-1.amazonaws.com/kavya-mern-app:latest
docker push <AWS_ACCOUNT_ID>.dkr.ecr.us-east-1.amazonaws.com/kavya-mern-app:latest

# 3. Deploy container service on AWS App Runner with automated SSL
```

---
**Author:** Kavya Agarwal  
**GitHub Profile:** [https://github.com/kavya141106](https://github.com/kavya141106)
