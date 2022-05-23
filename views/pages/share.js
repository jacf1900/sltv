const { v4: uuidv4 } = require('uuid');
const screenshot = require('screenshot-desktop');

var socket = require('socket.io-client')
function startShare()
{

       
    var uuid = uuidv4();
    socket.emit("join-message", uuid);
    uuid="url2"
    console.log(' inside share room' + uuid);
    
      var interval = setInterval(function() {
      screenshot().then((img) => {
          var imgStr = new Buffer.from(img).toString('base64');
        
            var obj = {};
            obj.room = uuid;
            obj.image = imgStr;


          socket.broadcast.to(room).emit("screen-data", imgStr);
      })
      
  }, 200)

}
module.exports = {startShare}