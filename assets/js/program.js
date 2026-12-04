'use strict';

(function initSchedule() {
  const body = $('#schedule-body'), day = $('#day-filter'), branch = $('#schedule-branch-filter');
  if (!body || !day || !branch) return;
  data.days.forEach((name,i)=>day.add(new Option(name,String(i))));
  data.courses.forEach(course=>branch.add(new Option(course.name,course.id)));
  if (getCourse(requestedBranch)) branch.value=requestedBranch;
    const requestedDay = params.get('gun');
  if (/^[0-6]$/.test(requestedDay)) day.value = requestedDay;
  const render = () => {
    const rows = sortedSchedule().filter(entry=>(day.value==='all'||String(entry.day)===day.value)&&(branch.value==='all'||entry.courseId===branch.value));
    body.replaceChildren(); $('#schedule-empty').hidden = rows.length>0;
    for (const entry of rows) {
      const course = getCourse(entry.courseId); if (!course) continue;
      const trainer = getTrainer(entry.trainerId);
      const tr = create('tr');
      const values = [data.days[entry.day],entry.time + ' – ' + entry.endTime,course.name,trainer.name,entry.room];
      values.forEach((v,i)=>{const td=create('td',i===2?'table-course':null,v);tr.append(td);});
      const td = create('td');const a = create('a','table-link','İncele ↗');a.href=branchLink(course.id);td.append(a);tr.append(td);body.append(tr);
    }
  };
  day.addEventListener('change',render);branch.addEventListener('change',render);
  $('#reset-filters')?.addEventListener('click',()=>{day.value='all';branch.value='all';render();});render();
})();
