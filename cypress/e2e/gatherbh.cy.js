const offerTitle = 'The Neon Heist';

function openBrowse() {
  cy.visit('/');
  cy.contains('.hero-actions button', 'Explore Deals').click();
  cy.contains('h2', 'Group activities').should('be.visible');
  cy.contains('.market-card h3', offerTitle).should('exist');
}

function openOffer() {
  openBrowse();
  cy.contains('.market-card h3', offerTitle)
    .closest('.market-card').contains('button', 'View Details').click();
  cy.contains('h1', offerTitle).should('be.visible');
}

describe('GatherBH - public customer workflows', () => {
  it('AT01 - Homepage loads and retrieves group offers', () => {
    cy.visit('/');
    cy.get('.hero h1').should('contain.text', 'Better plans.');
    cy.contains('#deals h2', 'Featured group offers').should('be.visible');
    cy.contains('#deals .deal-card h3', offerTitle).should('exist');
  });

  it('AT02 - Explore Deals navigation displays marketplace', () => {
    openBrowse();
    cy.get('.filter-grid').should('be.visible');
    cy.get('.market-card').its('length').should('be.gte', 10);
  });

  it('AT03 - Group size, budget, category and location filters match offers', () => {
    openBrowse();
    cy.contains('.filter-grid label', 'Group size').find('select').select('4');
    cy.contains('.filter-grid label', 'Total budget').find('input').type('50');
    cy.contains('.filter-grid label', 'Category').find('select').select('Dining');
    cy.contains('.filter-grid label', 'Location').find('select').select('Riffa');
    cy.contains('.market-card h3', 'Afternoon Tea Circle').should('exist');
    cy.get('.market-card').each(($card) => {
      cy.wrap($card).find('.market-card-image > span').should('have.text', 'Dining');
      cy.wrap($card).find('.market-card-image > small').should('have.text', 'Riffa');
      cy.wrap($card).find('.market-price strong').first().invoke('text').then(text => {
        expect(Number(text.replace('BHD', '').trim())).to.be.at.most(50);
      });
      cy.wrap($card).find('.market-card-footer > span').invoke('text').then(text => {
        const range = text.match(/(\d+)\s*[–-]\s*(\d+)/);
        expect(range).not.to.be.null;
        expect(4).to.be.within(Number(range[1]), Number(range[2]));
      });
    });
  });

  it('AT04 - Search narrows results and clearing restores offers', () => {
    openBrowse();
    cy.get('input[aria-label="Search activities, businesses, or places"]').type(offerTitle);
    cy.get('.market-card').should('have.length', 1);
    cy.get('.market-card h3').should('have.text', offerTitle);
    cy.contains('button', 'Clear Filters').click();
    cy.get('.market-card').its('length').should('be.gte', 10);
  });

  it('AT05 - Surprise Me selects an eligible offer and shuffles', () => {
    cy.visit('/');
    cy.contains('#deals .deal-card h3', offerTitle).should('exist');
    cy.get('#surprise-picker').within(() => {
      cy.contains('button', '4 people').click();
      cy.contains('label', 'Maximum total budget').find('input').type('50');
      cy.contains('label', 'What are you in the mood for?').find('select').select('Recreation');
      cy.contains('button', 'Surprise Me!').click();
      cy.get('.surprise-result').should('be.visible');
      cy.get('.surprise-result-tag').should('contain.text', 'Recreation');
      cy.get('.surprise-result-content p').last().invoke('text').then(text => {
        const match = text.match(/BHD\s+([\d.]+).*?(\d+)\s*[–-]\s*(\d+)\s*people/);
        expect(match).not.to.be.null;
        expect(Number(match[1])).to.be.at.most(50);
        expect(4).to.be.within(Number(match[2]), Number(match[3]));
      });
      cy.get('.surprise-result h3').invoke('text').then(previous => {
        cy.contains('button', 'Try another').click();
        cy.get('.surprise-result h3').should('not.have.text', previous);
      });
    });
  });

  it('AT06 - Offer details show correct group and per-person prices', () => {
    openOffer();
    cy.get('.details-metrics').should('contain.text', 'BHD 50')
      .and('contain.text', '6.25–12.50').and('contain.text', '4–8');
    cy.contains('h3', 'A few things first').should('be.visible');
    cy.get('.claim-button').should('be.visible');
  });

  it('AT07 - Authentication page exposes customer and business registration options', () => {
    cy.visit('/');
    cy.get('.login-button').click();
    cy.get('input[type="email"]').should('be.visible');
    cy.get('input[type="password"]').should('be.visible');
    cy.contains('.auth-tabs button', 'Create Account').click();
    cy.get('.account-picker').should('contain.text', 'Customer').and('contain.text', 'Business');
  });

  it('AT08 - Guest claim attempt requires authentication', () => {
    openOffer();
    cy.get('.claim-button').click();
    cy.get('input[type="email"]').should('be.visible');
    cy.get('input[type="password"]').should('be.visible');
    cy.contains('.auth-tabs button', 'Log In').should('be.visible');
  });
});
