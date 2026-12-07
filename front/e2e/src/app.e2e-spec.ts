import { test, beforeEach, afterEach } from 'node:test';
import { strict as assert } from 'node:assert';

import {
  Builder,
  By,
  until,
  WebDriver
} from 'selenium-webdriver';

import { Options } from 'selenium-webdriver/firefox';

let driver: WebDriver;

beforeEach(async () => {
  const options = new Options();

  // Décommenter pour lancer Firefox sans interface graphique
  // options.addArguments('-headless');

  driver = await new Builder()
    .forBrowser('firefox')
    .setFirefoxOptions(options)
    .build();
});

afterEach(async () => {
  if (driver) {
    await driver.quit();
  }
});

test('Doit afficher correctement l application Angular', async () => {

  // Ouverture de ton application
  await driver.get('http://localhost:4200');

  // Attendre le chargement du composant Angular
  const app = await driver.wait(
    until.elementLocated(By.css('app-root')),
    10000
  );

  assert.ok(await app.isDisplayed());

  console.log('Application Angular chargée avec succès !');
});

test('Doit afficher le titre de la page', async () => {

  await driver.get('http://localhost:4200');

  await driver.wait(
    until.elementLocated(By.css('app-root')),
    10000
  );

  const title = await driver.getTitle();

  assert.ok(title.length > 0);
});
