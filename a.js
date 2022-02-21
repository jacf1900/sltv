const request = require('request');
const fs = require('fs');

var url = 'https://static.xemovie.co/images/Film/Movies/Uncharted.jpg'

request('https://static.xemovie.co/images/Film/Movies/Uncharted.jpg').pipe(fs.createWriteStream('./public/movies/xemovie/doodle.jpg'));
/*
request(url, function (error, response, html) {

   
   // console.log (error)    
    console.log (response)

});
*/