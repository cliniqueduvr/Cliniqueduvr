// Match only known service codes. Never copy arbitrary query values to the form.
const options: Record<string, RegExp> = {
  reparation: /^(Repair|Réparation)/, carrosserie: /^(Car,|Carrosserie auto)/,
  'modification-amenagement': /^(Custom|Modification)/,
  'reparation-fibre-verre-gelcoat': /^Fib/, 'installation-panneaux-solaires': /^Sola/,
  'peinture-vr': /^(Paint |Peinture)/, 'esthetique-polissage-cirage': /^(RV polishing|Polissage)/,
  entretien: /^(Maintenance|Entretien)/, inspection: /inspection/i,
  ppf: /^(Paint protection|Pellicule .*transparente)/, nano: /ceramic|nano/i
};

export function configureQuote(form: HTMLFormElement) {
  const method = form.querySelector<HTMLSelectElement>('#preferred-contact')!;
  const phone = form.querySelector<HTMLInputElement>('#phone')!;
  const english = document.documentElement.lang.startsWith('en');
  const label = form.querySelector('label[for="phone"]')!;
  const original = label.textContent;
  const sync = () => {
    phone.required = !['Courriel', 'Email'].includes(method.value);
    label.textContent = original + (phone.required ? (english ? ' (required)' : ' (obligatoire)') : '');
    phone.setCustomValidity(phone.value && phone.value.replace(/\D/g, '').length < 7
      ? (english ? 'Enter at least seven digits.' : 'Entrez au moins sept chiffres.') : '');
  };
  method.addEventListener('change', sync);
  phone.addEventListener('input', sync);
  window.addEventListener('pageshow', sync);
  sync();
  const key = new URLSearchParams(location.search).get('service') || '';
  if (Object.hasOwn(options, key) && !form.querySelector('[data-service-option]:checked')) {
    const choice = Array.from(form.querySelectorAll<HTMLInputElement>('[data-service-option]'))
      .find(input => options[key].test(input.value));
    if (choice) choice.checked = true;
  }
}
