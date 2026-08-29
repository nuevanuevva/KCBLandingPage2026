pipeline {
    agent any

    environment {
        // Obtenemos el token de despliegue de forma segura desde las credenciales de Jenkins
        AZURE_SWA_TOKEN = credentials('azure-swa-token')
    }

    stages {
        stage('Checkout') {
            steps {
                // Jenkins descargará automáticamente el código desde GitHub
                checkout scm
                echo '-> Código de Next.js descargado de GitHub correctamente.'
            }
        }

        stage('Install & Build') {
            steps {
                echo '-> Instalando dependencias y construyendo la aplicación Next.js...'
                // Usamos npm install en lugar de npm ci al no detectar package-lock.json
                sh 'npm install' 
                sh 'npm run build'
                echo '-> Aplicación construida.'
            }
        }

        stage('Deploy to Azure Static Web Apps') {
            steps {
                echo '-> Iniciando despliegue de la Landing Page en Azure...'
                
                // Usamos el CLI de Azure Static Web Apps (SWA) para desplgar.
                sh 'npx @azure/static-web-apps-cli deploy ./out --env production --deployment-token $AZURE_SWA_TOKEN'
            }
        }
    }

    post {
        always {
            echo '--->Pipeline finalizado.'
        }
        success {
            echo '-> El despliegue de la Landing Page fue exitoso! Revisa el link en Azure.'
        }
        failure {
            echo '-> Hubo un error en el pipeline. Revisa los logs en Jenkins.'
        }
    }
}
