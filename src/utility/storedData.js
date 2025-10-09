
const getStoredData = () => {
    const dataSTR = localStorage.getItem("installedApps");
    if(dataSTR){
        return JSON.parse(dataSTR);
    }
    else{
        return [];
    }
}


const setStoredData = (id) => {
    const installedApps = getStoredData();
    if(installedApps.includes(id)){
        return false
    } else {
        installedApps.push(id);
        localStorage.setItem("installedApps", JSON.stringify(installedApps));
        return true
    }
}


export {getStoredData, setStoredData};