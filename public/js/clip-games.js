const miniget = require("miniget");
const { JSDOM } = require("jsdom");
const fs = require('fs');
const request = require('request');

   

async function getHTML(url) {
        return await miniget(url).text();
}
function getDOM(html) {
        return new JSDOM(html);
}


///////////
    var videosArray=[];

 


async function browse(url, videosArray) {
        const html = await getHTML(url);
    //   console.log("path: " + html);
       
        const { document } = getDOM(html).window;
     //   console.log("DOM: " + html);
var url=[]
var image=[]
var title=[]

        var xx = html.split('game-gallerty inn_panel1_box stra_games')[1]
        //   console.log( "XXXX " + xx )
         url = xx.split('href="')[1].split('"')[0]
         console.log( "URL: " + url )

         image = xx.split(' data-src="')[1].split('"')[0]
         console.log( "IMAGE: " + image )
    
         title = xx.split('<h4 class="txt_box">')[1].split('<')[0]
         console.log( "TITLE: " + title )

var urls=[]
var images=[]
var titles=[]
    var i
 
  
    for(i=0; i<36; i++)
    {
        url = xx.split('href="')[i].split('">')[0]

             url = xx.split('href="')[i].split('"')[0]

             url='https://www.addictinggames.com/' + url
             urls.push(url)
          //   console.log( "URL: " + url )
                   
    
    }

    for(i=0; i<36; i++)
    {
        image = xx.split(' data-src="')[i].split('"')[0]
        images.push(image)
       //  console.log( "IMAGE: " + image )
    }

    for(i=0; i<36; i++)
    {
        title = xx.split('<h4 class="txt_box">')[i].split('<')[0]
        titles.push(title)
       //  console.log( "IMAGE: " + image )
    }
    
   


    for(i=1; i<36; i++)
    {

      //  getInfo(urls[i], images[i], titles[i])

     
         console.log( "IMAGE: " + images[i] )
         console.log( "URLS: " + urls[i] )
         console.log( "TITLE: " + titles[i] )
         console.log( "----------")

         var video= {
          'title':titles[i],
          'thumb': images[i],
          'url':urls[i],
          'desc':'desc'
      
        };

        videosArray.push(video)


      }
      
      return videosArray
     
 }
//////////////////////////////////////////////////////////////////////////



///////////////////////////////////////////////////////////////////////////
    /**
     * Returns video info
     * @param {string} url Video url
     */
    
    
  
     async function getInfo(url, videosArray) {
        if (!url || typeof url !== "string") throw new Error("URL must be a string.");
        const html = await getHTML(url);
        
        const { document } = getDOM(html).window;
        
       

        var xx = html.split("source: '")[1].split("'")[0]
      
      console.log( "XXX: " + xx )
      
     return xx;
             

} //GETINFO END

   



module.exports ={getInfo,browse}