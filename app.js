const $ = (selector) => document.querySelector(selector);
const icons = {
  calendar: 'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM7 3v4m10-4v4M3 10h18M8 15h.1m4 0h.1m4 0h.1',
  phone: 'M4 3h4l2 5-3 2q2 5 7 7l2-3 5 2v4q0 2-4 1C9 19 5 15 3 7Q2 3 4 3Z',
  shield: 'M12 2q4 3 9 4 0 12-9 16Q3 18 3 6q5-1 9-4Zm-4 10 3 3 5-6',
  menu: 'M3 6h18M3 12h18M3 18h18',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
  pin: 'M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13ZM15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  mail: 'M2 5h20v14H2ZM2 6l10 8L22 6',
  chat: 'M4 17a10 10 0 1 1 4 4l-6 1ZM8 10h8m-8 4h5',
  abdomen: 'M5 2c0 5 2 6 0 11q-2 4-1 9M19 2c0 5-2 6 0 11q2 4 1 9M6 7q6 3 12 0M4 16q8 5 16 0M12 13v1',
  pelvis:
    'M9 10C4 9 5 4 2 5c-2 1 0 10 4 10l3-2m6-3c5-1 4-6 7-5 2 1 0 10-4 10l-3-2M9 10h6l-1 5-2 2-2-2ZM6 15c-3 6 4 8 6 2 2 6 9 4 6-2M9 3l1 7m5-7-1 7',
  baby: 'M4 10a8.3 8.3 0 0 1 16 0c3 0 3 5 0 5-2 8-14 8-16 0-3 0-3-5 0-5ZM12 4c-4 5 5 5 3 1M9 12h.1m6 0h.1m-5 4q2 2 4 0',
  thyroid: 'M11 10C6 4 1 2 2 9l2 9q2 5 7-3h2q5 8 7 3l2-9c1-7-4-5-9 1ZM10 3v5m4-5v5m-4 10v3m4-3v3',
  scope: 'M6 3H3v6a5 5 0 0 0 10 0V3h-3M8 14v2a5.5 5.5 0 0 0 11 0v-4m3-3a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  doctor: 'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M3 21q0-7 9-7t9 7M9 15l3 6 3-6',
};
function icon(key) {
  return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + icons[key] + '"/></svg>';
}
document.querySelectorAll('[data-icon]').forEach((el) => (el.innerHTML = icon(el.dataset.icon)));
document.querySelectorAll('[data-field]').forEach((el) => (el.textContent = clinic[el.dataset.field]));
document.title = clinic.name;
const words = clinic.name.split(' ');
$('#brand').textContent = words[0];
const accent = document.createElement('span');
accent.textContent = words.slice(-2).join(' ');
$('#heading').append(words.slice(0, -2).join(' ') + ' ', accent);
const digits = clinic.phone.replace(/\D/g, '');
const demo = clinic.demo || !/^[1-9]\d{7,14}$/.test(digits) || digits.endsWith('0000000000');
document.querySelectorAll('.demoOnly').forEach((el) => (el.hidden = !demo));
$('#demo').hidden = !(clinic.sampleContent || demo);
document.querySelectorAll('.call').forEach((el) => (el.href = 'tel:+' + digits));
$('#mail').href = 'mailto:' + clinic.email;
$('.map a').href = clinic.mapUrl;
$('.map iframe').src =
  'https://www.google.com/maps?q=' + encodeURIComponent(clinic.mapCoordinates) + '&t=k&z=18&output=embed';
const service = $('#service');
const note = $('#message');
let previousRequest = '';
function selectService(name) {
  service.value = name;
  const request = name ? 'I would like to book an appointment for ' + name + '.' : '';
  // Replace the generated sentence without discarding the patient's own notes.
  const extra = note.value.startsWith(previousRequest)
    ? note.value.slice(previousRequest.length).trimStart()
    : note.value;
  const draft = [request, extra].filter(Boolean).join('\n');
  note.value = draft.length <= note.maxLength ? draft : extra;
  previousRequest = request;
}
service.onchange = () => selectService(service.value);
for (const s of clinic.services) {
  const card = document.createElement('a');
  card.href = '#book';
  card.innerHTML = '<i>' + icon(s.icon) + '</i><h3></h3><span></span><b>Book visit →</b>';
  card.querySelector('h3').textContent = s.name;
  card.querySelector('span').textContent = s.description;
  card.onclick = () => selectService(s.name);
  $('#cards').append(card);
  $('#service').add(new Option(s.name, s.name));
}
for (const d of clinic.doctors) {
  const row = document.createElement('article');
  row.innerHTML = '<i>' + icon('doctor') + '</i><div><h3></h3><span></span></div>';
  row.querySelector('h3').textContent = d.name;
  row.querySelector('span').textContent = d.role;
  $('#doctors').append(row);
}
function menu(open) {
  $('#navigation').classList.toggle('open', open);
  $('#toggle').setAttribute('aria-expanded', open);
}
$('#toggle').onclick = () => menu(!$('#navigation').classList.contains('open'));
document.addEventListener('click', (e) => {
  if (!e.target.closest('#toggle')) menu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') menu(false);
});
function highlight() {
  let active = 'home';
  document.querySelectorAll('main section').forEach((s) => {
    if (s.getBoundingClientRect().top < innerHeight * 0.35) active = s.id;
  });
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) active = 'contact';
  document.querySelectorAll('nav a').forEach((a) => a.classList.toggle('active', a.hash === '#' + active));
}
highlight();
addEventListener('scroll', highlight, { passive: true });
const clinicClock = new Intl.DateTimeFormat('en-GB', {
  timeZone: clinic.timeZone,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});
function clinicNow() {
  const parts = Object.fromEntries(clinicClock.formatToParts(new Date()).map((p) => [p.type, p.value]));
  return { date: parts.year + '-' + parts.month + '-' + parts.day, time: parts.hour + ':' + parts.minute };
}
function formatTime(value) {
  const [hours, minutes] = value.split(':');
  const hour = Number(hours);
  return (hour % 12 || 12) + ':' + minutes + (hour < 12 ? ' AM' : ' PM');
}
const { open: opening, close: closing, tuesdayClose } = clinic.hours;
function hoursText(end) {
  return [opening, end].map((t) => formatTime(t).replace(':00 ', ' ')).join(' to ');
}
document
  .querySelectorAll('[data-hours]')
  .forEach((el) => (el.textContent = 'Wednesday to Monday, ' + hoursText(closing)));
document
  .querySelectorAll('[data-tuesday]')
  .forEach((el) => (el.textContent = 'Tuesday, ' + hoursText(tuesdayClose)));
const dateInput = $('#date');
const timeInput = $('#time');
dateInput.min = clinicNow().date;
dateInput.onfocus = () => (dateInput.min = clinicNow().date);
function checkAppointment() {
  const now = clinicNow();
  dateInput.min = now.date;
  const end = dateInput.valueAsDate?.getUTCDay() === 2 ? tuesdayClose : closing;
  const time = timeInput.value;
  let error = '';
  if (time && (time < opening || time > end)) {
    error = 'Choose a time within clinic hours (' + hoursText(end) + ' IST).';
  } else if (time && dateInput.value === now.date && time <= now.time) {
    error = 'Choose a future time or a later date (IST).';
  }
  timeInput.setCustomValidity(error);
}
dateInput.oninput = timeInput.oninput = () => timeInput.setCustomValidity('');
$('#phone').oninput = () => $('#phone').setCustomValidity('');
$('#request').onsubmit = (e) => {
  e.preventDefault();
  checkAppointment();
  const phone = $('#phone').value.trim();
  if (!/^\+?\d{7,15}$/.test(phone.replace(/[ ()-]/g, ''))) {
    $('#phone').setCustomValidity('Enter a phone number with 7 to 15 digits.');
  }
  if (!e.target.reportValidity()) return;
  const draft = note.value.trim();
  const hasRequest = previousRequest && draft.startsWith(previousRequest);
  const message = [
    'Hello ' + clinic.name + ',',
    hasRequest ? previousRequest : 'Service: ' + service.value,
    'Name: ' + $('#patient').value.trim(),
    'Phone: ' + phone,
    'Preferred date: ' + dateInput.value.split('-').reverse().join('-'),
    'Preferred time: ' + formatTime($('#time').value),
    hasRequest ? draft.slice(previousRequest.length).trim() : draft,
  ]
    .filter(Boolean)
    .join('\n');
  $('#preview').textContent = message;
  if (!demo) {
    $('#send').href = 'https://wa.me/' + digits + '?text=' + encodeURIComponent(message);
    $('#send').hidden = false;
  }
  $('dialog').showModal();
};
$('#edit').onclick = () => $('dialog').close();
