# QA Final Project

## 1. Nombre del proyecto

\*\*QA Final Project

Proyecto de automatización de pruebas de software utilizando herramientas de testing de API y UI.

## 2. Descripción

Este proyecto tiene como finalidad implementar una solución de automatización de pruebas para validar el funcionamiento de aplicaciones web y servicios API.

Se utilizan Newman y Playwright para ejecutar pruebas automatizadas, aplicando buenas prácticas de QA y el patrón de diseño Page Object Model (POM).

Además, se integra GitHub Actions para ejecutar automáticamente las pruebas mediante un pipeline de Integración Continua (CI).

## 3. Objetivos

- Automatizar pruebas funcionales de servicios API.
- Validar los endpoints mediante colecciones de Postman y Newman.
- Implementar pruebas de interfaz de usuario utilizando Playwright.
- Aplicar el patrón Page Object Model (POM).
- Validar escenarios positivos y negativos.
- Generar reportes de ejecución de pruebas.
- Implementar integración continua mediante GitHub Actions.

## 4. Tecnologías utilizadas

JavaScript
Node.js
npm
Postman
Newman
Playwright
Git
GitHub
GitHub Actions
Visual Studio Code

## 5. Requisitos de instalación

Para ejecutar el proyecto se requiere:

- Node.js versión 22 o superior.
- npm.
- Git.
- Visual Studio Code (recomendado).
- Conexión a Internet.

## 6. Instrucciones para instalar dependencias

Clonar el repositorio:

bash git clone https://github.com/moyacastillograciela/qa-final-project.git

Ingresar al directorio:

bash cd qa-final-project

Instalar las dependencias:

bash npm install

Instalar los navegadores requeridos por Playwright:

bash npx playwright install

## 7. Configuración de variables de entorno

El proyecto utiliza un environment de Postman para configurar los valores necesarios para las pruebas API.
Archivo:postman/environments/testing.postman_environment.json :

## 8. Cómo ejecutar Newman

Newman permite ejecutar automáticamente las colecciones de Postman desde la terminal.

Ejecutar la colección:

bash npx newman run postman/collections/api-tests.postman_collection.json \-e postman/environments/testing.postman_environment.json

Ejecutar la colección generando reportes CLI, JUnit y JSON:

bash npx newman run postman/collections/api-tests.postman_collection.json \
-e postman/environments/testing.postman_environment.json \
--reporters cli,junit,json \
--reporter-junit-export reports/newman-results.xml \
--reporter-json-export reports/newman-results.json

## 9. Cómo ejecutar Playwright API

Para ejecutar las pruebas automatizadas de API:

bash npx playwright test tests/api

Para ejecutar con reporte HTML:

bash npx playwright test tests/api --reporter=html

## 10. Cómo ejecutar Playwright UI

Para ejecutar las pruebas automatizadas de interfaz de usuario:

bash npx playwright test tests/iu

Para ejecutar con reporte HTML:

bash npx playwright test tests/iu --reporter=html

## 11. Cómo consultar los reportes

El proyecto genera reportes de ejecución para facilitar el análisis de resultados.

**Reportes de Newman:**

- `reports/newman-results.xml`
- `reports/newman-results.json`

**Reportes de Playwright:**

- `playwright-report/`
- `test-results/`

Para visualizar el reporte HTML de Playwright:

bash npx playwright show-report

## 12. Enlace al pipeline de GitHub Actions

El proyecto cuenta con un pipeline de Integración Continua (CI) configurado mediante GitHub Actions.

El workflow se encuentra en:

.github/workflows/ci.yml

El pipeline ejecuta automáticamente las siguientes actividades:

1. Descargar el código del repositorio.
2. Configurar Node.js.
3. Instalar las dependencias.
4. Instalar los navegadores de Playwright.
5. Ejecutar las pruebas API con Newman.
6. Ejecutar las pruebas API con Playwright.
7. Ejecutar las pruebas UI con Playwright.
8. Generar y publicar los reportes de ejecución.

**Repositorio GitHub:**

https://github.com/moyacastillograciela/qa-final-project

**GitHub Actions:**

https://github.com/moyacastillograciela/qa-final-project/actions

---

**Proyecto:** QA Final Project – TestYard  
**Herramientas principales:** Newman, Playwright y GitHub Actions.
