export interface DogInfo {
  name: string;
  hasContactForm: boolean;
}

export const dogs: DogInfo[] = [
  { name: 'Kika', hasContactForm: true },
  { name: 'Lychee', hasContactForm: false },
  { name: 'Kimba', hasContactForm: false }
];

export const CONTACT_NAME = 'QA Automation Engineer';
export const CONTACT_EMAIL = 'qa.automation@example.com';
