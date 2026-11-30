'use strict';

(function initTrainer() {
  const selector = $('#trainer-selector'), detail = $('#trainer-detail');
  if (!selector || !detail) return;
  function render(id) {
    const course = getCourse(id), trainer = course && getTrainer(course.trainerId);
    if (!course || !trainer) return;
    selector.querySelectorAll('button').forEach(b => { const active = b.dataset.branch === id; b.classList.toggle('selected',active); b.setAttribute('aria-pressed',String(active)); });
    detail.replaceChildren();
    const top = create('div','profile-top');
    const avatar = create('img', 'profile-avatar');
    avatar.src = trainer.image;
    avatar.alt = trainer.name;
    const head = create('div','profile-summary');
    head.append(create('span','kicker',course.name.toLocaleUpperCase('tr-TR')+' / EĞİTMEN'), create('h2',null,trainer.name),create('p','profile-role',trainer.title));
    top.append(avatar,head);
    const stats = create('div','profile-stats');
    for (const [main,label] of [[String(trainer.experience)+' yıl','DENEYİM'],[course.name,'BRANŞ'],[`${course.duration} dk`,'DERS SÜRESİ']]) {
      const stat = create('div');stat.append(create('strong',null,main),create('small',null,label));stats.append(stat);
    }
    const body = create('div','profile-body');
    body.append(create('h3',null,'EĞİTMEN HAKKINDA'),create('p',null,trainer.bio),create('h3',null,'UZMANLIK ALANI'),create('p',null,trainer.specialty));
    const related = data.courses.filter(item => item.trainerId === trainer.id);
    body.append(create('h3', null, 'BRANŞLAR VE DERSLER'), create('p', null, related.map(item => item.name).join(', ')));
    const classes = create('ul', 'session-list');
    for (const entry of sortedSchedule().filter(item => item.trainerId === trainer.id)) {
      const label = [data.days[entry.day], entry.time + ' – ' + entry.endTime, getCourse(entry.courseId).name, entry.room];
      classes.append(create('li', null, label.join(' · ')));
    }
    body.append(classes);
    const actions = create('div','profile-actions');
    const apply = create('a','button button-primary','Bu branşa başvur ↗'); apply.href = applyLink(course.id);
    const schedule = create('a','button button-outline','Programı gör →');schedule.href = 'program.html?brans='+encodeURIComponent(course.id);
    actions.append(apply,schedule);detail.append(top,stats,body,actions);
    
  }
  for (const course of data.courses) {
    const button = create('button','',course.name+' →'); button.type='button';button.dataset.branch=course.id;
    button.addEventListener('click', () => { window.location.href = branchLink(course.id); });selector.append(button);
  }
  if (requestedBranch === null || getCourse(requestedBranch)) {
    render(requestedBranch ?? data.courses[0].id);
  } else {
    detail.append(create('h2', null, 'Branş bulunamadı'), create('p', null, 'Listeden bir branş seçerek eğitmenini görüntüleyebilirsin.'));
  }
})();
