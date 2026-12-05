'use strict';

(function initCourses() {
  const grid = $('#course-grid'), search = $('#course-search'), level = $('#level-filter');
  if (!grid || !search || !level) return;
  const levels = new Set(data.courses.map(course => course.level));
  for (const value of levels) {
    const label = value === 'Tüm seviyeler' ? 'Her seviyeye uygun' : value;
    level.add(new Option(label, value));
  }

  const render = () => {
    const term = search.value.trim().toLocaleLowerCase('tr-TR');
    const visible = data.courses.filter(course => {
      const trainer = getTrainer(course.trainerId);
      return (course.name + ' ' + (trainer?.name || '')).toLocaleLowerCase('tr-TR').includes(term) && (level.value === 'all' || level.value === course.level);
    });
    grid.replaceChildren();
    $('#course-count').textContent = String(visible.length).padStart(2,'0');
    $('#course-empty').hidden = visible.length > 0;
    visible.forEach((course) => {
      const trainer = getTrainer(course.trainerId);
      const card = create('article','course-card');
      const visual = create('img', 'course-photo');
      visual.src = course.image;
      visual.alt = '';
      visual.loading = 'lazy';
      const content = create('div','course-content');
      content.append(create('span','course-category',course.category),create('h3',null,course.name),create('p',null,course.description));
      const meta = create('dl', 'course-meta');
      for (const [label, value] of [['Süre', course.duration + ' dk'], ['Seviye', course.level]]) {
        const field = create('div');
        field.append(create('dt', null, label), create('dd', null, value));
        meta.append(field);
      }
      const bottom = create('div','course-bottom');
      const who = create('span','course-trainer',trainer?.name || 'Eğitmen bilgisi yok');
      const link = create('a','table-link','Eğitmeni incele');
      link.href = branchLink(course.id); link.setAttribute('aria-label',`${course.name} eğitmenini incele`);
      bottom.append(who,link); content.append(meta,bottom); card.append(visual,content); grid.append(card);
    });
  };
  search.addEventListener('input',render); level.addEventListener('change',render); render();
})();
