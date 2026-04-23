async function food() {
   let data = await fetch('https://foodish-api.com/api/');
   let fooddata = await data.json();

   const finalresult = fooddata.image;

   document.getElementById('foodimage').innerHTML =
      `<img src="${finalresult}" width="320"/>`;
}