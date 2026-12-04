import { fetchplants,fetchMeteoVille } from './api.js'
import { afficherPlanetes, addchargement, removechargement, msgerreur, valideregex,viderFormulaire,remplirFormulaire,afficherMeteo,chargementMeteo,erreurMeteo} from './ui.js'


let idEnModification = null
let plantes = [] 


async function demarer() {
  try {
    addchargement()
    const data = await fetchplants()
    plantes = data.plants 
    actualiserAffichage()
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
const exposition = document.querySelector('#exposition')
const image = document.querySelector('#image')
const formulaire = document.querySelector('.formulaire')
const submit = document.querySelector('#submit')
const btnAjouter= document.querySelector('#btn_ajouter')



btnAjouter.addEventListener('click', () => {
  idEnModification = null
})

form.addEventListener('submit', (e) => {
  e.preventDefault()
  if (!valideregex()) return

   const donneesPlante={ 
    name: nom.value.trim(),
    category: category.value,
    exposition: exposition.value,
    quantity: Number(quantity.value),
    price: Number(prix.value),
    image: image.value.trim() || 'https://placehold.co/600x400?text=Plante'
  }
   if(idEnModification !== null){
      
      plantes=plantes.map(p=>p.id === idEnModification ? {...p,...donneesPlante}:p) 
   }else{
      plantes.push({id:Date.now(),...donneesPlante}) 
   }
  actualiserAffichage() 
  viderFormulaire()
  form.reset()
  formulaire.close()
  
})



listeContainer.addEventListener('click', (e) => {
  const carte = e.target.closest('.article')

  const id = carte.dataset.id
  if (e.target.classList.contains('modifier')) {
    const planteAModifier = plantes.find(p => p.id == id)
    console.log(planteAModifier)
    if (planteAModifier) {
      idEnModification = id
      remplirFormulaire(planteAModifier)
    }
  }


  if (e.target.classList.contains('suprimer')) {
    const confirmer = confirm('Voulez-vous vraiment supprimer cette plante ?')
    if (confirmer) {
      plantes = plantes.filter(p => p.id !== id)
      actualiserAffichage()
    }
  }
})


// Dashboard & Filtres
const refEl = document.querySelector('.reference')
const stockEl = document.querySelector('.stock')
const prixTotalEl = document.querySelector('.prix_total')
const inputRecherche = document.querySelector('#recherche')
const selectCategorie = document.querySelector('#categorie')
const selectTri = document.querySelector('#tri')


// Mettre à jour les statistiques du Dashboard
function mettreAJourDashboard(plantes) {
  const totalRefs = plantes.length
  const totalUnites = plantes.reduce((acc, p) => acc + Number(p.quantity), 0)

  
  const valeurTotale = plantes.reduce((acc, p) =>  acc + (Number(p.price) * Number(p.quantity)),  0 )

  refEl.textContent = totalRefs
  stockEl.textContent = totalUnites
  prixTotalEl.textContent = `${valeurTotale.toFixed(2)} DH`
  // console.log(valeurTotale)
  // console.log(plantes)

}


function actualiserAffichage() {
  let resultat = [...plantes]

  const terme = inputRecherche.value.trim().toLowerCase() 
  if (terme) {
      resultat=resultat.filter(p =>
      p.name.toLowerCase().includes(terme) 
    )
  }

  const cat =  selectCategorie.value 
  if (cat !== 'all') {
    resultat=resultat.filter(p => p.category === cat)
  }

  // Tri
  const tri = selectTri.value
  resultat.sort((a, b) => {
    switch (tri) {
      case 'nom-asc': return a.name.localeCompare(b.name)
      case 'nom-desc': return b.name.localeCompare(a.name)
      case 'prix-asc': return Number(a.price) - Number(b.price)
      case 'prix-desc': return Number(b.price) - Number(a.price)
      case 'qte-asc': return Number(a.quantity) - Number(b.quantity)
      case 'qte-desc': return Number(b.quantity) - Number(a.quantity)
      default: return 0
    }
  })

  afficherPlanetes(resultat)
  mettreAJourDashboard(plantes)
}

inputRecherche.addEventListener('input', actualiserAffichage)
selectCategorie.addEventListener('change', actualiserAffichage)
selectTri.addEventListener('change', actualiserAffichage)






const selectVille = document.querySelector('#ville')
const btnMeteo = document.querySelector('#btn_meteo')
const btn_ville = document.querySelector('.btn_ville')
const inputville=document.querySelector('.inputville')

async function chargerMeteo(ville) {
  console.log('Charger météo pour la ville :', ville)
  try {
    chargementMeteo()
    const data = await fetchMeteoVille(ville)
    afficherMeteo(data)
  } catch (error) {
    erreurMeteo()
  }
}

  btnMeteo.addEventListener('click', () => {
    chargerMeteo(selectVille.value)
  })
  btn_ville.addEventListener('click',(e)=>{
    chargerMeteo(inputville.value)
  })






//button
const critique = document.querySelector('#stock_critique')

critique.addEventListener('click',()=>{
   const resultat=plantes.filter(p => p.quantity <= 5)
  afficherPlanetes(resultat)
})












