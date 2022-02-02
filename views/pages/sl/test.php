<?php
  
   
    
                               
               $array = [];
                $obj;
                $a=0;
                $npage=$page+2;
  for($i=8361000; $i<8361100;$i++){              
  $apiUrl='https://secondlife.com/events/embedEvent.php?id=' . $i;

                $ch = curl_init();

                curl_setopt($ch, CURLOPT_HEADER, 0);
                curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);
                curl_setopt($ch, CURLOPT_URL, $apiUrl);
                curl_setopt($ch, CURLOPT_FOLLOWLOCATION, 1);
                curl_setopt($ch, CURLOPT_VERBOSE, 0);
                curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
                $resp = curl_exec($ch);
                curl_close($ch);

        
   			
             var_dump($resp);
             
  }     
             
                   

?> 
            
        