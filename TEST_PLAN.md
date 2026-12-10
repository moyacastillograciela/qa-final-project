# QA Final Project

## 1. Nombre del proyecto

QA Automation Framework – Proyecto Final

## 2. Aplicaciones bajo prueba

## 2.1 TestYard

· URL: https://testyard.onrender.com/
· Documentación API: https://testyard.onrender.com/practice/api-docs
· Consola API: https://testyard.onrender.com/practice/api-console
· Autenticación: https://testyard.onrender.com/practice/auth
Descripción:
Aplicación diseñada para practicar automatización de pruebas de software. Ofrece formularios, elementos web, autenticación, funcionalidades dinámicas y servicios REST.

## 2.2 Practice Software Testing – Toolshop

· URL: https://practicesoftwaretesting.com/
· Documentación Swagger: https://api.practicesoftwaretesting.com/api/documentation
· API Base URL: https://api.practicesoftwaretesting.com
Descripción:
Aplicación de comercio electrónico de demostración que permite realizar pruebas funcionales sobre productos, búsquedas, categorías, marcas, autenticación y carrito de compras.

## 3. Objetivo de las pruebas

## 3.1 Objetivo General

Implementar una solución de QA Automation utilizando herramientas open source para automatizar pruebas de APIs y aplicaciones web, integrando su ejecución en un proceso de Continuous Integration.

## 3.1 Objetivos Especificos

- Comprender cómo validar servicios REST.
- Diseñar colecciones de pruebas utilizando Postman.
- Ejecutar colecciones mediante Newman.
- Automatizar pruebas de API utilizando Playwright.
- Automatizar flujos funcionales de una aplicación web.
- Aplicar buenas prácticas de organización de pruebas.
- Implementar un workflow de CI con GitHub Actions.
- Generar reportes y evidencias de ejecución.

## 4. Alcance

El alcance del proyecto comprende la automatización de pruebas para las aplicaciones TestYard y Toolshop, utilizando los siguientes módulos principales:

## 4.1 API Testing con Postman y Newman

Se implementarán como mínimo 15 pruebas automatizadas distribuidas entre ambas aplicaciones:
· TestYard: 8 pruebas.
· Toolshop: 7 pruebas.
Las pruebas contemplan consultas, creación, actualización, eliminación, autenticación y validación de errores, según los endpoints disponibles.

## 4.2 API Testing con Playwright

Se implementarán como mínimo 10 pruebas automatizadas:
· TestYard: 5 pruebas.
· Toolshop: 5 pruebas.
Se validarán las respuestas de los servicios REST, códigos HTTP, estructura de datos y escenarios negativos.

## 4.3 UI Testing con Playwright

Se implementarán como mínimo 10 pruebas automatizadas:
· TestYard: 5 pruebas.
· Toolshop: 5 pruebas.
Se automatizarán interacciones con elementos web, formularios, búsquedas, filtros y autenticación.

## 4.4 Continuous Integration con GitHub Actions

Se configurará un workflow para ejecutar automáticamente las pruebas cuando se realice un Push o Pull Request hacia la rama principal del repositorio.
Total esperado: mínimo 35 pruebas automatizadas y 1 workflow de integración continua.

## 5. Funcionalidades que serán probadas

Instrucciones para ejecutar la colección de Postman.

## 5.1 TestYard

Web Elements : Inputs, botones y formularios
Dropdowns : Selección de opciones
Dynamic : Loading Aparición de elementos dinámicos
Login : Inicio de sesión y validaciones
Notes App : Crear, editar y eliminar notas
API Lab : Operaciones HTTP y autenticación
API Testing : Respuestas de servicios REST

## 5.2 Toolshop

Products : Consulta y detalle de productos
Search : Búsqueda de productos
Categories : Filtrado por categoría
Brands : Filtrado por marca
Login : Autenticación
Shopping Cart: Agregar y eliminar productos
API : Consulta de productos y autenticación

## 6. Herramientas utilizadas

Node.js : Entorno de ejecución
JavaScript : Lenguaje de programación
Postman : Diseño y ejecución de pruebas API
Newman : Ejecución de colecciones Postman desde consola
Playwright : Automatización de pruebas API y UI
Git : Control de versiones
GitHub : Almacenamiento del repositorio
GitHub Actions : Integración continua
Visual Studio Code : Desarrollo y edición del proyecto

## 7. Tipos de Pruebas

## 7.1 Pruebas funcionales

Verificar que las funcionalidades de ambas aplicaciones trabajen de acuerdo con los resultados esperados.

## 7.2 Pruebas API

Se utilizarán los siguientes métodos HTTP:
· GET: consulta de información.
· POST: creación de registros.
· PUT: actualización de registros.
· PATCH: actualización parcial, cuando esté disponible.
· DELETE: eliminación de registros.

## 7.3 Pruebas positivas

Validar el comportamiento de las aplicaciones cuando reciben información correcta y solicitudes válidas.

## 7.4 Pruebas negativas

Verificar el manejo de solicitudes incorrectas, datos incompletos, registros inexistentes y errores de autenticación.

## 7.5 Pruebas de interfaz gráfica (UI)

Validar la interacción del usuario con formularios, botones, menús, campos de entrada, búsquedas y elementos dinámicos.

## 7.6 Pruebas de integración continua

Verificar que GitHub Actions ejecute correctamente las pruebas automatizadas y genere los reportes correspondientes.

## 8 Criterios de aceptación

El proyecto se considerará satisfactorio cuando cumpla con los siguientes criterios:

1. Las aplicaciones TestYard y Toolshop deben estar disponibles para realizar las pruebas.
2. La colección de Postman debe contener al menos 15 pruebas automatizadas.
3. Newman debe ejecutar correctamente la colección desde la terminal.
4. Playwright debe ejecutar al menos 10 pruebas de API.
5. Playwright debe ejecutar al menos 10 pruebas de UI.
6. Las pruebas deben validar los códigos de respuesta HTTP esperados.
7. Las respuestas de los servicios deben cumplir con la estructura de datos esperada.
8. Se deben validar escenarios positivos y negativos.
9. Se deben generar reportes que permitan identificar pruebas exitosas y fallidas.
10. El repositorio debe contener los scripts, colecciones y archivos de configuración.
11. GitHub Actions debe ejecutar automáticamente las pruebas ante eventos Push o Pull Request hacia la rama main.
12. La documentación del proyecto debe incluir README.md, TEST_PLAN.md y TEST_CASES.md.

## Resultado esperado: contar con un framework de automatización organizado, funcional y documentado, con un mínimo de 35 pruebas automatizadas y un pipeline de integración continua.

## 9. Riesgos y limitaciones

## 9.1 Riesgos

Indisponibilidad de TestYard o Toolshop
Cambios en los endpoints
Datos de prueba duplicados
Problemas de autenticación
Tiempos de respuesta elevados
Cambios en elementos de la interfaz
Errores en GitHub Actions

## 9.2 Limitaciones

· El proyecto depende de la disponibilidad de las aplicaciones externas.
· TestYard utiliza un sandbox para aislar los datos de prueba.
· Los endpoints disponibles pueden limitar algunos escenarios de automatización.
· Las pruebas se limitarán a las funcionalidades disponibles en las aplicaciones.
· No se realizarán pagos reales.
· No se ejecutarán pruebas de carga masiva.
· No se realizarán operaciones destructivas sobre datos compartidos.
· No se utilizarán credenciales ni información personal real.
· Los resultados pueden verse afectados por cambios en las aplicaciones o sus servicios.
Fin del documento – TEST PLAN
