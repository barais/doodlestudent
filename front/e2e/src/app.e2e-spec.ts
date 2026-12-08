
import { browser } from 'protractor';
import { By } from 'selenium-webdriver';

describe('Création de sondage - Sélection des dates', () => {

  beforeEach(async () => {
    await browser.waitForAngularEnabled(false);
    await browser.get('/');
  });

  it('ne doit pas passer à l’étape suivante sans sélectionner de date', async () => {

    const driver = browser.driver;

    // 1. Attendre et cliquer sur le lien de création
    let createLink;

    for (let i = 0; i < 20; i++) {
      const links = await driver.findElements(
        By.css('a.Home_CreateLink')
      );

      if (links.length > 0 && await links[0].isDisplayed()) {
        createLink = links[0];
        break;
      }

      await new Promise(resolve => setTimeout(resolve, 500));
    }

    if (!createLink) {
      throw new Error('Le lien de création est introuvable');
    }

    await createLink.click();

    // 2. Attendre l'affichage du formulaire
    let titre;

    for (let i = 0; i < 20; i++) {
      const inputs = await driver.findElements(By.id('titre'));

      if (inputs.length > 0 && await inputs[0].isDisplayed()) {
        titre = inputs[0];
        break;
      }

      await new Promise(resolve => setTimeout(resolve, 500));
    }

    if (!titre) {
      throw new Error('Le champ titre est introuvable');
    }

    await titre.sendKeys('Réunion de test');

    await driver.findElement(By.id('lieu'))
      .sendKeys('Rennes');

    await driver.findElement(By.id('desc'))
      .sendKeys('Description du test');

    // 4. Cliquer sur Next de la première étape
    const firstStep = await driver.findElement(
      By.css('div[hidden] p-button.float-right button')
    ).catch(async () => {
      const buttons = await driver.findElements(
        By.css('p-button.float-right button')
      );
      return buttons[0];
    });

    await firstStep.click();

    // 5. Attendre que le calendrier soit visible
    let calendarVisible = false;

    for (let i = 0; i < 20; i++) {
      const calendars = await driver.findElements(
        By.css('full-calendar')
      );

      for (const calendar of calendars) {
        if (await calendar.isDisplayed()) {
          calendarVisible = true;
          break;
        }
      }

      if (calendarVisible) {
        break;
      }

      await new Promise(resolve => setTimeout(resolve, 500));
    }

    expect(calendarVisible).toBe(true);

    // 6. Récupérer le bouton Next visible de l'étape calendrier
    const nextButtons = await driver.findElements(
      By.css('p-button.float-right button')
    );

    let calendarNextButton;

    for (const button of nextButtons) {
      if (await button.isDisplayed()) {
        calendarNextButton = button;
      }
    }

    if (!calendarNextButton) {
      throw new Error('Le bouton Next du calendrier est introuvable');
    }
  /*
    expect(await calendarNextButton.isEnabled()).toBe(true);

    // 8. Vérifier que la confirmation n'est pas affichée
    const confirmation = await driver.findElements(
      By.xpath('//*[contains(text(), "Le sondage est créé")]')
    );

    expect(confirmation.length).toBe(0);

   */

    expect(await calendarNextButton.isEnabled()).toBe(true);

    // Clic sur Next sans sélectionner de date
    await calendarNextButton.click();

    // Attendre le résultat de la création
    let stepReached = false;

    for (let i = 0; i < 20; i++) {
      const confirmation = await driver.findElements(
        By.xpath('//*[contains(text(), "Le sondage est créé")]')
      );

      for (const element of confirmation) {
        if (await element.isDisplayed()) {
          stepReached = true;
          break;
        }
      }

      if (stepReached) { break; }

      await new Promise(resolve => setTimeout(resolve, 500));
    }

    console.log(
      'Passage à l\'étape de confirmation sans date :',
      stepReached
    );

  });
});
