'use strict';

// Declaración de utilidades y referencias
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const buildCard = ({title, text, tags}) => {
    const article = document.createElement('article');
    article.className = 'card';
    article.dataset.tags = tags;
    article.innerHTML = `<h3 class="card-title"></h3>
            <p class="card-text"></p>
            <div class="card-actions">
              <button class="btn small" type="button" data-action="like">👍 Like</button>
              <button class="btn small ghost" type="button" data-action="remove">Eliminar</button>
              <span class="badge" aria-label="likes">0</span>`
    ; 
    article.querySelector('.card-title').textContent = title;
    article.querySelector('.card-text').textContent = text;
    return article;
};

const estadoUI = $('#estadoUI');
const setEstado = (msg) => { estadoUI.textContent = msg; };
setEstado('Listo');

const btnCambiar = $('#btnCambiarMensaje');
const titulo = $('#tituloPrincipal');
const subtitulo = $('#subtitulo');

//MANEJANDO EL EVENTO CLICK DEL BOTON
btnCambiar.addEventListener('click', () =>  {
    const alt = titulo.dataset.alt === '1';

    titulo.textContent = alt
    ?'haz sido trolleado'
    : 'bienbenido a la aplicaciion'

    titulo.textContent = alt
    ?'haz sido papu'
    : 'bienbenido a la perro'

    titulo.dataset.alt = alt ? '0' : '1';
    setEstado('Textos actualizados');


});

//manejar de los eventos mouseover de los articulos 
const listaArticulos = $('#listaArticulos');

listaArticulos.addEventListener('mouseover', (e) => { 
    const card = e.target.closest('.card');
    if (!card) return;
    card.classList.add('is-highlight');
});

//manejar de los eventos mouseout de los articulos
listaArticulos.addEventListener('mouseout', (e) => {
    const card = e.target.closest('.card');
    if (!card) return;
    card.classList.add('is-highlight');
 });

 //Agregar elementos al DOM de forma dinamica
 const btnAgregarCard = $('#btnAgregarCard');
 const listaArticulosDiv = $('#listaArticulos');

 btnAgregarCard.addEventListener('click', () => {
    const article = buildCard({
        title: 'Card nueva',
        text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus, voluptate.',
        tags: 'nuevo'
    });
    listaArticulos.appendChild(article);
    setEstado('Card agregada');
    
 });

const btnLimpiar = $('#btnLimpiar');

btnLimpiar.addEventListener('click', () => {
    const cards = $$('#listaArticulos .card');
    let removed = 0;

    cards.forEach(card => {
        if (card.dataset.tags === 'nuevo') {
            if (card.dataset.seed === 'true') return;

            card.remove();
            removed++;
        }
    });

    setEstado(`se eliminaron ${removed} cards`);
});

//const likeButtons = document.querySelectorAll(
    //'#listaArticulos button[data-action="like"]');

const listaArticulos3 = $('#listaArticulos');
 listaArticulos3.addEventListener('click', (e) => {
  const btn = e.target.closest('.card button[data-action="like"]');
  if (!btn) return;
  const card = btn.closest('.card');
  if (!card) return;
  hacerLike(card);
 });

// likeButtons.forEach(btn => {
//     btn.addEventListener('click', () => {
//         const card = btn.closest('.card');
//         hacerLike(card);
//     });
// });

const hacerLike = (card) => {
  const badge = card.querySelector('.badge');
        const currentLinkes = Number(badge.textContent) || 0;
        badge.textContent = currentLinkes + 1;
        setEstado('likes agregado');
};