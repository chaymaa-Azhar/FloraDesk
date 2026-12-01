const plants=document.querySelector('.liste')
const chargement = document.querySelector('#chargement')
const msgvide =document.getElementById('vide')

export const afficherPlanetes = (plantes)=>{
      if (plantes.length > 0) {
       msgvide.hidden = true
     } else {
       msgvide.hidden = false
     }
    plantes.forEach(p => {
        const cart = document.createElement('article')
        cart.className='article'
        cart.innerHTML =`<img src="${p.image}" alt="${p.name}">
                         <div class='info'>
                           <h2 class='name'>${p.name}</h2>
                           <p class='categorie'>${p.category}</p>
                           <p> exposition : ${p.exposition}</p>
                           <p> watering : ${p.watering}</p>
                           <div>${p.quantity} en stock . ${p.price} DH</div>
                           
                           <div class='stock_critick'>${p.quantity<=5? `<span class='badge'>Stock critique</span>` :''}</div>
                         <div>
                          <button class='modifier'>modifier</button>
                          <button class='suprimer'>suprrimer</button>
                                           `
            plants.append(cart)
      });
      
      
}

export function addchargement(){
    chargement.hidden =false
}

export function removechargement (){
    chargement.hidden =true
}

const erreur= document.querySelector('#erreur')
export function msgerreur(){
   erreur.textContent ='erreur de charegement'
   erreur.hidden = false
}

const ajouter = document.querySelector('#btn_ajouter')
const formulaire =document.querySelector('.formulaire')
ajouter.addEventListener('click',()=>{
   formulaire.hidden = false
}
)

const erreur_nom= document.querySelector('.erreur_nom')
function valideNom(nom){
    const regex = '^[a-zA-Z\s]{3,}$'
    return regex.test(nom)
}
erreur_nom.addEventListener('input',()=>{
    erreur_nom.textContent=valideNom(nom.value)?'':'le nom'
})




