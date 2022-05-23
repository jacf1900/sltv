const { v4: uuidv4 } = require('uuid');
const screenshot = require('screenshot-desktop');

var socket = require('socket.io-client')('http://127.0.0.1:3000');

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
            console.log(' inside loop')

            socket.emit(uuid).emit("screen-data", JSON.stringify(obj));
      })
      
  }, 1000)

}
module.exports = {startShare}