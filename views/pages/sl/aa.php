<iframe src="https://secondlife.com/events/embedEvent.php?id=8323555" title="W3Schools Free Online Web Tutorials"></iframe>


<?php

class myOb {
 
  public $t_desc;
  public $t_thumb;
  public $t_link;
  public $t_title;
  
}
            require_once "./../simple_html_dom.php";

$array=[];
  




 
       $apiUrl= "https://secondlife.com/my/community/events/event.php?id=8139557";
               
     

                $ch = curl_init();

                curl_setopt($ch, CURLOPT_HEADER, 0);
                curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);
                curl_setopt($ch, CURLOPT_URL, $apiUrl);
                curl_setopt($ch, CURLOPT_FOLLOWLOCATION, 1);
                curl_setopt($ch, CURLOPT_VERBOSE, 0);
                curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
                $resp = curl_exec($ch);
                curl_close($ch);

                echo $resp;



exit;

?>

