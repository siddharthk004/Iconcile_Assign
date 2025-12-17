describe('API Automation Tests - ReqRes', () => {

    const apiKey = 'reqres_a2f244fd11fd4b9883acca63f02235cd'
  
    it('Create User', () => {
      cy.request({
        method: 'POST',
        url: '/api/users',
        headers: {
          'x-api-key': apiKey
        },
        body: {
          name: 'Siddharth',
          job: 'Intern'
        }
      }).then((res) => {
        expect(res.status).to.eq(201)
        expect(res.body).to.have.property('id')
        expect(res.body).to.have.property('createdAt')
      })
    })
  
    it('Read Users', () => {
      cy.request({
        method: 'GET',
        url: '/api/users?page=2',
        headers: {
          'x-api-key': apiKey
        }
      }).then((res) => {
        expect(res.status).to.eq(200)
        res.body.data.forEach(user => {
          expect(user.email).to.include('@')
        })
      })
    })
  
    it('Update User', () => {
      cy.request({
        method: 'PUT',
        url: '/api/users/2',
        headers: {
          'x-api-key': apiKey
        },
        body: {
          job: 'Automation Tester'
        }
      }).then((res) => {
        expect(res.status).to.eq(200)
        expect(res.body).to.have.property('updatedAt')
      })
    })
  
    it('Delete User', () => {
      cy.request({
        method: 'DELETE',
        url: '/api/users/2',
        headers: {
          'x-api-key': apiKey
        }
      }).then((res) => {
        expect(res.status).to.eq(204)
      })
    })
  
  })
  