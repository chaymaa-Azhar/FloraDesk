const plants = './js/plants.json'
export const fetchplants = async ()=>{
    const  reponce = await fetch(plants)
    if(!reponce.ok){
        throw new Error(`reponce ${reponce.status}`)
    }
    return reponce.json()
}