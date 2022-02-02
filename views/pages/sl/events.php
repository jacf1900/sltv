<?php
  
   
   
                               
               $array = [];
                $obj;
                $a=0;
                $npage=$page+2;
                
 $apiUrl='https://secondlife.com/events/upcoming.php?lang=pt-BR&per_page=30';

 //$apiUrl='https://secondlife.com/my/community/events/index.php?lang=pt-BR&per_page=15&cat=20';

                $ch = curl_init();

                curl_setopt($ch, CURLOPT_HEADER, 0);
                curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);
                curl_setopt($ch, CURLOPT_URL, $apiUrl);
                curl_setopt($ch, CURLOPT_FOLLOWLOCATION, 1);
                curl_setopt($ch, CURLOPT_VERBOSE, 0);
                curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
                $resp = curl_exec($ch);
                curl_close($ch);

        
   			
          //  var_dump($resp);
             
               file_put_contents ("eve.html",$resp);
   				
  
              require_once ".//simple_html_dom.php";

$array=[];
  


$html = file_get_html('./eve.html');


$videos = $html->find('tr');
             
             foreach($videos as $it){
                 
           $eventDate = ($it->find('.event_date',0)->plaintext . '<br>');
           $eventLink = ($it->find('.event-link',0)->plaintext . '<br>');
         //  var_dump ($it->find('a',1)->plaintext . '<br>');
             $eventId = ($it->attr['data-event-id'] );
   
         echo '<br>'; 
         echo "Event Id: " . $eventId . '<br>';
         echo "Event Date: " . $eventDate . '<br>';
         echo "Event Link: " . $eventLink . '<br>';
     
     
     
         echo '<br>';     
                
         $apiUrl='https://secondlife.com/events/embedEvent.php?id=' . $eventId;
            
             $ch = curl_init();

                curl_setopt($ch, CURLOPT_HEADER, 0);
                curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);
                curl_setopt($ch, CURLOPT_URL, $apiUrl);
                curl_setopt($ch, CURLOPT_FOLLOWLOCATION, 1);
                curl_setopt($ch, CURLOPT_VERBOSE, 0);
                curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
                $resp = curl_exec($ch);
                curl_close($ch);

         
   				 $json = json_decode($resp);
   			



        //   var_dump($resp);
             
               file_put_contents ("eve2.html",$resp);
            }
          
     
     
          $html = file_get_html('./eve2.html');

          $videos = $html->find('div');

             foreach($videos as $it){
           
   //var_dump($it);

             $pic = $it->find('.event-image img',0)->attr['src'] ;

            $desc = $it->find('.event_desc',0)->plaintext;

            $info = $it->find('.quiet',0)->plaintext;
            
   
         echo '<br>'; 
         echo "pic: " . $pic . '<br>';
          echo '<br>'; 
         echo "desc: " . $desc . '<br>';
           echo '<br>'; 
         echo "info: " . $info . '<br>';
        

      
             }
             
                   

?> 
            
        