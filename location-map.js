const locationZoom = 10;
const mobileMapLayout = window.matchMedia('(max-width: 700px)');

function createAreaMap(container, center, zoom) {
  if (!window.maplibregl) return;

  const { Map: LibreMap, NavigationControl } = window.maplibregl;
  const background = getComputedStyle(container).backgroundColor;
  const localName = ['coalesce', ['get', 'name:ru'], ['get', 'name'], ''];
  const roadClass = ['get', 'class'];
  const mainRoads = ['match', roadClass, ['motorway', 'trunk', 'primary', 'secondary', 'tertiary'], true, false];
  const localRoads = ['match', roadClass, ['minor', 'service'], true, false];
  const majorPlaces = ['match', roadClass, ['city', 'town'], true, false];
  const localPlaces = ['match', roadClass, ['village', 'hamlet', 'suburb', 'neighbourhood'], true, false];

  function vectorLayer(layer, sourceLayer = layer.id) {
    return { ...layer, source: 'openmaptiles', 'source-layer': sourceLayer };
  }

  // Only geography needed for orientation is drawn. The style has no terrain,
  // hillshade, woodland, park, or other land-cover layers.
  const style = {
    version: 8,
    glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
    sources: {
      openmaptiles: { type: 'vector', url: 'https://tiles.openfreemap.org/planet' },
    },
    layers: [
      { id: 'background', type: 'background', paint: { 'background-color': background } },
      vectorLayer({ id: 'water', type: 'fill', paint: { 'fill-color': '#dcd5c9' } }),
      vectorLayer({
        id: 'waterway', type: 'line', minzoom: 8,
        paint: { 'line-color': '#d5cdc0', 'line-width': ['interpolate', ['linear'], ['zoom'], 8, .45, 15, 2] },
      }),
      vectorLayer({
        id: 'building', type: 'fill', minzoom: 14,
        paint: { 'fill-color': '#e5ded2', 'fill-outline-color': '#d7cfc2' },
      }),
      vectorLayer({
        id: 'local-roads', type: 'line', minzoom: 10, filter: localRoads,
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: { 'line-color': '#faf8f3', 'line-width': ['interpolate', ['linear'], ['zoom'], 10, .45, 14, 2.5, 18, 8] },
      }, 'transportation'),
      vectorLayer({
        id: 'main-road-outline', type: 'line', filter: mainRoads,
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: { 'line-color': '#cfc5b6', 'line-width': ['interpolate', ['linear'], ['zoom'], 7, .6, 10, 2.3, 14, 5, 18, 14] },
      }, 'transportation'),
      vectorLayer({
        id: 'main-roads', type: 'line', filter: mainRoads,
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: { 'line-color': '#fcfaf6', 'line-width': ['interpolate', ['linear'], ['zoom'], 7, .2, 10, 1.4, 14, 3.8, 18, 12] },
      }, 'transportation'),
      vectorLayer({
        id: 'regional-places', type: 'symbol', minzoom: 6, filter: majorPlaces,
        layout: { 'text-field': localName, 'text-font': ['Noto Sans Bold'], 'text-size': ['interpolate', ['linear'], ['zoom'], 6, 11, 12, 15] },
        paint: { 'text-color': '#51483d', 'text-halo-color': background, 'text-halo-width': 1.4 },
      }, 'place'),
      vectorLayer({
        id: 'local-places', type: 'symbol', minzoom: 9.5, filter: localPlaces,
        layout: { 'text-field': localName, 'text-font': ['Noto Sans Regular'], 'text-size': ['interpolate', ['linear'], ['zoom'], 9.5, 10, 14, 13] },
        paint: { 'text-color': '#685e52', 'text-halo-color': background, 'text-halo-width': 1.2 },
      }, 'place'),
      vectorLayer({
        id: 'street-names', type: 'symbol', minzoom: 13,
        layout: { 'symbol-placement': 'line', 'text-field': localName, 'text-font': ['Noto Sans Regular'], 'text-size': 11 },
        paint: { 'text-color': '#63594d', 'text-halo-color': background, 'text-halo-width': 1.2 },
      }, 'transportation_name'),
    ],
  };

  let map;
  try {
    map = new LibreMap({
      container,
      center,
      zoom,
      style,
      maxPitch: 0,
      dragRotate: false,
      touchPitch: false,
      scrollZoom: false,
      renderWorldCopies: false,
      locale: { 'NavigationControl.ZoomIn': 'Приблизить', 'NavigationControl.ZoomOut': 'Отдалить' },
    });
  } catch (error) {
    console.warn('Не удалось открыть встроенную карту:', error.message);
    return;
  }

  function updateMapGestures() {
    if (mobileMapLayout.matches) {
      map.dragPan.disable();
      map.touchZoomRotate.disable();
      map.doubleClickZoom.disable();
    } else {
      map.dragPan.enable();
      map.touchZoomRotate.enable();
      map.touchZoomRotate.disableRotation();
      map.doubleClickZoom.enable();
    }
  }

  updateMapGestures();
  mobileMapLayout.addEventListener('change', updateMapGestures);
  map.once('remove', () => mobileMapLayout.removeEventListener('change', updateMapGestures));
  map.addControl(new NavigationControl({ showCompass: false }), 'top-right');

  // The tabs can temporarily give the map a zero-size container.
  const observer = new ResizeObserver(() => {
    if (container.clientWidth) map.resize();
  });
  observer.observe(container);
  container.addEventListener('map-panel-shown', () => map.resize());

  map.on('idle', () => {
    if (container.classList.contains('is-ready')) return;
    if (map.queryRenderedFeatures({ layers: ['main-roads', 'regional-places', 'local-places'] }).length) {
      container.classList.add('is-ready');
      container.dispatchEvent(new Event('map-ready'));
    }
  });
  return map;
}

function addSettlementMarker(map, coordinates) {
  const marker = document.createElement('a');
  marker.href = '#contacts';
  marker.className = 'location-map-pin';
  const icon = document.createElement('img');
  icon.src = 'assets/imgGroup2.svg';
  icon.alt = 'А‑Первый. Адрес и контакты посёлка';
  marker.append(icon);
  new window.maplibregl.Marker({ element: marker, anchor: 'bottom' }).setLngLat(coordinates).addTo(map);
}

const infrastructureCategoryNames = {
  shop: 'Магазины',
  pharmacy: 'Аптеки',
  hospital: 'Медицина',
  kinder: 'Детские сады',
  school: 'Школы',
  zoo: 'Природа и парки',
  alpaca: 'Природа и парки',
  horse: 'Конные клубы',
  ski: 'Активный отдых',
  food: 'Рестораны',
  kart: 'Активный отдых',
};

function distanceToPoint(point) {
  const [lon1, lat1] = infrastructureLocation;
  const [lon2, lat2] = point.coordinates;
  const radians = value => value * Math.PI / 180;
  const x = radians(lon2 - lon1) * Math.cos(radians((lat1 + lat2) / 2));
  const y = radians(lat2 - lat1);
  const straightKm = Math.sqrt(x * x + y * y) * 6371;
  const roadKm = straightKm * 1.25;
  const minutes = Math.max(5, Math.round((roadKm / 35 * 60) / 5) * 5);
  return { km: roadKm < 10 ? roadKm.toFixed(1) : String(Math.round(roadKm)), minutes, distance: roadKm };
}

function infrastructurePointData() {
  return Object.values(infrastructurePoints).flat().map(point => ({
    ...point,
    ...distanceToPoint(point),
    group: point.category === 'zoo' || point.category === 'alpaca' || point.category === 'horse' || point.category === 'ski' || point.category === 'food' || point.category === 'kart' ? 'leisure' : 'social',
    categoryName: infrastructureCategoryNames[point.category],
  }));
}

let infrastructureFilter = 'all';
let updateInfrastructureMarkers = null;

function filteredInfrastructurePoints() {
  const points = infrastructurePointData();
  if (infrastructureFilter === 'nearest') return points.slice().sort((a, b) => a.distance - b.distance);
  if (infrastructureFilter === 'all') return points;
  return points.filter(point => point.group === infrastructureFilter);
}

function renderInfrastructureList() {
  const list = document.querySelector('.infrastructure-list');
  if (!list) return;
  const groups = new Map();
  for (const point of filteredInfrastructurePoints()) {
    if (!groups.has(point.categoryName)) groups.set(point.categoryName, []);
    groups.get(point.categoryName).push(point);
  }
  list.innerHTML = [...groups].map(([categoryName, points]) => `
    <li class="infrastructure-category"><h3>${categoryName}</h3></li>
    ${points.map(point => `
      <li class="infrastructure-point">
        <span class="infrastructure-point-icon" aria-hidden="true"><svg class="infrastructure-point-icon-svg" viewBox="0 0 24 24"><use href="assets/infrastructure-icons.svg#${point.category}"></use></svg></span>
        <span class="infrastructure-point-name">${point.name}</span>
        <span class="infrastructure-point-meta">${point.km} км | ${point.minutes} мин</span>
      </li>`).join('')}`).join('');
}

const infrastructureFilters = document.querySelector('.infrastructure-filters');
infrastructureFilters.addEventListener('click', event => {
  const button = event.target.closest('button[data-infra-filter]');
  if (!button || button.dataset.infraFilter === infrastructureFilter) return;
  infrastructureFilter = button.dataset.infraFilter;
  for (const item of infrastructureFilters.querySelectorAll('button')) {
    item.setAttribute('aria-pressed', String(item === button));
  }
  renderInfrastructureList();
  updateInfrastructureMarkers?.();
});
renderInfrastructureList();

function initializeInfrastructureMap(container) {
  const map = createAreaMap(container, infrastructureLocation, locationZoom + 1);
  if (!map) return;
  addSettlementMarker(map, infrastructureLocation);

  const { Marker, Popup } = window.maplibregl;
  let markers = [];
  let openPopup;
  const allPoints = infrastructurePointData();

  updateInfrastructureMarkers = () => {
    openPopup?.remove();
    markers.forEach(marker => marker.remove());
    const points = ['leisure', 'social'].includes(infrastructureFilter)
      ? allPoints.filter(point => point.group === infrastructureFilter)
      : allPoints;
    markers = points.map(point => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'infrastructure-pin';
      button.title = `${point.name}, ${point.km} км, около ${point.minutes} мин`;
      button.setAttribute('aria-label', button.title);
      const icon = document.createElement('img');
      icon.src = `assets/infra-${point.category}.webp`;
      icon.alt = '';
      button.append(icon);

      const popup = new Popup({ offset: 19, maxWidth: '235px', focusAfterOpen: false }).setText(`${point.name} · ${point.km} км · ≈ ${point.minutes} мин`);
      popup.on('open', () => {
        openPopup?.remove();
        openPopup = popup;
      });
      popup.on('close', () => {
        if (openPopup === popup) openPopup = null;
      });

      return new Marker({ element: button })
        .setLngLat(point.coordinates)
        .setPopup(popup)
        .addTo(map);
    });
  };
  updateInfrastructureMarkers();
}

const settlement = [37.298805, 56.150459];
const locationMap = createAreaMap(document.querySelector('#location-map-widget'), settlement, locationZoom);
if (locationMap) addSettlementMarker(locationMap, settlement);

const infrastructureContainer = document.querySelector('#infrastructure-map-widget');
const infrastructureObserver = new ResizeObserver(() => {
  if (!infrastructureContainer.clientWidth) return;
  infrastructureObserver.disconnect();
  initializeInfrastructureMap(infrastructureContainer);
});
infrastructureObserver.observe(infrastructureContainer);
