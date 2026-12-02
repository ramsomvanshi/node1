
const { test } = require('node:test')
const assert = require('node:assert/strict')
const request = require('supertest')

const app = require('../index')

// Test homepage
test('GET / should return the homepage', async () => {
  const response = await request(app).get('/')

  assert.equal(response.status, 200)
  assert.match(response.text, /Ramdev Somawanshi/)
})

// Test health endpoint
test('GET /health should return healthy status', async () => {
  const response = await request(app).get('/health')

  assert.equal(response.status, 200)
  assert.equal(response.body.status, 'ok')
  assert.equal(response.body.message, 'Application is healthy')
})
