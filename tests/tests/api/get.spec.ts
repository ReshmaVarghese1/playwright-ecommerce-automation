import { test, expect } from '@playwright/test';
interface Product { id: number; name: string; price: string; brand: string }
interface ProductsResponse { responseCode: number; products: Product[] }
 

test('get request @api', async ({ request }) => {
    const response = await request.get('/api/productsList');
    expect(response.ok()).toBeTruthy();
    const data: ProductsResponse = await response.json();
    expect(data.responseCode).toBe(200);
    expect(data.products.length).toBeGreaterThan(0);    

    for (const p of data.products) {
        expect(p.id).toBeTruthy();
        expect(p.name).toBeTruthy();
        expect(p.price).toBeTruthy();
        expect(p.brand).toBeTruthy();
    }
});