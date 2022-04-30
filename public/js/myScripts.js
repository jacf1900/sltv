

///////////////////////////////////////////////////////////////////////
// FUNCTION POST TO CHECK TV STATUS ///////////////////////////////////
function post(url){
              
    // console.log("POST URL: " + url);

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
////////////////////////////////////////////////////
function send_click(a, title){

    
  
 var db_url="http://newtvplayer.atwebpages.com/php/contador.php"


 $.ajax({

       type: 'POST',
       url: '/click_send',
  data: {
         'db_url'  : db_url,
         'title' : title,
         'id' : a
      },
  dataType:"json",
  success: function(data) {
 
  }
  });

}
//////////////////////////////////////////////////////////////////////
//////////////////////////////////////////////////////////////////////
 // CLEAR URL ///

function clear_url()
{
                var uri = window.location.toString();
                if (uri.indexOf("?") > 0) {
                    var clean_uri = uri.substring(0, uri.indexOf("?"));
                    window.history.replaceState({}, document.title, clean_uri);
                }

}
 ///////////////