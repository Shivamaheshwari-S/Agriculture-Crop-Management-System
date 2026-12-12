
pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                echo 'Checking out Agriculture Crop Management System'
                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                bat 'docker build -f backend/Dockerfile -t shivamaheshwari/agriculture-crop-management-system:latest .'
            }
        }

        stage('Verify Docker Image') {
            steps {
                bat 'docker images shivamaheshwari/agriculture-crop-management-system'
            }
        }
    }
}
