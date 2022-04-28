

///////////////////////////////////////////////////////////////////////
// FUNCTION POST TO CHECK TV STATUS ///////////////////////////////////
function post(url){
              
     console.log("POST URL: " + url);

     functABC(url).then(function(data) {

     console.log("RESPOSTA: " + data);
     if(data==="ok") valid();
     else invalid();

  }).catch(function(err) {
// Run this when promise was rejected via reject()
      console.log(err)
  })
    
}
////////////
function functABC(url_check) {

return new Promise(function(resolve, reject) {

$.ajax({

type: 'POST',
url: '/check',
data: {
       'status'  : url_check
      },
success: function(data) {
  resolve(data) // Resolve promise and go to then()
},
error: function(err) {
  reject(err) // Reject the promise and go to catch()
}
});
});
} // END FUNCTION POST

///////////////////////////////////////////////
function valid()
{
console.log("VALID URL")
sessionStorage.setItem("url1", url1);
sessionStorage.setItem("url2", url2);
sessionStorage.setItem("status", "valid");

}
function invalid()
{
sessionStorage.setItem("status", "invalid");
location.href = 'https:\\www.google.com'
}
///////////////////////////////////////////////////