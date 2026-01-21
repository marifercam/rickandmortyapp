const url = 'https://rickandmortyapi.com/api/character/';
const container = document.querySelector('.container');
const btnSearch = document.getElementById('btnSearch');
const inputSearch = document.getElementById('inputSearch');

/* Traducciones */
const traducirGenero = (gender) => {
  switch(gender.toLowerCase()) {
    case 'male': return 'Masculino';
    case 'female': return 'Femenino';
    case 'genderless': return 'Sin género';
    case 'unknown': return 'Desconocido';
    default: return gender;
  }
};

const traducirEstado = (status) => {
  switch(status.toLowerCase()) {
    case 'alive': return 'Vivo';
    case 'dead': return 'Muerto';
    case 'unknown': return 'Desconocido';
    default: return status;
  }
};

const traducirUbicacion = (location) => {
  const mapaUbicaciones = {
    'Citadel of Ricks': 'Ciudadela de Ricks',
    'Earth (C-137)': 'Tierra (C-137)',
    'Earth (Replacement Dimension)': 'Tierra (Dimensión de reemplazo)',
    'Unknown': 'Desconocido',
    'Post-Apocalyptic Earth': 'Tierra post-apocalíptica',
    'Abadango': 'Abadango',
  };
  return mapaUbicaciones[location] || location;
};

/* Crear tarjeta */
const crearCard = ({id, name, image}) => {
  const div = document.createElement('div');
  div.className = 'card';
  div.innerHTML = `
    <h2>${name}</h2>
    <img src="${image}" alt="${name}">
    <button class="btn" data-id="${id}">Detalles</button>
    <div class="details"></div>
  `;
  return div;
};

/* Mostrar detalles dentro de la tarjeta */
const mostrarDetalles = async (card, id) => {
  const res = await fetch(url + id);
  const c = await res.json();

  const genderClass = c.gender.toLowerCase() === 'female' ? 'female' : 'male';

  const detailsDiv = card.querySelector('.details');
  detailsDiv.innerHTML = `
    <p><strong class="${genderClass}">Nombre:</strong> ${c.name}</p>
    <p><strong>Género:</strong> ${traducirGenero(c.gender)}</p>
    <p><strong>Estado:</strong> ${traducirEstado(c.status)}</p>
    <p><strong>Ubicación:</strong> ${traducirUbicacion(c.location.name)}</p>
    <p><strong>Origen:</strong> ${traducirUbicacion(c.origin.name)}</p>
    <button class="btnBack">Regresar</button>
  `;
  detailsDiv.classList.add('show');
};

/* Ocultar detalles */
const ocultarDetalles = (card) => {
  const detailsDiv = card.querySelector('.details');
  detailsDiv.classList.remove('show');
  detailsDiv.innerHTML = '';
};

/* Click en botones de card */
container.addEventListener('click', e => {
  const card = e.target.closest('.card');
  if (!card) return;

  if (e.target.classList.contains('btn')) {
    mostrarDetalles(card, e.target.dataset.id);
  }

  if (e.target.classList.contains('btnBack')) {
    ocultarDetalles(card);
  }
});

/* Cargar tarjetas */
const cargarCards = async (characters) => {
  container.innerHTML = '';
  characters.forEach(c => container.appendChild(crearCard(c)));
};

/* Cargar todos los personajes */
const cargarTodos = async () => {
  const res = await fetch(url);
  const data = await res.json();
  cargarCards(data.results);
  // Ocultar botón regresar si existe
  const backBtn = document.querySelector('#searchBack');
  if (backBtn) backBtn.remove();
};

/* BOTÓN DE BUSCAR */
btnSearch.addEventListener('click', async () => {
  const query = inputSearch.value.trim().toLowerCase();
  if (!query) return cargarTodos();

  const res = await fetch(url);
  const data = await res.json();

  const filtrados = data.results.filter(c => c.name.toLowerCase().includes(query));
  if (filtrados.length) {
    cargarCards(filtrados);

    // Crear botón regresar 
    if (!document.querySelector('#searchBack')) {
      const backBtn = document.createElement('button');
      backBtn.id = 'searchBack';
      backBtn.textContent = 'Regresar';
      backBtn.className = 'btn';
      backBtn.style.marginLeft = '5px';
      btnSearch.parentNode.appendChild(backBtn);

      backBtn.addEventListener('click', () => {
        inputSearch.value = '';
        cargarTodos();
      });
    }

  } else {
    container.innerHTML = '<p style="color:white;text-align:center;">No se encontró ningún personaje</p>';
  }
});

/* Inicializar */
cargarTodos();
