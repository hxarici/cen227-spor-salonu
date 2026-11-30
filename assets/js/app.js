'use strict';
const data = window.GYM_DATA;
const $ = (selector, root = document) => root.querySelector(selector);
const getCourse = id => data.courses.find(c => c.id === id);
const getTrainer = id => data.trainers.find(t => t.id === id);
const create = (tag, className, text) => {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
};
const branchLink = id => `egitmen.html?brans=${encodeURIComponent(id)}`;
const applyLink = id => `uyelik.html?brans=${encodeURIComponent(id)}`;
const page = document.body.dataset.page;

// Ortak menü
const currentNav = $(`[data-nav="${page}"]`);
if (currentNav) { currentNav.classList.add('active'); currentNav.setAttribute('aria-current','page'); }
const menu = $('.menu-toggle');
menu?.addEventListener('click', () => {
  const isOpen = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!isOpen));
  $('#primary-nav')?.classList.toggle('open', !isOpen);
});

const params = new URLSearchParams(window.location.search);
const requestedBranch = params.get('brans');

function sortedSchedule() {
  return [...data.schedule].sort((a, b) => a.day - b.day || a.time.localeCompare(b.time));
}
