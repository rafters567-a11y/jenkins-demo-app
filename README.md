# jenkins-demo-app
# Jenkins CI/CD Pipeline

A Jenkins pipeline that builds, tests and deploys a Node.js app with Docker. It triggers automatically on every push to GitHub.

## Pipeline stages
1. **Build**: builds the Docker image
2. **Test**: runs the tests inside the container
3. **Deploy**: runs the new container on port 3000

## Screenshots

### Pipeline stage view
![Stage View](1-stage-view.png)

### Console output
![Console Output](2-console-output.png)

### GitHub webhook
![Webhook](3-webhook.png)

### App running (v2)
![App v2](4-app-v2.png)

### Build history
![Build History](5-build-history.png)
