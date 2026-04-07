
function fecthDataUser(){
    return new Promise  ((resolve, reject)=>{
        setTimeout(()=>{
            let success = true;
            if(success){
                resolve("The operation is successfully");
            }else{
                reject("The operation is failed")
            }
        })
    },2000);
}

async function displayUserData() {
    try{
        const user = await fecthDataUser();
        console.log(user);
        
    }
    catch(err){
        console.log(err);
        
    }
}
displayUserData()