
const miniget = require("miniget");
const { JSDOM } = require("jsdom");
const fs = require('fs');

   

    async function getHTML(url) {
        return await miniget(url).text();
    }
    function getDOM(html) {
        return new JSDOM(html);
    }


///////////
    var videosArray=[];

browse("", videosArray)


/**
     * Browse pages and get data. Defaults to homepage.
     * @param {string} [path] Browsing path
     */
      async function browse(path = undefined, videosArray) {
        const html = await getHTML(`${'https://xemovie.co/genres/movies/adventure'}${path && typeof path === "string" ? path : ""}`);
    //   console.log("path: " + html);
       
        const { document } = getDOM(html).window;
     //   console.log("DOM: " + html);
var url=[]
var image=[]

        var xx = html.split('<h1 class="text-primary text-3xl leading-7 font-extrabold float-left">Adventure Movies</h1>')[1].split("nav")[0]
         url = xx.split('href="')[4].split('">')[0]
      console.log( "XXXX " + xx )
    //  console.log( "URL: " + url )

         image = xx.split('src="')[3].split('"')[0]

       // console.log( "IMAGE: " + image )
var urls=[]
var images=[]
var titles=[]
    var i
    console.log( "XXXX " + url.length)
  
    for(i=1; i<48; i++)
    {
        url = xx.split('href="')[i].split('">')[0]

        if(url!=="#")
        {
             url = xx.split('href="')[i].split('">')[0]
             urls.push(url)
             console.log( "URL: " + url )
        }
    }

    for(i=1; i<25; i++)
    {
        image = xx.split('src="')[i].split('"')[0]
       
        images.push(image)
        console.log( "IMAGE: " + image )
    }
    
    for(i=1; i<25; i++)
    {
        var title = xx.split('nowrap">')[i].split('</h6>')[0]
       
        titles.push(title)
        console.log( "TITLE: " + title )
    }





    for(i=1; i<23; i++)
    {

        var video= {
            'title':titles[i],
            'url':urls[i],
            'thumb':images[i],
            'desc':'desc'
         };
   
         videosArray.push(video)
      
         console.log( "IMAGE: " + images[i] )
         console.log( "URLS: " + urls[i] )
         console.log( "----------")

      }
  
      const resultTxt=(JSON.stringify(videosArray, null, 2));
          
      fs.writeFile('./public/movies/xemovie/movies.txt', resultTxt, function (err) {
        if (err) throw err;
        console.log('Movies Saved!');
     //   res.end('ok');
      }); // ENDS FILE WRITE
    
        return videosArray;
 }
//////////////////////////////////////////////////////////////////////////



///////////////////////////////////////////////////////////////////////////
    /**
     * Returns video info
     * @param {string} url Video url
     */

  //  getInfo('https://xemovie.co/movies/the-last-airbender/watch')

     async function getInfo(url) {
        if (!url || typeof url !== "string") throw new Error("URL must be a string.");
        const html = await getHTML(url);
        
        const { document } = getDOM(html).window;
        const ratings = document.querySelectorAll('.rating-inbtn');
        const vidMetadata = document.querySelector("meta[property='og:image']").getAttribute("content")

        console.log( "PLAYING " + vidMetadata )

        var xx = html.split('playlist')[1].split(",")[0]
        var zz = xx.split("file")[1]
    //   console.log( "XXXX " + xx )
       console.log( "XXXX " + zz )

        const info = {
            url: url,
            title: document.querySelector("meta[property='og:image']").getAttribute("content"),
         //   length: parseInt(document.querySelector("meta[property='og:duration']").getAttribute("content")) || 0,
          //  views: parseInt(document.querySelector("#nb-views-number").textContent.split(",").join("")) || 0,
      /*      streams: {
                hq: html.split("html5player.setVideoUrlHigh('")[1].split("');")[0],
                lq: html.split("html5player.setVideoUrlLow('")[1].split("');")[0],
                hls: html.split("html5player.setVideoHLS('")[1].split("');")[0],
                slide_thumb: html.split("html5player.setThumbSlide('")[1].split("');")[0]
            },
            */
            thumbnail: document.querySelector('meta[property="og:image"]').getAttribute("content"),
          //  relatedVideos: Util.parseRelated(html.split("<script>var video_related=")[1].split(";window.wpn_categories")[0]),
            ratings: {
            //    likes: ratings[0].textContent,
             //   dislikes: ratings[1].textContent
            },
         //   comments: document.querySelector('.nb-video-comments').textContent,
            channel: {
          //      name: vidMetadata.querySelector('span[class="name"]').textContent,
           //     url: `${'https://xvideos.com'}${vidMetadata.querySelector("a").href}`,
           //     subscribers: vidMetadata.querySelector('span[class="count"]').textContent
            }
        };

        return info;
    }

   



module.exports ={getInfo,browse}