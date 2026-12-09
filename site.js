const houses = [
  {
    model: 127,
    photos: [127, 128, 129],
    rooms: [1, 3, 2],
    oldPrice: '19 100 000',
    price: '17 900 000',
    features: [
      'Просторная кухня-гостиная',
      'Второй свет в гостиной с высотой потолка 6,5 м',
      '3 спальни и 2 санузла',
      'Мастер-спальня с гардеробной и ванной',
      'Бойлерная',
    ],
  },
  {
    model: 133,
    photos: [133, 134, 135],
    rooms: [1, 3, 2],
    oldPrice: '19 800 000',
    price: '19 400 000',
    features: [
      'Просторная кухня-гостиная',
      '3 спальни, 2 санузла, 2 гардеробные',
      'Мастер-спальня с гардеробной и ванной',
      'Просторная входная группа',
      'Бойлерная',
    ],
  },
  {
    model: 135,
    photos: [136, 137, 138],
    rooms: [1, 3, 2],
    oldPrice: '20 200 000',
    price: '19 700 000',
    features: [
      'Просторная кухня-гостиная 40 м²',
      'Второй свет в гостиной с высотой потолка 6,5 м',
      '3 спальни и 2 санузла',
      'Мастер-спальня с гардеробной и ванной',
      'Котельная-постирочная',
    ],
  },
  {
    model: 160,
    photos: [150, 151, 152],
    terrace: true,
    rooms: [2, 4, 3],
    oldPrice: '21 000 000',
    price: '19 900 000',
    features: [
      'Просторная кухня-гостиная 31 м²',
      '4 спальни и 3 санузла',
      'Мастер-спальня с гардеробной и ванной',
      'Гардеробная с окном 12,6 м²',
      'Котельная-постирочная',
      'Балкон',
      'Терраса с выходом во двор',
    ],
  },
  {
    model: 180,
    photos: [180, 181, 182],
    terrace: true,
    rooms: [2, 3, 3],
    oldPrice: '24 100 000',
    price: '23 900 000',
    features: [
      'Просторная кухня-гостиная 37,67 м²',
      'Второй свет с окном высотой 6 м',
      '3 спальни, кабинет и 3 санузла',
      'Мастер-спальня с гардеробом и ванной',
      'Котельная-постирочная и кладовая',
      'Балкон',
      'Терраса с выходом во двор',
    ],
  },
];

const viewing = 'Записаться на онлайн-показ';
const siteVisit = 'Записаться на просмотр';
const houseSelection = 'Подобрать дом';
const houseSelectionTitle = 'Подобрать дом в коттеджном посёлке А‑Первый';
const presentation = 'Получить презентацию с планировкой';
const photoViews = ['Фасад и вход', 'Боковой вид', 'Вид с участка'];
const featureIcons = [
  '<img src="assets/imgLayer13.svg" alt="">',
  '<img src="assets/imgFrame2087326555.svg" alt="">',
  '<img src="assets/imgLayer14.svg" alt="">',
  '<img src="assets/imgGroup3.svg" alt=""><img class="lot-inner" src="assets/imgGroup4.svg" alt="">',
];

function renderHouse(house, preview = false) {
  const { model, photos, rooms: [floors, bedrooms, bathrooms], features, terrace } = house;
  const stats = [
    [floors, floors === 1 ? 'этаж' : 'этажа'],
    [bedrooms, 'спальни'],
    [bathrooms, 'санузла'],
    [7, 'соток'],
  ];
  const contact = `data-contact="${viewing}" data-house="Дом ${model}"`;

  return `
    <article class="house-card${preview ? ' house-preview' : ''}" ${preview ? 'inert' : ''} aria-label="Дом ${model}">
      <div class="house-gallery">
        <div class="house-photos" role="group" aria-label="Фотографии дома ${model}">
        ${photos.map((photo, index) => `
          <div class="house-photo">
            <img src="assets/imgImage${photo}.${photo >= 133 && photo <= 135 ? 'webp' : 'png'}" alt="${photoViews[index]}" ${model <= 133 ? '' : 'loading="lazy"'} decoding="async">
            <button type="button" ${contact} aria-label="${viewing} дома ${model}. ${photoViews[index]}"></button>
          </div>`).join('')}
        </div>
        <div class="house-photo-dots" role="group" aria-label="Выбрать фотографию дома ${model}">
          ${photos.map((_, index) => `<button type="button" aria-label="Фото ${index + 1}" aria-current="${index === 0}"></button>`).join('')}
        </div>
      </div>
      <div class="house-info">
        <h3>Дом ${model} м²</h3>
        <div class="house-stats">
          ${stats.map(([value, name], index) => `
            <div class="stat"><span class="stat-icon">${featureIcons[index]}</span>
              <span class="stat-value"><b>${value}</b> ${name}</span>
            </div>`).join('')}
        </div>
        <ul class="house-features">
          ${features.map(feature => `<li>${feature}</li>`).join('')}
        </ul>
        ${terrace ? '<p class="house-sticker">Дополнительная терраса</p>' : ''}
        <div class="house-bottom">
          <dl class="house-meta"><dt>Площадь</dt><dd>${model} <span>кв.м</span></dd></dl>
          <button type="button" class="visit visit-presentation" data-contact="${presentation}" data-house="Дом ${model}"><img src="assets/book.svg" alt="" width="46" height="36"><span>Скачать презентацию</span></button>
        </div>
      </div>
    </article>`;
}

const track = document.querySelector('.house-track');
const previous = document.querySelector('.house-prev');
const next = document.querySelector('.house-next');
const houseStatus = document.querySelector('#house-status');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const mobileHouses = window.matchMedia('all');

// The design shows a preview of the 133 m² house to the left of the first card.
track.innerHTML = renderHouse(houses[1], true) + houses.map(house => renderHouse(house)).join('');
const cards = [...track.children];
let current = 1;
let requestedCard = null;

function cardOffset() {
  const styles = getComputedStyle(track);
  return (parseFloat(styles.scrollPaddingInlineStart) - parseFloat(styles.scrollPaddingInlineEnd)) / 2;
}

function centerCard(index, behavior = 'instant') {
  if (mobileHouses.matches) return;
  const trackBounds = track.getBoundingClientRect();
  const cardBounds = cards[index].getBoundingClientRect();
  track.scrollTo({
    left: track.scrollLeft + cardBounds.left - trackBounds.left + (cardBounds.width - trackBounds.width) / 2 - cardOffset(),
    behavior,
  });
}

function selectCard(index) {
  if (index === 0) {
    index = 2;
    centerCard(index);
  }
  current = index;
  for (const [cardIndex, card] of cards.entries()) {
    card.classList.toggle('is-current', cardIndex === index);
    card.inert = cardIndex !== index;
  }
  const activeElement = document.activeElement;
  previous.hidden = index === 1;
  next.hidden = index === houses.length;
  if (activeElement === previous && previous.hidden) next.focus({ preventScroll: true });
  if (activeElement === next && next.hidden) previous.focus({ preventScroll: true });
  houseStatus.textContent = `Дом ${houses[index - 1].model}. ${index} из ${houses.length}.`;
}

function goToCard(index) {
  if (mobileHouses.matches) return;
  const target = Math.max(1, Math.min(houses.length, index));
  if (target === (requestedCard ?? current)) return;
  requestedCard = target;
  centerCard(target, reducedMotion.matches ? 'instant' : 'smooth');
}

function handleScrollEnd() {
  if (mobileHouses.matches) return;
  const center = track.getBoundingClientRect().left + track.clientWidth / 2 + cardOffset();
  const nearest = cards.reduce((best, card, index) => {
    const bounds = card.getBoundingClientRect();
    const distance = Math.abs(bounds.left + bounds.width / 2 - center);
    return distance < best.distance ? { index, distance } : best;
  }, { index: current, distance: Infinity });
  requestedCard = null;
  selectCard(nearest.index);
}

function updateHouseLayout() {
  requestedCard = null;
  if (mobileHouses.matches) {
    cards.forEach((card, index) => { card.inert = index === 0; });
    previous.hidden = true;
    next.hidden = true;
    houseStatus.textContent = '';
  } else {
    selectCard(current);
    centerCard(current);
  }
}

mobileHouses.addEventListener('change', updateHouseLayout);
updateHouseLayout();

const appearanceCards = cards.slice(1);
if (!reducedMotion.matches && 'IntersectionObserver' in window) {
  const houseAppearanceObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.remove('is-appearance-pending');
      entry.target.classList.add('is-appearance-visible');
      houseAppearanceObserver.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: .12 });

  for (const card of appearanceCards) {
    card.classList.add('is-appearance-pending');
    houseAppearanceObserver.observe(card);
  }

  reducedMotion.addEventListener('change', () => {
    if (!reducedMotion.matches) return;
    houseAppearanceObserver.disconnect();
    for (const card of appearanceCards) {
      card.classList.remove('is-appearance-pending');
      card.classList.add('is-appearance-visible');
    }
  });
}

for (const card of cards.slice(1)) {
  const photos = card.querySelector('.house-photos');
  const dots = [...card.querySelectorAll('.house-photo-dots button')];
  for (const [index, dot] of dots.entries()) {
    dot.addEventListener('click', () => photos.scrollTo({
      left: index * photos.clientWidth,
      behavior: reducedMotion.matches ? 'instant' : 'smooth',
    }));
  }
  photos.addEventListener('scroll', () => {
    if (!mobileHouses.matches || !photos.clientWidth) return;
    const active = Math.round(photos.scrollLeft / photos.clientWidth);
    dots.forEach((dot, index) => dot.setAttribute('aria-current', String(index === active)));
  }, { passive: true });
}
if ('onscrollend' in track) {
  track.addEventListener('scrollend', handleScrollEnd);
} else {
  let scrollTimer;
  track.addEventListener('scroll', () => {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(handleScrollEnd, 150);
  }, { passive: true });
}
previous.addEventListener('click', () => goToCard((requestedCard ?? current) - 1));
next.addEventListener('click', () => goToCard((requestedCard ?? current) + 1));
document.querySelector('.carousel').addEventListener('keydown', event => {
  if (mobileHouses.matches || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  goToCard((requestedCard ?? current) + (event.key === 'ArrowRight' ? 1 : -1));
});
window.addEventListener('resize', () => centerCard(requestedCard ?? current), { passive: true });

const tabs = [...document.querySelectorAll('.map-tabs button')];
const mobileMaps = window.matchMedia('(max-width: 700px)');
const plan = document.querySelector('#masterplan-map');
const planViewport = plan.querySelector('.masterplan-scroll');
const planPopup = document.querySelector('#plan-popup');
let finishMapTransition;

function mapSceneFocus(scene) {
  const bounds = scene.getBoundingClientRect();
  const marker = scene.querySelector('.location-map-pin, [data-plan-point="entry"]');
  const pin = marker?.getBoundingClientRect();
  const x = pin ? (pin.left + pin.width / 2 - bounds.left) / bounds.width : .5;
  const y = pin ? (pin.top + pin.height / 2 - bounds.top) / bounds.height : .5;
  const localX = bounds.width * Math.max(.08, Math.min(.92, x));
  const localY = bounds.height * Math.max(.08, Math.min(.92, y));
  return { x: bounds.left + localX, y: bounds.top + localY, origin: `${localX}px ${localY}px` };
}

function transitionMaps(previous, next, forward) {
  const outgoing = previous.querySelector('.map-scene');
  const incoming = next.querySelector('.map-scene');
  const widget = next.querySelector('.location-map-widget');
  const image = next.querySelector('.plan-image');
  const pendingAsset = widget && !widget.classList.contains('is-ready') ? widget : image && !image.complete ? image : null;
  const readyEvent = widget ? 'map-ready' : 'load';
  const animations = [];
  let timeout;
  let finished = false;

  function finish() {
    if (finished) return;
    finished = true;
    clearTimeout(timeout);
    pendingAsset?.removeEventListener(readyEvent, start);
    previous.hidden = true;
    previous.inert = false;
    next.classList.remove('is-map-entering', 'is-map-waiting');
    animations.forEach(animation => animation.cancel());
    if (finishMapTransition === finish) finishMapTransition = null;
  }

  function start() {
    clearTimeout(timeout);
    pendingAsset?.removeEventListener(readyEvent, start);
    if (reducedMotion.matches) {
      finish();
      return;
    }
    next.classList.remove('is-map-waiting');
    const from = mapSceneFocus(outgoing);
    const viewAt = (anchor, point, zoom) =>
      `translate(${point.x - anchor.x}px, ${point.y - anchor.y}px) scale(${zoom})`;

    if (next === plan) {
      const bounds = incoming.getBoundingClientRect();
      const center = { x: bounds.left + bounds.width / 2, y: bounds.top + bounds.height / 2 };
      const zoomed = viewAt(from, center, 2.4);
      const revealAt = .7;
      const options = { duration: 720, fill: 'both' };
      const easing = getComputedStyle(next).getPropertyValue('--ease-out').trim();
      const reveal = [
        { opacity: 0 },
        { opacity: 0, offset: revealAt, easing },
        { opacity: 1 },
      ];
      animations.push(
        outgoing.animate([
          { transform: 'translate(0px, 0px) scale(1)', transformOrigin: from.origin, easing: 'ease-in-out' },
          { transform: zoomed, transformOrigin: from.origin, offset: revealAt },
          { transform: zoomed, transformOrigin: from.origin },
        ], options),
        incoming.animate(reveal, options),
      );
      Promise.all(animations.map(animation => animation.finished)).then(finish, () => {});
      return;
    }

    const options = { duration: 640, fill: 'both' };
    const to = mapSceneFocus(incoming);
    const shared = { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 };
    const scale = previous === plan ? 1.65 : 2;
    const ratio = forward ? scale : 1 / scale;
    const halfway = Math.sqrt(ratio);

    // Both pins meet at the same screen point during the crossfade.
    animations.push(
      outgoing.animate([
        { transform: 'scale(1)', opacity: 1, transformOrigin: from.origin },
        { transform: viewAt(from, shared, halfway), opacity: 1, offset: .52 },
        { transform: viewAt(from, to, ratio), opacity: 0, transformOrigin: from.origin },
      ], options),
      incoming.animate([
        { transform: viewAt(to, from, 1 / ratio), opacity: 0, transformOrigin: to.origin },
        { opacity: 0, offset: .32 },
        { transform: viewAt(to, shared, halfway / ratio), opacity: .65, offset: .52 },
        { transform: 'scale(1)', opacity: 1, transformOrigin: to.origin },
      ], options),
    );
    Promise.all(animations.map(animation => animation.finished)).then(finish, () => {});
  }

  previous.inert = true;
  next.classList.add('is-map-entering');
  finishMapTransition = finish;
  if (pendingAsset) {
    next.classList.add('is-map-waiting');
    pendingAsset.addEventListener(readyEvent, start, { once: true });
    timeout = setTimeout(start, 650);
  } else {
    start();
  }
}

function showMap(tab, animate = false) {
  const previousTab = tabs.find(item => item.getAttribute('aria-selected') === 'true');
  if (tab === previousTab) return;
  finishMapTransition?.();
  const previous = previousTab && document.getElementById(previousTab.getAttribute('aria-controls'));
  const next = document.getElementById(tab.getAttribute('aria-controls'));
  const mapDetailsKey = tab.id.replace('-tab', '');
  for (const panel of document.querySelectorAll('[data-map-details]')) panel.hidden = panel.dataset.mapDetails !== mapDetailsKey;
  const canAnimate = animate && previous && !mobileMaps.matches && !reducedMotion.matches && typeof next.animate === 'function';
  for (const item of tabs) {
    const isActive = item === tab;
    item.setAttribute('aria-selected', String(isActive));
    item.tabIndex = isActive ? 0 : -1;
    const panel = document.getElementById(item.getAttribute('aria-controls'));
    panel.hidden = !isActive && !(canAnimate && panel === previous);
  }
  next.querySelector('.location-map-widget')?.dispatchEvent(new Event('map-panel-shown'));
  if (next !== plan) closePlanPopup();
  if (canAnimate) transitionMaps(previous, next, tabs.indexOf(tab) > tabs.indexOf(previousTab));
}

function showMapFromHash() {
  const tab = tabs.find(item => '#' + item.getAttribute('aria-controls') === location.hash);
  if (!tab || tab.getAttribute('aria-selected') === 'true') return;
  showMap(tab);
  document.getElementById(tab.getAttribute('aria-controls')).scrollIntoView();
}

const planDetails = {
  basketball: ['plan-basketball.jpg', 'Открытая площадка с кольцами для игры в баскетбол.'],
  security: ['plan-entry.jpg', 'Контрольно-пропускной пункт у въезда в посёлок.'],
  playground: ['plan-playground.jpg', 'Игровая площадка с горками и конструкциями для лазания.'],
  tennis: ['plan-tennis.jpg', 'Открытый теннисный корт с сеткой и разметкой.'],
  entry: ['plan-entry.jpg', 'Главный въезд и начало дороги к жилым участкам.'],
  yoga: ['plan-yoga.jpg', 'Терраса у воды для йоги и занятий на свежем воздухе.'],
  spa: ['plan-bath.jpg', 'Баня и купели на открытом воздухе рядом с озером.'],
};

const planLegendOrder = ['spa', 'security', 'playground', 'tennis', 'basketball', 'yoga', 'entry'];
const planLegendExtras = [
  ['cinema', 'Кинотеатр открытый'],
  ['coworking', 'Коворкинг'],
  ['workout', 'Воркаут зона'],
  ['barbecue', 'Мангальная зона'],
  ['clubhouse', 'Общий клубный дом'],
];
const pinnedLegend = planLegendOrder.map(key => {
  const pin = document.querySelector(`[data-plan-point="${key}"]`);
  return `<li><img src="assets/legend-${key}.svg" alt=""><span>${pin.getAttribute('aria-label')}</span></li>`;
});
const additionalLegend = planLegendExtras.map(([key, label]) =>
  `<li><img src="assets/legend-${key}.svg" alt=""><span>${label}</span></li>`);
document.querySelector('.plan-legend').innerHTML = [...pinnedLegend, ...additionalLegend].join('');

let activePlanPin;
let planPopupFrame;

function closePlanPopup(restoreFocus = false) {
  if (!activePlanPin) return;
  activePlanPin.setAttribute('aria-expanded', 'false');
  if (restoreFocus) activePlanPin.focus({ preventScroll: true });
  activePlanPin = null;
  planPopup.hidden = true;
}

function placePlanPopup() {
  if (!activePlanPin || plan.hidden) return;
  const bounds = planViewport.getBoundingClientRect();
  const pin = activePlanPin.getBoundingClientRect();
  const centerX = (pin.left + pin.right) / 2;
  const centerY = (pin.top + pin.bottom) / 2;
  if (centerX < bounds.left || centerX > bounds.right || centerY < bounds.top || centerY > bounds.bottom) {
    closePlanPopup();
    return;
  }

  const gap = 12;
  const width = planPopup.offsetWidth;
  const height = planPopup.offsetHeight;
  let x = pin.right + gap;
  let y = centerY - height / 2;
  if (x + width + gap > bounds.right) x = pin.left - gap - width;
  if (x < bounds.left + gap) {
    x = centerX - width / 2;
    y = pin.bottom + gap;
    if (y + height + gap > bounds.bottom) y = pin.top - gap - height;
  }
  planPopup.style.left = `${Math.max(gap, Math.min(x - bounds.left, bounds.width - width - gap))}px`;
  planPopup.style.top = `${Math.max(gap, Math.min(y - bounds.top, bounds.height - height - gap))}px`;
}

function queuePlanPopupLayout() {
  if (!activePlanPin || planPopupFrame) return;
  planPopupFrame = requestAnimationFrame(() => {
    planPopupFrame = null;
    placePlanPopup();
  });
}

window.addEventListener('resize', queuePlanPopupLayout, { passive: true });
planPopup.querySelector('.plan-popup-close').addEventListener('click', () => closePlanPopup(true));
plan.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || !activePlanPin) return;
  event.preventDefault();
  closePlanPopup(true);
});

planViewport.addEventListener('click', event => {
  const pin = event.target.closest('[data-plan-point]');
  if (!pin || pin === activePlanPin) {
    closePlanPopup();
    return;
  }
  closePlanPopup();
  const [image, description] = planDetails[pin.dataset.planPoint];
  planPopup.querySelector('.plan-popup-image').src = `assets/${image}`;
  planPopup.querySelector('h3').textContent = pin.getAttribute('aria-label');
  planPopup.querySelector('p').textContent = description;
  activePlanPin = pin;
  pin.setAttribute('aria-expanded', 'true');
  planPopup.hidden = false;
  placePlanPopup();
  if (event.detail === 0 && !planPopup.hidden) {
    planPopup.querySelector('.plan-popup-close').focus({ preventScroll: true });
  }
});

showMapFromHash();
window.addEventListener('hashchange', showMapFromHash);
for (const tab of tabs) tab.addEventListener('click', event => showMap(tab, event.detail > 0));
document.querySelector('.map-tabs').addEventListener('keydown', event => {
  const currentIndex = tabs.indexOf(document.activeElement);
  const target = {
    ArrowLeft: (currentIndex + tabs.length - 1) % tabs.length,
    ArrowRight: (currentIndex + 1) % tabs.length,
    Home: 0,
    End: tabs.length - 1,
  }[event.key];
  if (target === undefined) return;
  event.preventDefault();
  showMap(tabs[target]);
  tabs[target].focus();
});

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.replace('is-pending', 'is-revealed');
      revealObserver.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -14% 0px', threshold: .12 });

  for (const element of document.querySelectorAll('[data-scroll-reveal]')) {
    element.classList.add('is-pending');
    revealObserver.observe(element);
  }
}

const videoDialog = document.querySelector('.video-dialog');
const video = videoDialog.querySelector('video');
document.querySelector('.hero-tour-button').addEventListener('click', () => {
  videoDialog.showModal();
  video.play().catch(() => {});
});
videoDialog.addEventListener('close', () => {
  video.pause();
  video.currentTime = 0;
});
videoDialog.addEventListener('click', event => {
  if (event.target !== videoDialog) return;
  const bounds = videoDialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) videoDialog.close();
});

const contactDialog = document.querySelector('.contact-dialog');
const contactHouse = document.querySelector('.contact-house');
const contactCall = document.querySelector('.contact-call');
const bookingForm = document.querySelector('.booking-form');
const bookingName = bookingForm.elements.name;
const bookingPhone = bookingForm.elements.phone;
const bookingConsent = bookingForm.elements.consent;
const bookingDate = bookingForm.elements.date;
const bookingTime = bookingForm.elements.time;
const bookingLink = document.querySelector('.booking-whatsapp');
const whatsappUrl = document.querySelector('.socials a[aria-label="WhatsApp"]').href;
const localNow = new Date();
localNow.setMinutes(localNow.getMinutes() - localNow.getTimezoneOffset());
const today = localNow.toISOString().slice(0, 10);
bookingDate.min = today;

function showBookingError(field, message) {
  field.setAttribute('aria-invalid', String(Boolean(message)));
  document.getElementById(field.getAttribute('aria-describedby')).textContent = message;
}

function validateBookingField(field) {
  const value = field.value.trim();
  let error = '';
  if (field === bookingDate && !field.closest('[hidden]')) {
    if (!value) error = 'Выберите дату просмотра.';
    else if (value < today) error = 'Дата не может быть в прошлом.';
  } else if (field === bookingTime && !field.closest('[hidden]')) {
    if (!value) error = 'Выберите время просмотра.';
    else if (value < '09:00' || value > '20:00') error = 'Выберите время с 09:00 до 20:00.';
  }
  showBookingError(field, error);
  return error;
}

bookingForm.addEventListener('input', event => {
  if ([bookingName, bookingPhone, bookingConsent, bookingDate, bookingTime].includes(event.target)) {
    showBookingError(event.target === bookingConsent ? bookingConsent : event.target, '');
    bookingLink.hidden = true;
    bookingLink.removeAttribute('href');
  }
});
bookingForm.addEventListener('focusout', event => {
  if ([bookingDate, bookingTime].includes(event.target) && !event.target.closest('[hidden]')) {
    validateBookingField(event.target);
  }
});

bookingForm.addEventListener('submit', event => {
  event.preventDefault();
  const name = bookingName.value.trim();
  const phone = bookingPhone.value.trim();
  const digits = phone.replace(/\D/g, '');
  const nameError = /\p{L}/u.test(name) ? '' : 'Введите имя.';
  const phoneError = /^\+?[\d\s().-]+$/.test(phone) && digits.length >= 10 && digits.length <= 15
    ? ''
    : 'Введите номер телефона из 10–15 цифр.';
  const consentError = bookingConsent.checked ? '' : 'Подтвердите согласие на обработку персональных данных.';
  const dateError = bookingDate.closest('[hidden]') ? '' : validateBookingField(bookingDate);
  const timeError = bookingTime.closest('[hidden]') ? '' : validateBookingField(bookingTime);
  showBookingError(bookingName, nameError);
  showBookingError(bookingPhone, phoneError);
  showBookingError(bookingConsent, consentError);

  if (nameError || phoneError || consentError || dateError || timeError) {
    (nameError ? bookingName : phoneError ? bookingPhone : consentError ? bookingConsent : dateError ? bookingDate : bookingTime).focus();
    return;
  }

  const message = new URL(whatsappUrl);
  const contactTitle = contactDialog.querySelector('#contact-title').textContent;
  const contactMessages = {
    [presentation]: 'Здравствуйте! Хочу получить презентацию.',
    [viewing]: 'Здравствуйте! Хочу записаться на онлайн-показ.',
    [siteVisit]: 'Здравствуйте! Хочу записаться на просмотр.',
    [houseSelection]: 'Здравствуйте! Хочу подобрать дом.',
    [houseSelectionTitle]: 'Здравствуйте! Хочу подобрать дом.',
  };
  const messageLines = [
    contactMessages[contactTitle],
    contactHouse.textContent,
    `Имя: ${name}`,
    `Телефон: ${phone}`,
  ];
  if (!bookingDate.closest('[hidden]')) {
    messageLines.push(
      `Дата просмотра: ${new Date(`${bookingDate.value}T00:00:00`).toLocaleDateString('ru-RU')}`,
      `Время просмотра: ${bookingTime.value}`
    );
  }
  message.searchParams.set('text', messageLines.filter(Boolean).join('\n'));
  bookingLink.href = message.href;
  window.open(message.href, '_blank', 'noopener');
  window.location.assign('thanks.html');
});

document.addEventListener('click', event => {
  const trigger = event.target.closest('[data-contact]');
  if (!trigger) return;
  document.querySelector('#contact-title').textContent =
    trigger.dataset.contact === houseSelection ? houseSelectionTitle : trigger.dataset.contact;
  contactHouse.textContent = trigger.dataset.house ?? '';
  contactHouse.hidden = !trigger.dataset.house;
  const isBooking = [viewing, houseSelection, presentation, siteVisit].includes(trigger.dataset.contact);
  const isViewing = [viewing, siteVisit].includes(trigger.dataset.contact);
  contactCall.hidden = isBooking;
  bookingForm.hidden = !isBooking;
  bookingForm.reset();
  contactDialog.querySelectorAll('.booking-date, .booking-time').forEach(field => { field.hidden = !isViewing; });
  bookingDate.required = isViewing;
  bookingTime.required = isViewing;
  showBookingError(bookingName, '');
  showBookingError(bookingPhone, '');
  showBookingError(bookingConsent, '');
  showBookingError(bookingDate, '');
  showBookingError(bookingTime, '');
  bookingLink.hidden = true;
  bookingLink.removeAttribute('href');
  contactDialog.showModal();
  if (isBooking) bookingName.focus();
});

contactDialog.addEventListener('click', event => {
  if (event.target !== contactDialog) return;
  const bounds = contactDialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) contactDialog.close();
});

// Анимация цифр в статистике hero: числа выкатываются от 0 к целевым значениям
(() => {
  if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
  const easeOut = t => 1 - Math.pow(1 - t, 3);
  const formatLike = (target, current) => {
    const m = target.match(/^(\d+)([.,])(\d+)$/);
    if (!m) return String(Math.round(current));
    const [, , sep, fracPart] = m;
    return current.toFixed(fracPart.length).replace('.', sep);
  };
  document.querySelectorAll('.hero-stat-value').forEach((valueEl, statIndex) => {
    const targets = [];
    valueEl.childNodes.forEach(node => {
      if (node.nodeType !== Node.TEXT_NODE || !/\d/.test(node.textContent)) return;
      const original = node.textContent;
      const parts = original.split(/(\d+(?:[.,]\d+)?)/).filter(Boolean);
      const numbers = original.match(/\d+(?:[.,]\d+)?/g) || [];
      targets.push({ node, parts, numbers: numbers.map(n => parseFloat(n.replace(',', '.'))) });
      node.textContent = parts.map(p => /^\d/.test(p) ? '0' : p).join('');
    });
    if (!targets.length) return;
    const delay = 950 + statIndex * 80;
    const duration = 1200;
    let start;
    const step = now => {
      if (start === undefined) start = now;
      const elapsed = now - start - delay;
      const t = Math.min(Math.max(elapsed / duration, 0), 1);
      targets.forEach(({ node, parts, numbers }) => {
        let i = 0;
        node.textContent = parts.map(p => {
          if (!/^\d/.test(p)) return p;
          const target = numbers[i++];
          return formatLike(p, target * easeOut(t));
        }).join('');
      });
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
})();
