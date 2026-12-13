const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
$('#year').textContent = new Date().getFullYear();

const menu = $('.menu');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
}
menu.onclick = () => setMenu(menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('.bar')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
matchMedia('(min-width:1001px)').onchange = () => setMenu(false);

const tours = all('.tour');
const more = $('#more');
const filters = all('.filters button');
function filterTours(selected, expanded = false) {
  filters.forEach(filter => filter.setAttribute('aria-pressed', String(selected === filter)));
  const showAll = selected === filters[0];
  tours.forEach((tour, index) => {
    tour.hidden = showAll ? (!expanded && index >= 3) : tour.dataset.category !== selected.textContent;
  });
  more.hidden = !showAll || expanded;
}
filters.forEach(button => button.onclick = () => filterTours(button));
more.onclick = () => {
  filterTours(filters[0], true);
  tours[3].querySelector('button').focus();
};
filterTours(filters[0]);

// Use native dialogs for focus management and Escape handling.
all('dialog').forEach(dialog => {
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
});

const trip = $('#trip');
const choice = $('#choice');
const guests = $('#guests');
const date = $('#date');
const price = $('#price');
const selectedTour = () => tours[choice.selectedIndex - 1];
function rate(tour, count) {
  const prices = tour.dataset.rates.split(',').map(Number);
  return prices[count >= 5 ? 3 : count >= 3 ? 2 : count - 1];
}
function updatePrice() {
  const tour = selectedTour();
  const count = guests.valueAsNumber;
  if (!tour || !guests.validity.valid) {
    price.textContent = '';
    return;
  }
  const each = rate(tour, count);
  price.textContent = '$' + each + ' each · $' + each * count + ' total (USD)';
}
function updateTour() {
  const tour = selectedTour();
  $('.trip-photo').src = tour ? tour.querySelector('img').src : 'assets/tours/landscape.webp';
  $('#trip-name').textContent = tour ? tour.querySelector('.tour-title').textContent : 'Plan your trip';
  const desc = $('#description');
  desc.replaceChildren();
  if (tour) desc.append(tour.querySelector('template').content.cloneNode(true));
  updatePrice();
}
function plan(index) {
  const now = new Date();
  date.min = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  choice.selectedIndex = index + 1;
  updateTour();
  trip.showModal();
  trip.scrollTop = 0;
}
tours.forEach((tour, index) => {
  choice.add(new Option(tour.querySelector('.tour-title').textContent, tour.dataset.name));
  tour.querySelector('button').onclick = () => plan(index);
});
all('.plan').forEach(link => link.onclick = event => {
  event.preventDefault();
  plan(-1);
});
choice.onchange = updateTour;
guests.oninput = updatePrice;
$('#trip form').onsubmit = event => {
  event.preventDefault();
  if (!guests.reportValidity() || !date.reportValidity()) return;
  const count = guests.valueAsNumber;
  const request = choice.value ? 'I’m interested in ' + choice.value + '.' : 'Could you help me choose a tour in the Usambara Mountains?';
  const message = ['Hello Mahanyu!', request, 'Guests: ' + count, 'Start date: ' + (date.value || 'Flexible'),
    price.textContent, 'Could you confirm availability and the price?'].filter(Boolean).join('\n');
  const body = encodeURIComponent(message);
  if (event.submitter?.value === 'mail') {
    location.href = 'mailto:mahanyu113@gmail.com?subject=' + encodeURIComponent(choice.value || 'Usambara tour enquiry') + '&body=' + body;
  } else {
    window.open('https://wa.me/255784000483?text=' + body, '_blank', 'noopener');
  }
};

const viewer = $('#viewer');
const links = all('.photos a');
let current = 0;
function view(index) {
  current = (index + links.length) % links.length;
  const link = links[current];
  $('#viewer img').src = link.href;
  $('#caption').textContent = link.querySelector('img').alt;
  if (!viewer.open) viewer.showModal();
}
links.forEach((link, index) => link.onclick = event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  view(index);
});
$('.spot').onclick = () => view(2);
$('.next').onclick = () => view(current + 1);
$('.prev').onclick = () => view(current - 1);
viewer.onkeydown = event => {
  if (event.key === 'ArrowRight') view(current + 1);
  if (event.key === 'ArrowLeft') view(current - 1);
};
