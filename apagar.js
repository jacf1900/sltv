const cheerio = require("cheerio");
const pretty = require("pretty");
const request = require('request');
const fs = require('fs');


function getGifts(siteUrl){
                             videosArray=[];

request(siteUrl, function (error, response, html) {

if (!error && response.statusCode == 200) {
  
    const $ = cheerio.load(html);
  
   //BROWSE TROUGH ARTICLES
    $('article').each((i,item)=>{
    
        var image = $(item).find('.thisistherealimage',0); // GET CLASS
            image = $(image).find('img').attr('data-original');
        
        var title= $(item).find('.postTitleView a',0).text()
        var desc = $(item).find('.post-description',1).text();
      
        var date = $(item).find('.tCustomization_post_metas',0);
            date = $(date).find('span',0).text()
      
        var comtitle = $(item).find('.post-curation-comment-title',0).text()
        var comdesc = $(item).find('.tCustomization .tCustomization_post_description',0).text()


        title=title.replace(/^\s+|\s+$/gm,'');
        desc=desc.replace(/^\s+|\s+$/gm,'');
        date=date.replace(/^\s+|\s+$/gm,'');
        comtitle=comtitle.replace(/^\s+|\s+$/gm,'');
        comdesc=comdesc.replace(/^\s+|\s+$/gm,'');
/*
    console.log("title: " + title)
    console.log("desc: " + desc)
    console.log("date: " + date)
    console.log("image: " + image)
    console.log("ComTitle: " + comtitle)
    console.log("ComDesc: " + comdesc)
*/

 const video= {
                    'title':title,
                    'url':'url',
                    'image':image,
                    'desc':desc,
                    'date':date,
                    'comtitle':comtitle,
                    'comdesc':comdesc
                    };

                    videosArray.push(video);

                    const resultTxt=(JSON.stringify(videosArray, null, 2));
                       fs.writeFile('./public/scopit/gifts.txt', resultTxt, function (err) {
                           if (err) throw err;
                         //  console.log('Saved!');
                           });
           
                 
            }); // ENDS FILE WRITE
   
  }
});
}


function getSite(siteUrl,callback){
                            
    var url;

 request(siteUrl, function (error, response, html) {
 
 if (!error && response.statusCode == 200) {
   
     const $ = cheerio.load(html);

     var cl = $('.td-post-content p')
        url= $(cl,4).find('a').eq(1);
        url=   (url).attr('href');

        console.log("URL" + url)
   /*
     $('.td-post-content p').each((i,item)=>{
         url= $(item).find('a',4);
         url=   (url).attr('href');

         
        
        })
      */
          // callback(null, url);
 }
   
 });
 }

  getSite('https://www.teleporthub.com/group-gifts/irida-dress-fatpack-february-2022-group-gift-by-nella-gold-fashion/');

  module.exports = getGifts;