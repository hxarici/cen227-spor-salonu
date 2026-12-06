'use strict';

(function initForm() {
  const form = $('#membership-form'); if (!form) return;
  const branch = $('#branch');
  for (const course of data.courses) { const opt = new Option(course.name,course.id);branch.add(opt); }
  if (getCourse(requestedBranch)) branch.value = requestedBranch;
  const ids = ['first-name','last-name','email','phone','age','branch','package','demo-consent'];
  function error(id,message) {
    const input = document.getElementById(id), place = $(`[data-error-for="${id}"]`);
    input?.setAttribute('aria-invalid',String(Boolean(message)));
    if (place) place.textContent=message || '';
  }
  function validate() {
    ids.forEach(id=>error(id,''));
    let valid = true;
    const required = [['first-name','Ad giriniz.'],['last-name','Soyad giriniz.'],['email','E-posta giriniz.'],['phone','Telefon giriniz.'],['age','Yaşınızı giriniz.'],['branch','Branş seçiniz.'],['package','Paket seçiniz.']];
    for (const [id,msg] of required) { if (!document.getElementById(id).value.trim()) {error(id,msg);valid=false;} }
    const email = $('#email').value.trim(), phoneDigits = $('#phone').value.replace(/[\s()-]/g,'');
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {error('email','Geçerli bir e-posta giriniz.'); valid=false;}
    if ($('#phone').value.trim() && !/^(?:\+?90|0)?5\d{9}$/.test(phoneDigits)) {error('phone','Geçerli bir Türkiye cep telefonu giriniz.');valid=false;}
    const nameRule = /^\p{L}+(?:[ '’-]\p{L}+)*$/u;
    for (const [id, label] of [['first-name', 'Ad'], ['last-name', 'Soyad']]) {
      const value = $('#' + id).value.trim().normalize('NFC');
      if (value && ([...value].length < 2 || !nameRule.test(value))) {
        error(id, `${label} en az iki harften oluşmalı. Kelimeleri tek boşluk, tire veya kesmeyle ayırabilirsiniz.`);
        valid = false;
      }
    }
    const age = $('#age');
    if (age.validity.badInput || (age.value && !age.validity.valid)) {
      error('age', '1 ile 120 arasında bir tam sayı giriniz.');
      valid = false;
    }
    if (!$('#demo-consent').checked) {error('demo-consent','Devam etmek için onay veriniz.');valid=false;}
    return valid;
  }
  document.querySelector('.form-submit').disabled = false;
  form.addEventListener('input', () => { $('#form-status').hidden = true; });
  form.addEventListener('submit',event => {
    event.preventDefault();
    const status = $('#form-status');status.hidden=true;
    if (!validate()) { const firstInvalid = form.querySelector('[aria-invalid="true"]');firstInvalid?.focus();return; }
    const name = `${$('#first-name').value.trim()} ${$('#last-name').value.trim()}`;
    const course = getCourse(branch.value);
    status.textContent = `Teşekkürler ${name}! ${course.name} için ${$('#package').value.toLocaleLowerCase('tr-TR')} üyelik tercihin form üzerinde doğrulandı. Bu bir demo olduğundan bilgiler kaydedilmedi veya gönderilmedi.`;
    status.hidden=false;form.reset();
  });
})();
