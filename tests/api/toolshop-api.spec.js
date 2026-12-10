
import 'dotenv/config';
import { test, expect } from '@playwright/test';

const BASE_URL = 'https://api.practicesoftwaretesting.com';

test.describe('Toolshop - API Testing', () => {

    // 1. Consultar productos
    test('TS-01 - Consultar productos', async ({ request }) => {

        const response = await request.get(`${BASE_URL}/products`);

        expect(response.status()).toBe(200);

        const body = await response.json();

        expect(body.data).toBeDefined();

        console.log('Productos:', body);
    });


    // 2. Consultar categorías
    test('TS-02 - Consultar categorías', async ({ request }) => {

        const response = await request.get(`${BASE_URL}/categories`);

        expect(response.status()).toBe(200);

        const body = await response.json();

        expect(body).toBeDefined();

        console.log('Categorías:', body);
    });


    // 3. Consultar marcas
    test('TS-03 - Consultar marcas', async ({ request }) => {

        const response = await request.get(`${BASE_URL}/brands`);

        expect(response.status()).toBe(200);

        const body = await response.json();

        expect(body).toBeDefined();

        console.log('Marcas:', body);
    });


    // 4. Consultar un producto específico
    

// 4. Consultar un producto específico
test('TS-04 - Consultar producto específico', async ({ request }) => {

    // Obtener la lista de productos
    const productsResponse = await request.get(
        `${BASE_URL}/products`
    );

    expect(productsResponse.status()).toBe(200);

    const productsBody = await productsResponse.json();

    // Obtener dinámicamente el ID del primer producto
    const productId = productsBody.data[0].id;

    console.log('ID del producto seleccionado:', productId);

    // Consultar el producto utilizando su ID
    const response = await request.get(
        `${BASE_URL}/products/${productId}`
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    // Validar que sea el producto solicitado
    expect(body.id).toBe(productId);

    console.log('Producto consultado:', body);

});




    // 5. Validar autenticación con credenciales incorrectas
    test('TS-05 - Validar autenticación incorrecta', async ({ request }) => {

        const response = await request.post(
            `${BASE_URL}/users/login`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                data: {
                    email: 'usuarioincorrecto@test.com',
                    password: 'PasswordIncorrecta123!'
                }
            }
        );

        expect([400, 401, 422]).toContain(response.status());

        const body = await response.json();

        console.log('Respuesta de autenticación:', body);
    });

});
