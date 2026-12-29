import test from 'node:test';
import assert from 'node:assert/strict';
import { validate, interests, limits } from '../lib/enquiry.ts';

const example = {
  name: ' Example Director ', email: '  Studio@Example.COM ', method: 'Email',
  service: 'personal-branding', message: 'Update my executive profile for a new market.'
};

test('trims input, normalises the email and ignores unrecognised fields', () => {
  const { data, errors } = validate({ ...example, createdAt: 'yesterday', id: 'extra' });
  assert.deepEqual(errors, {});
  assert.equal(data.email, 'studio@example.com');
  assert.equal(data.name, 'Example Director');
  assert.equal(data.phone, '');
  assert.equal(data.company, '');
  assert.equal(data.role, '');
  assert.equal('createdAt' in data, false);
  assert.equal('id' in data, false);
});

test('all supported interests pass and undeclared choices fail', () => {
  for (const service of Object.keys(interests)) assert.deepEqual(validate({ ...example, service }).errors, {});
  for (const service of ['', undefined, null, 'unavailable', 'constructor', '__proto__']) {
    assert.ok(validate({ ...example, service }).errors.service);
  }
});

test('phone is required for a callback and must be valid when supplied', () => {
  const phone = { ...example, method: 'Phone' };
  assert.ok(validate(phone).errors.phone);
  for (const number of ['+1 (202) 555-0114','020 555 0123','+91 12345 67890']) {
    assert.deepEqual(validate({ ...phone, phone: number }).errors, {});
  }
  for (const number of ['example', '1122', '1234567890123456','++33333333']) {
    assert.ok(validate({ ...example, phone: number }).errors.phone);
  }
});

test('rejects empty values, invalid data types and short goals', () => {
  const required = ['email','message','method','name','service'];
  assert.deepEqual(Object.keys(validate({}).errors).sort(), required);
  for (const key of required) assert.ok(validate({ ...example, [key]: [] }).errors[key]);
  assert.ok(validate({ ...example, message: 'too short' }).errors.message);
  for (const email of ['abc', 'a@', 'x@two', 'x @example.net','name@example.net\nexample']) {
    assert.ok(validate({ ...example, email }).errors.email);
  }
  assert.deepEqual(validate({ ...example, name: 'उदाहरण' }).errors, {});
});

test('server field limits apply to all text fields', () => {
  for (const [key, max] of Object.entries(limits)) {
    assert.ok(validate({ ...example, [key]: 'X'.repeat(max + 1) }).errors[key]);
  }
});
