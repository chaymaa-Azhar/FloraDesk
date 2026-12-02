const plants = document.querySelector('.liste')
const chargement = document.querySelector('#chargement')
const msgvide = document.getElementById('vide')
const erreur = document.querySelector('#erreur')

export const afficherPlanetes = (plantes) => {
  plants.innerHTML = '' // N-khwiw l-qdim qbel ma n-affichiw

  if (plantes.length > 0) {
    msgvide.hidden = true
  } else {
    msgvide.hidden = false
  }

  plantes.forEach(p => {
    const cart = document.createElement('article')
    cart.className = 'article'
    cart.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <div class='info'>
        <h2 class='name'>${p.name}</h2>
        <p class='categorie'>${p.category}</p>
        <p> exposition : ${p.exposition}</p>
        <p> watering : ${p.watering}</p>
        <div>${p.quantity} en stock . ${p.price} DH</div>
        <div class='stock_critick'>${p.quantity <= 5 ? `<span class='badge'>Stock critique</span>` : ''}</div>
        <div>
          <button class='modifier'>modifier</button>
          <button class='suprimer'>supprimer</button>
        </div>
      </div>
    `
    plants.append(cart)
  })
}

export function addchargement() {
  chargement.hidden = false
}

export function removechargement() {
  chargement.hidden = true
}

export function msgerreur() {
  erreur.textContent = 'erreur de chargement'
  erreur.hidden = false
}

// Dialog
const ajouter = document.querySelector('#btn_ajouter')
const annuler = document.querySelector('#btn_annuler')
const formulaire = document.querySelector('.formulaire')

ajouter.addEventListener('click', () => formulaire.showModal())
annuler.addEventListener('click', () => formulaire.close())

// Regex & Validation
const nom = document.querySelector('#nom')
const prix = document.querySelector('#prix')
const quantity = document.querySelector('#quantity')
const erreurNom = document.querySelector('.erreur_nom')
const erreurPrix = document.querySelector('.erreur_prix')
const erreur_quantity = document.querySelector('.erreur_quantity')

function validerNom(nom) {
  return /^[\p{L}\s'-]{3,}$/u.test(nom.trim())
}

function validerPrix(prix) {
  return /^\d+(\.\d{1,3})?$/.test(prix.trim())
}

function validerQuantity(quantity) {
  return /^\d+$/.test(quantity.trim())
}

export function valideregex() {
  const nomOk = validerNom(nom.value)
  const prixOk = validerPrix(prix.value)
  const quantityOK = validerQuantity(quantity.value)

  erreurNom.textContent = nomOk ? '' : 'Le nom doit contenir au moins 3 lettres'
  erreurPrix.textContent = prixOk ? '' : 'Entrez un prix valide'
  erreur_quantity.textContent = quantityOK ? '' : 'Entrez une quantité valide'

 
}