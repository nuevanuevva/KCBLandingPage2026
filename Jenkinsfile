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
                echo '✅ Código de Next.js descargado de GitHub correctamente.'
            }
        }

        stage('Install & Build') {
            steps {
                echo '⚙️ Instalando dependencias y construyendo la aplicación Next.js...'
                // Se asume que Jenkins tiene Node.js y npm instalados
                sh 'npm ci' 
                sh 'npm run build'
                echo '✅ Aplicación construida.'
            }
        }

        stage('Deploy to Azure Static Web Apps') {
            steps {
                echo '🚀 Iniciando despliegue de la Landing Page en Azure...'
                
                // Usamos el CLI de Azure Static Web Apps (SWA) para desplegar.
                // Requerimos que @azure/static-web-apps-cli esté instalado globalmente en Jenkins o usar npx.
                // Usamos npx para no depender de instalaciones globales
                sh 'npx @azure/static-web-apps-cli deploy ./out --env production --deployment-token $AZURE_SWA_TOKEN'
            }
        }
    }

    post {
        always {
            echo '🏁 Pipeline finalizado.'
        }
        success {
            echo '✅ ¡El despliegue de la Landing Page fue exitoso! Revisa el link en Azure.'
        }
        failure {
            echo '❌ Hubo un error en el pipeline. Revisa los logs en Jenkins.'
        }
    }
}
