import {fetchplants} from './api.js'
import {afficherPlanetes,addchargement,removechargement,msgerreur} from './ui.js'

async function demarer (){
try{
    addchargement()
    const plantes = await fetchplants();
    console.log(plantes.plants)
    afficherPlanetes(plantes.plants)
}catch{
  msgerreur()
}finally{
   removechargement()
}
}
demarer()

