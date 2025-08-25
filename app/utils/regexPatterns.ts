export const PHONE_NUMBER_WITH_COUNTRYCODE = /^[+]{1}(?:[0-9\-()/.]\s?){6,15}[0-9]{1}$/;
export const PHONE_NUMBER_WITHOUT_COUNTRYCODE = new RegExp(/^[0-9]{6,10}$/);

export const VALIDATE_EMAIL = new RegExp(/^[^\s@]+@[^\s@]+.[^\s@]+$/);

export const ONLY_NUMBERS = new RegExp(/^[0-9]+$/);

export const ONLY_ONE_SPECIAL_CHARACTER = new RegExp(/(?=.[!@#$&])/);
export const ONLY_ONE_CAPITAL_LETTER = new RegExp(/(?=.[A-Z])/);
export const ONLY_ONE_SMALLCASE_LETTER = new RegExp(/(?=.[a-z])/);

export const NO_SPECIAL_CHARACTERS_ALLOWUNDERSCORE = new RegExp(/^[A-Za-z0-9\s]$/); // Allows letters, digits, spaces, underscores, and hyphens
export const NO_SPECIAL_CHARACTERS = new RegExp(/^[A-Za-z0-9\s]$/); // Allows letters, digits, and spaces
export const NO_SPACES = new RegExp(/^\S$/); // Disallows spaces
export const NOT_ONLY_NUMBERS = new RegExp(/^(?=.[a-zA-Z])/); // Ensures at least one letter is present

export const IBAN_PATTERN = new RegExp(/^[A-Z]{2}[0-9]{2}[A-Z0-9]{1,30}$/);
export const SWIFT_CODE_PATTERN = new RegExp(/^[A-Z]{4}[-]{0,1}[A-Z]{2}[-]{0,1}[A-Z0-9]{2}[-]{0,1}[0-9]{3}$/);
