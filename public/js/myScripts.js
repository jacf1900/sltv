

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
var check_tv;
function valid()
{
console.log("VALID URL")
localStorage.setItem("url1", url1);
localStorage.setItem("url2", url2);
localStorage.setItem("status", "valid");

check_tv= url1+".agni.secondlife.io:"+url2+"?NAV_OFF:OFF"; // get the TV inworld Url
console.log("xx: "+check_tv)
}
function invalid()
{
localStorage.setItem("status", "invalid");
//location.href = 'https:\\www.google.com'
}
////////////////////////////////////////////////////////////////////////
// CHECCK BROWSER  /////////////////////////////////////////////////////
function check_browser() {

  var acess_flag = navigator.userAgent.search("SecondLife");

 // if (acess_flag === -1) location.href = 'https://music.youtube.com/';
 
  
}
//////////////////////////////////////////////////////////////////////
function bar_off(check_tv)
{
  console.log("zz: "+check_tv)
    // var check_tv= url1+".agni.secondlife.io:"+url2+"?NAV_OFF:OFF"; // get the TV inworld Url
    // send_cmd(check_tv);
     clear_url();
}

///////////////////////////////////////////////////
// FUNÇAO DO CLIK COUNTER /////////////////////////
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

////////////////////////////////////////////////////////////////////////
 //////////////////////////////////////////////////////////////////////
 const setColors = (mode, hue, sat, light) => {

  const swatch = document.querySelectorAll('.btn');

  for (var i=0; i < swatch.length; i++) {

      if(mode==="title") document.getElementById('title').style.color = `hsl(${hue}, ${sat}%, ${light}%)`;
      if(mode==="text") swatch[i].style.color = `hsl(${hue}, ${sat}%, ${light}%)`;
      if(mode==="border") swatch[i].style.borderColor = `hsl(${hue}, ${sat}%, ${light}%)`
      if(mode==="frame") document.getElementById('title').style.borderColor = `hsl(${hue}, ${sat}%, ${light}%)`
              
  }
 }
 
///////////////////////////////////////////////////////////////

function readColors(path){

      var backPic;
      var hue;
      var sat;
      var light;
      var mode;

    
          
                     fetch(path)
                            .then(response => response.text())
                            .then(data => {
                                           // console.log(JSON.parse(data));
                                             data=(JSON.parse(data));
                                                                         
                                   backPic=((data.pic));
                                       hue =   data.text_hue;
                                       sat =   data.text_sat;
                                       light = data.text_light;
                      
                                       mode="text";
                                       setColors(mode, hue, sat, light);
                                       
                                    backPic=((data.pic));
                                       hue =   data.border_hue;
                                       sat =   data.border_sat;
                                       light = data.border_light;
                                       
                                       mode="border";
                                       setColors(mode, hue, sat, light);
                                       
                                   backPic=((data.pic));
                                       hue =   data.title_hue;
                                       sat =   data.title_sat;
                                       light = data.title_light;
                                       mode="title";
                                       setColors(mode, hue, sat, light);
                                       
                                    backPic=((data.pic));
                                       hue =   data.frame_hue;
                                       sat =   data.frame_sat;
                                       light = data.frame_light;
                                       mode="frame";
                                       setColors(mode, hue, sat, light); 
                                       
});
} 
/////////////////

function send_cmd(url){
                    
  console.log("POST URL: " + url);

  send_cmd2(url).then(function(data) {

 console.log("RESPOSTA: " + data);
  if(data==="ok") console.log("Cmd Send Ok");
  else console.log("Cmd Send Bad");

}).catch(function(err) {
// Run this when promise was rejected via reject()
   console.log(err)
})
 
}
////////////
function send_cmd2(url_check) {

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
}        