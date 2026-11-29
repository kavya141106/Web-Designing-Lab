# Experiment 10: Deploy a Static Website on Netlify and a Dynamic Website on Heroku or AWS

## 1. Aim of the Experiment
To gain practical experience with modern cloud hosting paradigms by deploying:
1. A static frontend web application onto **Netlify's Global Edge Content Delivery Network (CDN)**.
2. A dynamic backend application built with **Node.js** and **Express.js** onto a Platform-as-a-Service (PaaS) like **Heroku** or Infrastructure/Container platform on **AWS** (Elastic Beanstalk / App Runner).

## 2. Resources Utilized
- **Static Hosting:** Netlify, Git Version Control, Netlify CLI (`netlify-cli`)
- **Dynamic Hosting:** Heroku Dynos (`heroku/nodejs`), AWS App Runner / Elastic Beanstalk
- **Backend Runtime:** Node.js, Express.js
- **Frontend Framework:** HTML5, CSS3, Basic Bootstrap 5 (CDN), Vanilla JavaScript
- **DevOps Configuration:** `Procfile`, `netlify.toml`, `_redirects`, `Dockerfile`, `app.json`

## 3. Comparative Architecture Overview

| Feature | Static Hosting (Netlify) | Dynamic Hosting (Heroku / AWS) |
| :--- | :--- | :--- |
| **Asset Type** | Pre-rendered HTML, CSS, client-side JS, images | Server executable scripts, REST APIs, databases |
| **Serving Mechanism** | Multi-region Edge CDN (Cached globally) | Dedicated or serverless compute instances / containers |
| **Server Runtime** | None required (Serverless) | Node.js v18/v20 runtime engine |
| **Scalability** | Near-infinite instant scaling | Auto-scaling groups / Dyno replication |
| **Ideal For** | Portfolios, landing pages, SPAs, documentation | Authentication, payment processing, real-time databases |

## 4. Project Directory Structure
```
experiment-10/
├── index.html                  # Lab demonstration & deployment monitor
├── style.css
├── script.js
├── README.md
├── static-site/                # Static application for Netlify
│   ├── index.html
│   ├── _redirects
│   └── netlify.toml
└── dynamic-app/                # Dynamic application for Heroku / AWS
    ├── package.json
    ├── server.js
    ├── Procfile
    ├── app.json
    └── Dockerfile
```

## 5. Step-by-Step Deployment Instructions

### Part A: Deploy Static Site to Netlify
```bash
# Option 1: Netlify CLI
cd experiment-10/static-site
npm install -g netlify-cli
netlify login
netlify deploy --prod --dir=.

# Option 2: Web Interface
# 1. Connect GitHub repo: https://github.com/kavya141106/Web-Designing-Lab
# 2. Set Base directory: experiment-10/static-site
# 3. Publish directory: . (leave blank or dot)
# 4. Click 'Deploy Site'
```

### Part B: Deploy Dynamic App to Heroku
```bash
# 1. Login to Heroku
heroku login

# 2. Create Heroku app
heroku create kavya-dynamic-web-app

# 3. Deploy dynamic application subdirectory via Git subtree
git subtree push --prefix experiment-10/dynamic-app heroku main

# 4. Open app in browser
heroku open
```

### Part C: Deploy Dynamic App to AWS (App Runner or Elastic Beanstalk)
```bash
# Using AWS Elastic Beanstalk CLI
cd experiment-10/dynamic-app
eb init -p node.js-20 kavya-web-service --region us-east-1
eb create kavya-prod-env
eb open
```

---
**Author:** Kavya Agarwal  
**GitHub Profile:** [https://github.com/kavya141106](https://github.com/kavya141106)
