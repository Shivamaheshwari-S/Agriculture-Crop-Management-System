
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
                        if errorlevel 1 exit /b 1

                        docker push shivamaheshwari/agriculture-crop-management-system:latest
                        if errorlevel 1 exit /b 1
                    '''
                }
            }
        }

        stage('Deploy to Kubernetes') {
            steps {
                withCredentials([file(
                    credentialsId: 'kubeconfig-credentials',
                    variable: 'KUBECONFIG'
                )]) {
                    bat '''
                        @echo off

                        set KUBECTL="C:\\Program Files\\Docker\\Docker\\resources\\bin\\kubectl.exe"

                        echo Checking Kubernetes connection...
                        %KUBECTL% get nodes
                        if errorlevel 1 exit /b 1

                        echo Restarting backend deployment...
                        %KUBECTL% rollout restart deployment/agriculture-backend
                        if errorlevel 1 exit /b 1

                        echo Waiting for deployment rollout...
                        %KUBECTL% rollout status deployment/agriculture-backend --timeout=300s
                        if errorlevel 1 exit /b 1

                        echo Checking deployment availability...
                        %KUBECTL% get deployment agriculture-backend

                        echo Kubernetes deployment completed successfully!
                    '''
                }
            }
        }
    }
}
