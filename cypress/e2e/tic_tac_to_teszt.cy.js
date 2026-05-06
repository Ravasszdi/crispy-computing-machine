describe('template spec', () => {
  it('passes', () => {
    cy.visit('https://hrvthlevi.github.io/tictactoeJS--260326/')
  })
  it("van 9 div",() => {
    cy.visit('https://hrvthlevi.github.io/tictactoeJS--260326/')
    cy.get('.jatekter div').should("have.length",9);
  })
  it("felváltva van a menet",() => {
    cy.visit('https://hrvthlevi.github.io/tictactoeJS--260326/')
    for(let i = 0; i<6; i++){
      cy.get(`.jatekter .elem`).eq(i).click()
      cy.get(`.jatekter .elem`).eq(i).should("contain",`${i%2==0?"X":"O"}`)
    }
  })
})