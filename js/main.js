import { fetchplants } from './api.js'
import { afficherPlanetes, addchargement, removechargement, msgerreur, valideregex } from './ui.js'


async function demarer() {
  try {
    addchargement()
    const plantes = await fetchplants()
    afficherPlanetes(plantes.plants)
  } catch (error) {
    msgerreur()
  } finally {
    removechargement()
  }
}
demarer()
const plants = document.querySelector('.liste')
const form = document.querySelector('#form')
const nom = document.querySelector('#nom')
const prix = document.querySelector('#prix')
const quantity = document.querySelector('#quantity')
const category = document.querySelector('#categorie-form')
const exposition = document.querySelector('.exposition')
const image = document.querySelector('#image') // T-akkdi men l-id f HTML
const formulaire = document.querySelector('.formulaire')

form.addEventListener('submit', (e) => {
  e.preventDefault() 

  if (!valideregex()) return

  plants.push({
    id: Date.now(),
    name: nom.value.trim(),
    category: category.value,
    exposition: exposition.value, 
    quantity: Number(quantity.value),
    price: Number(prix.value),
    image: image.value.trim() || 'https://placehold.co/600x400?text=Plante'
  })

  afficherPlanetes(plants)
  form.reset()
  formulaire.close()
})

