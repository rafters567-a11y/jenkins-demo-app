pipeline {
    agent any

    triggers { githubPush() }

    environment {
        IMAGE = 'jenkins-demo-app'
        CONTAINER = 'jenkins-demo'
    }

    stages {
        stage('Build') {
            steps {
                sh 'docker build -t $IMAGE:$BUILD_NUMBER .'
            }
        }
        stage('Test') {
            steps {
                sh 'docker run --rm $IMAGE:$BUILD_NUMBER npm test'
            }
        }
        stage('Deploy') {
            steps {
                sh '''
                    docker rm -f $CONTAINER || true
                    docker run -d --name $CONTAINER --restart unless-stopped -p 3000:3000 $IMAGE:$BUILD_NUMBER
                '''
            }
        }
    }

    post {
        success { echo 'Deployment successful' }
        failure { echo 'Pipeline failed, check the console output' }
    }
}
