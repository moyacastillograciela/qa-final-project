
import 'dotenv/config';
import { test, expect } from '@playwright/test';

const BASE_URL = 'https://testyard.onrender.com';
const SANDBOX_ID = process.env.TESTYARD_SANDBOX_ID;

let createdUserId;

test.describe('TestYard - API Testing', () => {

    test.describe.configure({ mode: 'serial' });

    // 1. Consultar usuarios
    test('TY-01 - Consultar usuarios', async ({ request }) => {

        const response = await request.get(
            `${BASE_URL}/api/users`,
            {
                headers: {
                    'X-Sandbox': SANDBOX_ID
                }
            }
        );

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        console.log('Lista de usuarios:', responseBody);

        expect(responseBody.success).toBe(true);
    });


    // 2. Crear un usuario
    test('TY-02 - Crear un usuario', async ({ request }) => {

        const response = await request.post(
            `${BASE_URL}/api/users`,
            {
                headers: {
                    'X-Sandbox': SANDBOX_ID,
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                data: {
                    name: 'QA Student',
                    job: 'QA Engineer',
                    email: `qa-${Date.now()}@example.com`
                }
            }
        );

        expect(response.status()).toBe(201);

        const responseBody = await response.json();

        console.log('Usuario creado:', responseBody);

        expect(responseBody.success).toBe(true);

        createdUserId = responseBody.data.id;

        expect(createdUserId).toBeTruthy();
    });


    // 3. Consultar un usuario específico
    test('TY-03 - Consultar un usuario específico', async ({ request }) => {

        expect(createdUserId).toBeTruthy();

        const response = await request.get(
            `${BASE_URL}/api/users/${createdUserId}`,
            {
                headers: {
                    'X-Sandbox': SANDBOX_ID
                }
            }
        );

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        console.log('Usuario consultado:', responseBody);

        expect(responseBody.success).toBe(true);
        expect(responseBody.data.id).toBe(createdUserId);
        expect(responseBody.data.name).toBe('QA Student');
    });


    // 4. Actualizar un usuario
    test('TY-04 - Actualizar un usuario', async ({ request }) => {

        expect(createdUserId).toBeTruthy();

        const response = await request.patch(
            `${BASE_URL}/api/users/${createdUserId}`,
            {
                headers: {
                    'X-Sandbox': SANDBOX_ID,
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                data: {
                    name: 'QA Student Updated',
                    email: `qa-updated-${Date.now()}@example.com`
                }
            }
        );

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        console.log('Usuario actualizado:', responseBody);

        expect(responseBody.success).toBe(true);
        expect(responseBody.data.name).toBe('QA Student Updated');
    });


    // 5. Validar una respuesta de error
    test('TY-05 - Consultar un usuario inexistente', async ({ request }) => {

        const response = await request.get(
            `${BASE_URL}/api/users/999999999`,
            {
                headers: {
                    'X-Sandbox': SANDBOX_ID
                }
            }
        );

        expect(response.status()).toBe(404);

        const responseBody = await response.json();

        console.log('Respuesta de error:', responseBody);

        expect(responseBody.success).toBe(false);
    });

});
