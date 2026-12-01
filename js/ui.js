const plants=document.querySelector('.liste')
const vide =document.getElementById('vide')

export const afficherPlanetes = (plantes)=>{
      if (plantes.length > 0) {
       vide.hidden = true
     } else {
       vide.hidden = false
     }
    plantes.forEach(p => {
        const cart = document.createElement('article')
        cart.className='article'
        cart.innerHTML =`<img src='${p.image}'>
                         <div class='info'>
                           <h2 class='name'>${p.name}</h2>
                           <p class='categorie'>${p.category}</p>
                           <div>${p.quantity} en stock . ${p.price} DH</div>
                           <div class='stock_critick'>${p.quantity<=5? `<span class='badge'>Stock critique</span>` :''}</div>
                         <div>
                          <button class='modifier'>modifier</button>
                          <button class='suprimer'>suprrimer</button>
        
                                           `
            plants.append(cart)
      });
      
      
}
