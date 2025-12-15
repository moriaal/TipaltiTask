import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base-page';

const BASE_URL = 'https://qa-tipalti-assignment.tipalti-pg.com/index.html';

export class ContactPage extends BasePage {
  private readonly hamburgerMenuButton: Locator;
  private readonly menuItems: Locator;
  private readonly contactNameInput: Locator;
  private readonly contactEmailInput: Locator;
  private readonly contactMessageTextarea: Locator;
  private readonly sendButton: Locator;
  private readonly errorPageTitle: Locator;

  constructor(page: Page) {
    super(page);

    this.hamburgerMenuButton = page
      .locator('a[href="#menu"]')
      .filter({ hasText: 'Menu' });

    this.menuItems = page.locator('#menu a');

    this.contactNameInput = page.locator('#contactName');
    this.contactEmailInput = page.locator('#contactEmail');
    this.contactMessageTextarea = page.locator('#contactMessage');
    this.sendButton = page.locator('#sendButton');

    this.errorPageTitle = page.locator('h1:has-text("Error")');
  }

  async navigateToHome(): Promise<void> {
    await this.navigateTo(BASE_URL);
  }

  async openMenu(): Promise<void> {
    await this.hamburgerMenuButton.click();
    await this.menuItems.first().waitFor({ state: 'visible', timeout: 5000 });
  }

  async getMenuItems(): Promise<string[]> {
    const texts = await this.menuItems.allTextContents();
    return texts.map(t => t.trim()).filter(t => t.length > 0);
  }

  async validateMenuItemExists(dogName: string, menuItems: string[]): Promise<void> {
    const exists = menuItems.some(item =>
      item.toLowerCase().startsWith(dogName.toLowerCase())
    );
    expect(exists, `Dog "${dogName}" not found in menu: ${menuItems.join(' | ')}`).toBe(true);
  }

  async clickMenuItem(dogName: string): Promise<void> {
    await this.page
      .locator('#menu a')
      .filter({ hasText: new RegExp(`^${dogName}\\b`, 'i') })
      .first()
      .click();
  }

  async isContactFormVisible(): Promise<boolean> {
    return await this.contactNameInput.isVisible().catch(() => false);
  }

  async fillContactDetails(name: string, email: string, message: string): Promise<void> {
    await this.contactNameInput.fill(name);
    await this.contactEmailInput.fill(email);
    await this.contactMessageTextarea.fill(message);
  }

  async submitForm(): Promise<void> {
    await this.sendButton.click();
    await expect(this.errorPageTitle).toBeVisible({ timeout: 10000 });
  }
}
