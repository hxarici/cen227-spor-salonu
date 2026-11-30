'use strict';

// Eğitmen Profili sayfası (Sorumlu: Şükrü Yeniçıktı)
// ?brans=yoga veya ?egitmen=ayse parametresiyle açılır. Parametre yoksa ilk branş gösterilir.
(function initTrainer() {
  const selector = $('#trainer-selector'), detail = $('#trainer-detail');
  if (!selector || !detail) return;

  const announcer = $('#trainer-announcer');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const userReviews = {}; // Bu oturumda eklenen yorumlar (sayfa yenilenince silinir, sunucuya gitmez)
  const timeToMinutes = time => { const [h, m] = time.split(':').map(Number); return h * 60 + m; };
  const sessionsOf = trainerId => sortedSchedule().filter(item => item.trainerId === trainerId);

  // Şu anki gün ve saate göre eğitmenin sıradaki seansını bulur (hafta biterse başa döner).
  function nextSession(sessions) {
    if (!sessions.length) return null;
    const now = new Date();
    const today = (now.getDay() + 6) % 7; // JS'de 0 = Pazar, data.js'de 0 = Pazartesi
    const minutes = now.getHours() * 60 + now.getMinutes();
    return sessions.find(s => s.day > today || (s.day === today && timeToMinutes(s.time) > minutes)) || sessions[0];
  }

  let sectionCount = 0;
  function section(title) {
    const wrap = create('section', 'profile-block');
    const heading = create('h3', null, title);
    heading.id = 'profile-section-' + (++sectionCount);
    wrap.setAttribute('aria-labelledby', heading.id);
    wrap.append(heading);
    return wrap;
  }

  // Yıldız gösterimi: görsel yıldızlar ekran okuyucudan gizlenir, yerine okunur metin verilir.
  function stars(rating, extraLabel = '') {
    const wrap = create('span', 'stars');
    wrap.setAttribute('role', 'img');
    const rounded = Math.round(rating);
    wrap.setAttribute('aria-label', `5 üzerinden ${rating.toLocaleString('tr-TR', { maximumFractionDigits: 1 })} yıldız${extraLabel}`);
    for (let i = 1; i <= 5; i++) {
      const star = create('span', i <= rounded ? 'star is-on' : 'star', '★');
      star.setAttribute('aria-hidden', 'true');
      wrap.append(star);
    }
    return wrap;
  }

  const reviewsOf = trainer => [...(userReviews[trainer.id] || []), ...(trainer.reviews || [])];
  const averageOf = reviews => reviews.length ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : 0;

  // Dış bağlantı: yeni sekmede açılır ve bunu ekran okuyucuya da söyler.
  function externalLink(className, text, href) {
    const a = create('a', className, text);
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.append(create('span', 'sr-only', ' (yeni sekmede açılır)'));
    return a;
  }

  // Branş seçici: her eğitmen için küçük fotoğraflı kart
  for (const course of data.courses) {
    const trainer = getTrainer(course.trainerId);
    const button = create('button', 'trainer-pick');
    button.type = 'button';
    button.dataset.branch = course.id;
    button.setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-controls', 'trainer-detail');
    const thumb = create('img', 'trainer-pick-photo');
    thumb.src = trainer?.image || course.image;
    thumb.alt = '';
    const text = create('span', 'trainer-pick-text');
    text.append(create('strong', null, trainer?.name || course.name), create('small', null, course.name));
    button.append(thumb, text);
    button.addEventListener('click', () => {
      // Sayfayı yeniden yüklemeden profili değiştir, adres çubuğunu da güncelle.
      history.pushState({ branch: course.id }, '', branchLink(course.id));
      render(course.id, true);
      if (window.matchMedia('(max-width: 700px)').matches) detail.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    });
    selector.append(button);
  }

  // Klavye: listede yukarı/aşağı (veya sol/sağ) ok, Home ve End tuşlarıyla gezinme
  selector.addEventListener('keydown', event => {
    const buttons = [...selector.querySelectorAll('button')];
    const index = buttons.indexOf(document.activeElement);
    if (index === -1) return;
    const moves = { ArrowDown: index + 1, ArrowRight: index + 1, ArrowUp: index - 1, ArrowLeft: index - 1, Home: 0, End: buttons.length - 1 };
    if (!(event.key in moves)) return;
    event.preventDefault();
    buttons[(moves[event.key] + buttons.length) % buttons.length].focus();
  });

  function markSelected(id) {
    selector.querySelectorAll('button').forEach(b => {
      const active = b.dataset.branch === id;
      b.classList.toggle('selected', active);
      b.setAttribute('aria-pressed', String(active));
    });
  }

  function render(id, announce = false) {
    const course = getCourse(id), trainer = course && getTrainer(course.trainerId);
    if (!course || !trainer) return renderNotFound();
    markSelected(id);
    document.title = `${trainer.name} · ${course.name} | PulseFit`;
    detail.replaceChildren();
    sectionCount = 0;
    if (announce && announcer) announcer.textContent = `${trainer.name}, ${course.name} eğitmeni profili açıldı.`;

    const sessions = sessionsOf(trainer.id);
    const upcoming = nextSession(sessions);
    const related = data.courses.filter(item => item.trainerId === trainer.id);

    // Üst bölüm: fotoğraf, isim, unvan, etiketler, alıntı
    const top = create('div', 'profile-top');
    const photo = create('div', 'profile-photo');
    const avatar = create('img', 'profile-avatar');
    avatar.src = trainer.image;
    avatar.alt = `${trainer.name}, ${course.name} eğitmeni`;
    photo.append(avatar, create('span', 'profile-badge', `${trainer.experience}+ YIL`));
    const head = create('div', 'profile-summary');
    head.append(
      create('span', 'kicker', course.name.toLocaleUpperCase('tr-TR') + ' / EĞİTMEN'),
      Object.assign(create('h2', null, trainer.name), { id: 'trainer-name' }),
      create('p', 'profile-role', `${trainer.title} · ${trainer.specialty}`)
    );
    const reviews = reviewsOf(trainer);
    if (reviews.length) {
      const rating = create('a', 'profile-rating');
      rating.href = '#trainer-reviews';
      const avg = averageOf(reviews);
      rating.append(stars(avg), create('strong', null, avg.toLocaleString('tr-TR', { maximumFractionDigits: 1 })), create('span', null, `(${reviews.length} üye yorumu)`));
      head.append(rating);
    }
    if (trainer.tags?.length) {
      const tags = create('ul', 'profile-tags');
      tags.setAttribute('aria-label', 'Odak alanları');
      trainer.tags.forEach(tag => tags.append(create('li', null, tag)));
      head.append(tags);
    }
    if (trainer.quote) head.append(create('blockquote', 'profile-quote', `“${trainer.quote}”`));
    head.append(buildContact(trainer, course));
    top.append(photo, head);

    // İstatistikler
    const stats = create('div', 'profile-stats');
    for (const [main, label] of [
      [`${trainer.experience} yıl`, 'DENEYİM'],
      [`${sessions.length} seans`, 'HAFTALIK DERS'],
      [`${course.duration} dk`, 'DERS SÜRESİ'],
      [course.level, 'SEVİYE']
    ]) {
      const stat = create('div');
      stat.append(create('strong', null, main), create('small', null, label));
      stats.append(stat);
    }

    // Gövde: hakkında, sertifikalar, branşlar, haftalık seanslar, deneme dersi
    const body = create('div', 'profile-body');
    const about = section('EĞİTMEN HAKKINDA');
    about.append(create('p', null, trainer.bio), create('p', null, course.description));

    const certs = section('SERTİFİKALAR');
    const certList = create('ul', 'cert-list');
    (trainer.certificates || []).forEach(c => certList.append(create('li', null, c)));
    if (!certList.children.length) certList.append(create('li', null, 'Sertifika bilgisi yakında eklenecek.'));
    certs.append(certList);

    const branches = section('VERDİĞİ BRANŞLAR');
    const branchList = create('div', 'branch-chips');
    related.forEach(item => branchList.append(create('span', 'branch-chip', `${item.name} · ${item.category}`)));
    branches.append(branchList);

    const weekly = section('HAFTALIK SEANSLAR');
    if (sessions.length) {
      const list = create('ul', 'session-cards');
      sessions.forEach(entry => {
        const item = create('li', 'session-card');
        const entryCourse = getCourse(entry.courseId);
        // Kartın tamamı tıklanabilir: haftalık programı bu branş ve gün ile açar.
        const link = create('a', 'session-link');
        link.href = `program.html?brans=${encodeURIComponent(entry.courseId)}&gun=${entry.day}#schedule-body`;
        link.setAttribute('aria-label', `${data.days[entry.day]} ${entry.time} – ${entry.endTime}, ${entryCourse.name}, ${entry.room}${entry === upcoming ? ', sıradaki ders' : ''}. Haftalık programda gör.`);
        link.append(
          create('span', 'session-day', data.days[entry.day]),
          create('strong', 'session-time', `${entry.time} – ${entry.endTime}`),
          create('span', 'session-info', `${entryCourse.name} · ${entry.room}`)
        );
        if (entry === upcoming) {
          item.classList.add('is-next');
          link.append(create('span', 'session-next', 'SIRADAKİ DERS'));
        }
        link.append(create('span', 'session-go', 'Programda gör →'));
        item.append(link);
        list.append(item);
      });
      list.setAttribute('aria-label', `${trainer.name} haftalık seansları`);
      weekly.append(list);
    } else {
      weekly.append(create('p', null, 'Bu eğitmenin bu hafta planlanmış seansı yok.'));
    }

    body.append(about, certs, branches, weekly, buildReviews(trainer), buildTrialForm(trainer, course, sessions, upcoming));

    // Sayfalar arası geçiş: aynı branşla forma ve programa
    const actions = create('div', 'profile-actions');
    const apply = create('a', 'button button-primary', 'Bu branşa başvur ↗');
    apply.href = applyLink(course.id);
    const schedule = create('a', 'button button-outline', 'Programı gör →');
    schedule.href = 'program.html?brans=' + encodeURIComponent(course.id);
    actions.append(apply, schedule);

    detail.append(top, stats, body, actions);
  }

  // İletişim ve sosyal medya bağlantıları
  function buildContact(trainer, course) {
    const wrap = create('div', 'profile-contact');
    if (!trainer.contact) return wrap;
    const mail = create('a', 'button button-primary button-sm', '✉ Eğitmene yaz');
    const subject = encodeURIComponent(`${course.name} dersi hakkında`);
    mail.href = `mailto:${trainer.contact.email}?subject=${subject}`;
    mail.setAttribute('aria-label', `${trainer.name} kişisine e-posta gönder`);
    wrap.append(mail);
    if (trainer.contact.instagram) {
      const insta = externalLink('button button-outline button-sm', `◎ @${trainer.contact.instagram}`, `https://www.instagram.com/${encodeURIComponent(trainer.contact.instagram)}/`);
      insta.setAttribute('aria-label', `${trainer.name} Instagram hesabı (yeni sekmede açılır)`);
      wrap.append(insta);
    }
    const call = create('a', 'button button-outline button-sm', '☏ Salonu ara');
    call.href = 'tel:+903220000000';
    call.setAttribute('aria-label', 'PulseFit resepsiyonunu ara: 0322 000 00 00');
    wrap.append(call);
    return wrap;
  }

  // Üye yorumları ve yıldız puanı (yeni yorum bu oturumda listeye eklenir)
  function buildReviews(trainer) {
    const box = section('ÜYE YORUMLARI');
    box.id = 'trainer-reviews';
    box.tabIndex = -1;
    const reviews = reviewsOf(trainer);
    const avg = averageOf(reviews);
    const summary = create('div', 'review-summary');
    summary.append(
      create('strong', 'review-score', reviews.length ? avg.toLocaleString('tr-TR', { maximumFractionDigits: 1 }) : '–'),
      stars(avg),
      create('span', null, `${reviews.length} yorum`)
    );
    const list = create('ul', 'review-list');
    reviews.forEach(r => {
      const li = create('li', 'review-card');
      const top = create('div', 'review-top');
      top.append(create('strong', null, r.name), stars(r.rating));
      li.append(top, create('p', null, r.text));
      if (r.mine) li.append(create('small', 'review-mine', 'Senin yorumun · sadece bu oturumda görünür'));
      list.append(li);
    });

    // Yorum formu
    const form = create('form', 'review-form');
    form.noValidate = true;
    form.setAttribute('aria-labelledby', box.querySelector('h3').id + '-form');
    const formTitle = create('h4', null, 'Yorum bırak');
    formTitle.id = box.querySelector('h3').id + '-form';
    const fieldset = create('fieldset', 'star-input');
    fieldset.append(create('legend', null, 'Puanın'));
    for (let i = 5; i >= 1; i--) {
      const input = create('input');
      input.type = 'radio'; input.name = 'review-rating'; input.value = String(i); input.id = 'review-star-' + i;
      const label = create('label');
      label.htmlFor = input.id;
      const icon = create('span', null, '★');
      icon.setAttribute('aria-hidden', 'true');
      label.append(icon, create('span', 'sr-only', `${i} yıldız`));
      fieldset.append(input, label);
    }
    const ratingError = create('span', 'error');
    ratingError.id = 'review-rating-error';
    ratingError.setAttribute('aria-live', 'polite');
    fieldset.setAttribute('aria-describedby', ratingError.id);

    const nameWrap = create('div', 'field');
    const nameLabel = create('label', null, 'Adın');
    nameLabel.htmlFor = 'review-name';
    const name = create('input');
    Object.assign(name, { id: 'review-name', type: 'text', autocomplete: 'given-name', placeholder: 'Örn. Deniz Y.' });
    name.setAttribute('aria-required', 'true');
    const nameError = create('span', 'error');
    nameError.id = 'review-name-error';
    name.setAttribute('aria-describedby', nameError.id);
    nameWrap.append(nameLabel, name, nameError);

    const textWrap = create('div', 'field');
    const textLabel = create('label', null, 'Yorumun');
    textLabel.htmlFor = 'review-text';
    const text = create('textarea');
    Object.assign(text, { id: 'review-text', rows: 3, maxLength: 240, placeholder: 'Ders deneyimini birkaç cümleyle anlat.' });
    text.setAttribute('aria-required', 'true');
    const textError = create('span', 'error');
    textError.id = 'review-text-error';
    text.setAttribute('aria-describedby', textError.id);
    textWrap.append(textLabel, text, textError);

    const submit = create('button', 'button button-outline', 'Yorumu ekle');
    submit.type = 'submit';
    form.append(formTitle, fieldset, ratingError, nameWrap, textWrap, submit);

    form.addEventListener('submit', event => {
      event.preventDefault();
      const chosen = form.querySelector('input[name="review-rating"]:checked');
      const nameValue = name.value.trim(), textValue = text.value.trim();
      ratingError.textContent = chosen ? '' : 'Bir puan seç.';
      nameError.textContent = nameValue.length >= 2 ? '' : 'Adını yaz.';
      textError.textContent = textValue.length >= 10 ? '' : 'Yorum en az 10 karakter olmalı.';
      name.setAttribute('aria-invalid', String(Boolean(nameError.textContent)));
      text.setAttribute('aria-invalid', String(Boolean(textError.textContent)));
      if (!chosen) return form.querySelector('input[name="review-rating"]').focus();
      if (nameError.textContent) return name.focus();
      if (textError.textContent) return text.focus();
      (userReviews[trainer.id] ||= []).unshift({ name: nameValue, rating: Number(chosen.value), text: textValue, mine: true });
      const course = data.courses.find(c => c.trainerId === trainer.id);
      render(course.id);
      if (announcer) announcer.textContent = 'Yorumun eklendi. Teşekkürler!';
      $('#trainer-reviews')?.focus();
    });

    box.append(summary, list, form);
    return box;
  }

  // Deneme dersi talebi: tarayıcıda doğrulanır, hiçbir yere gönderilmez.
  function buildTrialForm(trainer, course, sessions, upcoming) {
    const box = section('ÜCRETSİZ DENEME DERSİ');
    box.classList.add('trial-box');
    box.append(create('p', null, `${trainer.name} ile bir seans seç, ilk dersin ücretsiz olsun.`));
    if (!sessions.length) return box;

    const form = create('form', 'trial-form');
    form.noValidate = true;
    const field = (id, labelText, control) => {
      const wrap = create('div', 'field');
      const label = create('label', null, labelText);
      label.htmlFor = id;
      control.id = id;
      const error = create('span', 'error');
      error.id = id + '-error';
      error.setAttribute('aria-live', 'polite');
      control.setAttribute('aria-describedby', error.id);
      wrap.append(label, control, error);
      return wrap;
    };

    const name = create('input');
    name.type = 'text'; name.autocomplete = 'name'; name.placeholder = 'Örn. Deniz Yılmaz';
    const email = create('input');
    email.type = 'email'; email.autocomplete = 'email'; email.placeholder = 'ornek@example.com';
    const slot = create('select');
    sessions.forEach((s, i) => {
      const option = create('option', null, `${data.days[s.day]} ${s.time} – ${s.endTime} · ${s.room}`);
      option.value = String(i);
      slot.append(option);
    });
    const defaultSlot = String(sessions.indexOf(upcoming));
    slot.value = defaultSlot;

    name.setAttribute('aria-required', 'true');
    email.setAttribute('aria-required', 'true');
    const row = create('div', 'form-row');
    row.append(field('trial-name', 'Ad soyad', name), field('trial-email', 'E-posta', email));
    const submit = create('button', 'button button-primary', 'Deneme dersi iste');
    submit.type = 'submit';
    const status = create('p', 'form-status');
    status.hidden = true;
    status.setAttribute('role', 'status');
    form.append(row, field('trial-slot', 'Seans', slot), submit, status);

    const setError = (input, message) => {
      input.setAttribute('aria-invalid', String(Boolean(message)));
      form.querySelector('#' + input.id + '-error').textContent = message;
    };

    form.addEventListener('submit', event => {
      event.preventDefault();
      status.hidden = true;
      const nameValue = name.value.trim().replace(/\s+/g, ' ');
      const errors = [
        [name, nameValue.length < 3 || !nameValue.includes(' ') ? 'Adını ve soyadını yaz.' : ''],
        [email, /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim()) ? '' : 'Geçerli bir e-posta adresi yaz.']
      ];
      errors.forEach(([input, message]) => setError(input, message));
      const firstInvalid = errors.find(([, message]) => message);
      if (firstInvalid) { firstInvalid[0].focus(); return; }
      const chosen = sessions[Number(slot.value)];
      status.textContent = `Demo onayı: ${nameValue}, ${data.days[chosen.day]} ${chosen.time} ${course.name} dersi için deneme talebin alındı. Yer: ${chosen.room}, eğitmen: ${trainer.name}. (Veri hiçbir yere gönderilmedi.)`;
      status.hidden = false;
      form.reset();
      slot.value = defaultSlot;
    });

    box.append(form);
    return box;
  }

  function renderNotFound() {
    markSelected(null);
    document.title = 'Eğitmen bulunamadı | PulseFit';
    detail.replaceChildren();
    const box = create('div', 'profile-empty');
    const back = create('a', 'button button-outline', '← Dersler listesine dön');
    back.href = 'dersler.html#branslar';
    box.append(
      create('span', 'kicker', 'HATA / 404'),
      create('h2', null, 'Branş bulunamadı'),
      create('p', null, 'Aradığın branş veya eğitmen kayıtlı değil. Soldaki listeden bir eğitmen seçebilir ya da derslere dönebilirsin.'),
      back
    );
    detail.append(box);
  }

  // Adres parametresinden başlangıç branşını belirle
  function branchFromUrl() {
    const query = new URLSearchParams(window.location.search);
    const trainerParam = query.get('egitmen');
    if (trainerParam !== null) {
      const course = data.courses.find(c => c.trainerId === trainerParam);
      return course ? course.id : '';
    }
    const branch = query.get('brans');
    return branch === null ? data.courses[0].id : branch;
  }

  window.addEventListener('popstate', () => render(branchFromUrl()));
  render(branchFromUrl());
})();
