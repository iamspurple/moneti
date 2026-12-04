function formatPhoneInput(event) {
  const input = event.currentTarget;
  const { value, selectionStart } = input;
  const digits = value.replace(/\D/g, "");
  const hasCountryCode = /^\s*\+\s*7/.test(value) ||
    (/^[78]/.test(digits) && (digits.length === 1 || digits.length > 10));
  const countryCodeLength = hasCountryCode ? 1 : 0;
  const nationalNumber = digits.slice(countryCodeLength, countryCodeLength + 10);
  const deletion = event.inputType?.startsWith("delete");

  let formatted = nationalNumber || (hasCountryCode && !deletion) ? "+7" : "";
  if (nationalNumber) formatted += ` (${nationalNumber.slice(0, 3)}`;
  if (nationalNumber.length > 3) formatted += `) ${nationalNumber.slice(3, 6)}`;
  if (nationalNumber.length > 6) formatted += `-${nationalNumber.slice(6, 8)}`;
  if (nationalNumber.length > 8) formatted += `-${nationalNumber.slice(8)}`;
  if (value === formatted) return;

  const digitsBeforeCaret = value.slice(0, selectionStart).replace(/\D/g, "").length;
  const nationalDigitsBeforeCaret = Math.max(0, digitsBeforeCaret - countryCodeLength);
  const nextDigit = [...formatted.matchAll(/\d/g)][nationalDigitsBeforeCaret + 1];
  const caret = nextDigit?.index ?? formatted.length;
  input.value = formatted;

  if (document.activeElement === input) input.setSelectionRange(caret, caret);
}

for (const input of document.querySelectorAll('input[type="tel"]')) {
  input.addEventListener("beforeinput", (event) => {
    const { value, selectionStart, selectionEnd } = input;
    if (selectionStart !== selectionEnd || !value.startsWith("+7")) return;

    const numberStart = Math.min(4, value.length);
    if (event.inputType?.startsWith("insert") && selectionStart < numberStart) {
      input.setSelectionRange(numberStart, numberStart);
      return;
    }

    if (!value.startsWith("+7 (")) return;

    if (event.inputType === "deleteContentBackward" && selectionStart <= 4) {
      event.preventDefault();
      return;
    }

    if (event.inputType === "deleteContentBackward" && /[ ()-]/.test(value.charAt(selectionStart - 1))) {
      const previousDigit = value.slice(4, selectionStart).search(/\d\D*$/);
      if (previousDigit >= 0) input.setSelectionRange(previousDigit + 4, selectionStart);
    }

    if (event.inputType === "deleteContentForward" && selectionStart < 2) {
      event.preventDefault();
      return;
    }

    if (event.inputType === "deleteContentForward" && /[ ()-]/.test(value.charAt(selectionStart))) {
      const nextDigit = value.slice(selectionStart).search(/\d/);
      if (nextDigit >= 0) input.setSelectionRange(selectionStart, selectionStart + nextDigit + 1);
    }
  });
  input.addEventListener("input", formatPhoneInput);
  input.addEventListener("change", formatPhoneInput);
}
