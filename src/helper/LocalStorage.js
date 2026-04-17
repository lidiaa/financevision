//Localstorage.js

export function getData(key){
    try{
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : null;
    } catch (e){
        return null;
    }
}

export function storeData(key, value){
    try{
        localStorage.setItem(key, JSON.stringify(value));
    } catch (e){
        console.log("erro storage");
    }
}