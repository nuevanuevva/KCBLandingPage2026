pipeline {
    agent any

    tools {
        // Asegúrate de tener configurado Node.js en "Administrar Jenkins -> Global Tool Configuration" con este nombre exacto
        nodejs 'NodeJS' 
    }

    stages {
        stage('Checkout') {
            steps {
                // Descarga el código del repositorio
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Instalando dependencias con npm ci...'
                // Usamos bat en lugar de sh porque Jenkins corre en Windows
                bat 'npm ci'
            }
        }

        stage('Build') {
            steps {
                echo 'Compilando la aplicación Next.js...'
                bat 'npm run build'
            }
        }

        stage('Archive Artifacts') {
            steps {
                echo 'Guardando artefactos de la compilación...'
                // Empaquetamos la compilación para el posterior despliegue
                archiveArtifacts artifacts: '.next/**, public/**, package.json, package-lock.json, next.config.mjs', onlyIfSuccessful: true
            }
        }
    }

    post {
        success {
            echo '¡Pipeline ejecutado con éxito!'
        }
        failure {
            echo 'Hubo un error en la ejecución del Pipeline.'
        }
    }
}
