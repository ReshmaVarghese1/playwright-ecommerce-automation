import { test, expect } from '@playwright/test';
import { request } from 'https';

test('base test', async ({ request }) => {

const base = 'https://restful-booker.herokuapp.com';
  const booking = { firstname: 'John', lastname: 'Smith',
    totalprice: 2000, depositpaid: true,
    bookingdates: { checkin: '2027-09-01', checkout: '2027-09-05' },
    additionalneeds: 'Breakfast' };
    
  const auth = await request.post(`${base}/auth`, {
    data: { username: 'admin', password: 'password123' } });
  expect(auth.ok()).toBeTruthy();

  const token = await auth.json();
  expect(token).toBeTruthy();
  const headers = { Cookie: `token=${token}` };
  const created = await request.post(`${base}/booking`, { data: booking });

  expect(created.ok()).toBeTruthy();

  const { bookingid } = await created.json();
  expect(bookingid).toBeTruthy();
  const url = `${base}/booking/${bookingid}`;
    const get = await request.get(url);

});