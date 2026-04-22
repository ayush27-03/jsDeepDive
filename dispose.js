// ~ Cleanest execution of REST API GET operation with Parametrized Object destructuring for easy access to object properties.
/*
fetch('https://jsonplaceholder.typicode.com/users/3')
  .then(userDataResponse => {
    if(!userDataResponse.ok){
      throw new Error(userDataResponse.status);
    }
    return userDataResponse.json();
  })
  .then(({name, company:{name: companyName}})=>{
    console.log(`${name} works for ${companyName}`);
  })
  .catch(error => console.error(error))
*/

// ~ Cleanest execution of how to make async network requests look like synchronous code, not a callback using async await. 
/*
async function getData(){
  const response = await fetch('https://jsonplaceholder.typicode.com/users/7')
  return await response.json();
}

async function caller() {
  const data  = await getData();
  console.log(data);
}

caller();
*/