import { test, expect } from '@playwright/test';
import { ContactPage } from '../pages/contact-page';
import { dogs, CONTACT_NAME, CONTACT_EMAIL } from '../utils/test-data';

test.describe('Tipalti Dev-Dogs – menu contact flow', () => {
  dogs.forEach((dog, index) => {
    test(`TC-${index + 1}: ${dog.name} flow`, async ({ page }) => {
      const contactPage = new ContactPage(page);

      await contactPage.navigateToHome();
      await contactPage.openMenu();

      const menuItems = await contactPage.getMenuItems();
      await contactPage.validateMenuItemExists(dog.name, menuItems);

      await contactPage.clickMenuItem(dog.name);

      const hasForm = await contactPage.isContactFormVisible();

      if (dog.hasContactForm) {
        expect(hasForm).toBe(true);
        await contactPage.fillContactDetails(
          CONTACT_NAME,
          CONTACT_EMAIL,
          `Contacting about ${dog.name}.`
        );
        await contactPage.submitForm();
      } else {
        expect(hasForm).toBe(false);
        // Optionally: other checks for non-contact pages
      }
    });
  });
});
