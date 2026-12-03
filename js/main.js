import { fetchplants } from './api.js'
import { afficherPlanetes, addchargement, removechargement, msgerreur, valideregex,viderFormulaire } from './ui.js'

let idEnModification = null
let plantes = [] 

// function sauvegarderLocal() {
//   localStorage.setItem('floradesk_plants', JSON.stringify(plantes))
// }

async function demarer() {
  try {
    addchargement()
    const data = await fetchplants()
    plantes = data.plants 
    afficherPlanetes(plantes)
  } catch (error) {
    msgerreur()
  } finally {
    removechargement()
  }
}
demarer()

const listeContainer = document.querySelector('.liste')
const form = document.querySelector('#form')
const nom = document.querySelector('#nom')
const prix = document.querySelector('#prix')
const quantity = document.querySelector('#quantity')
const category = document.querySelector('#categorie-form')
const exposition = document.querySelector('.exposition')
const image = document.querySelector('#image')
const formulaire = document.querySelector('.formulaire')
const submit = document.querySelector('#submit')
const btnAjouter= document.querySelector('#btn_ajouter')



// Réinitialiser idEnModification quand on clique sur Ajouter
btnAjouter.addEventListener('click', () => {
  idEnModification = null
})

submit.addEventListener('submit', (e) => {
  e.preventDefault()
  if (!valideregex()) return

   const donneesPlante={ // N-pushiw f tableau dyal data
    id: Date.now(),
    name: nom.value.trim(),
    category: category.value,
    exposition: exposition.value,
    quantity: Number(quantity.value),
    price: Number(prix.value),
    image: image?.value.trim() || 'https://placehold.co/600x400?text=Plante'
  }
   if(idEnModification !== null){
    plantes.map(p=>p.id === idEnModification ? {...p,...donneesPlante}:p) //......
   }else{
    plantes.push(...donneesPlante) //....
   }
  
  afficherPlanetes() // N-3awdou n-affichiw data jdid
  viderFormulaire()
  form.reset()
  formulaire.close()
})


// DELETE & Préparation UPDATE (Boutons sur chaque carte)
listeContainer.addEventListener('click', (e) => {
  const carte = e.target.closest('.article')
  if (!carte) return

  const id = Number(carte.dataset.id)
  // Bouton Modifier
  if (e.target.classList.contains('modifier')) {
    const planteAModifier = plantes.find(p => p.id === id)
    console.log(planteAModifier)
    if (planteAModifier) {
      idEnModification = id
      remplirFormulaire(planteAModifier)
    }
  }

  // Bouton Supprimer
  if (e.target.classList.contains('suprimer')) {
    const confirmer = confirm('Voulez-vous vraiment supprimer cette plante ?')
    if (confirmer) {
      plantes = plantes.filter(p => p.id !== id)
      sauvegarderLocal()
      actualiserAffichage()
    }
  }
})









