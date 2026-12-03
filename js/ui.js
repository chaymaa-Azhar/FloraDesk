const plants = document.querySelector('.liste')
const chargement = document.querySelector('#chargement')
const msgvide = document.getElementById('vide')
const erreur = document.querySelector('#erreur')

export const afficherPlanetes = (plantes) => {
  plants.innerHTML = '' 

  if (plantes.length > 0) {
    msgvide.hidden = true
  } else {
    msgvide.hidden = false
  }

  plantes.forEach(p => {
    const cart = document.createElement('article')
    cart.className = 'article'
    cart.dataset.id=p.id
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

ajouter.addEventListener('click', () =>{
    viderFormulaire() 
    formulaire.showModal()}
)

annuler.addEventListener('click', () =>{
    viderFormulaire()
     formulaire.close()}
)


// Regex & Validation
const nom = document.querySelector('#nom')
const prix = document.querySelector('#prix')
const quantity = document.querySelector('#quantity')
const erreurNom = document.querySelector('.erreur_nom')
const erreurPrix = document.querySelector('.erreur_prix')
const erreur_quantity = document.querySelector('.erreur_quantity')

function validerNom(nom) {
  return /^[\p{L}\s'-]{3,}$/u.test(nom.trim()) //unicode
}

function validerPrix(prix) {
  return /^\d+(\.\d{1,2})?$/.test(prix.trim())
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

  return nomOk && prixOk && quantityOK
}




// ==============================
// MODIFIER UNE PLANTE

export function remplirFormulaire(plante) {
  viderFormulaire()

  nom.value = plante.name
  prix.value = plante.price
  quantity.value = plante.quantity
  
  document.querySelector('#categorie-form').value = plante.category
  document.querySelector('#exposition').value = plante.exposition
  if (document.querySelector('#watering')) {
    document.querySelector('#watering').value = plante.watering || 'Modéré'
  }
  document.querySelector('#image').value = plante.image || ''

  formulaire.querySelector('h2').textContent = 'Modifier une plante'

  formulaire.showModal()
}


// ==============================
// VIDER LE FORMULAIRE
export function viderFormulaire() {

  document.querySelector('#form').reset()  //w----------

  erreurNom.textContent = ''
  erreurPrix.textContent = ''
  erreur_quantity.textContent = ''

  formulaire.querySelector('h2').textContent = 'Ajouter une plante'

}



