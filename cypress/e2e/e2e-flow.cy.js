const apiKey = 'reqres_a2f244fd11fd4b9883acca63f02235cd'

cy.request({
  method: 'POST',
  url: '/api/users',
  headers: {
    'x-api-key': apiKey
  },
  body: userData
}).then((res) => {
  expect(res.status).to.eq(201)
  expect(res.body.name).to.eq(userData.name)
  expect(res.body).to.have.property('id')

  const createdAt = new Date(res.body.createdAt)
  expect(createdAt.toISOString()).to.eq(res.body.createdAt)
})
