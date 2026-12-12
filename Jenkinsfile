
pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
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

        stage('Push to Docker Hub') {
            steps {
                withCredentials([usernamePassword(
                    credentialsId: 'dockerhub-credentials',
                    usernameVariable: 'DOCKER_USER',
                    passwordVariable: 'DOCKER_TOKEN'
                )]) {
                    bat '''
                        @echo off
                        echo %DOCKER_TOKEN%| docker login -u %DOCKER_USER% --password-stdin
                        docker push shivamaheshwari/agriculture-crop-management-system:latest
                    '''
                }
            }
        }
    }
}
