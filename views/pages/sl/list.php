<?php

class myOb {
 
  public $t_desc;
  public $t_thumb;
  public $t_link;
  public $t_title;
  
}
            require_once "./../simple_html_dom.php";

$array=[];
  


$html = file_get_html('https://secondlife.com/destinations');

$videos = $html->find('.menu_sidebar2 li');


foreach($videos as $it){
     $text = $it->plaintext;
     $link=  $it->find('a',0)->attr['href'];

      echo $text . '<br>';
       echo $link . '<br>';
       echo '<br>';
 
    //  getLink($link, $array);



}



function getLink($link, &$array)
{
      $urlLink= 'https://secondlife.com' . $link;
   
    //  echo $urlLink;
  
$html = file_get_html($urlLink);

$videos = $html->find('#dg-entry',0);

   $url=$videos->find('#dg-entry-picture',0);
   $url2= $url->find('img',0);
   $pic=($url2->attr['src']);
   
   $desc=$videos->find('p',0)->plaintext;
   
   $uu=$videos->find('#dg-entry-CTA',0);
    $url2= $uu->find('a',1);
   $url=($url2->attr['href']);
    $title= $html->find('#dg-title',0)->plaintext;
   
   echo($desc).'<br>';
   echo $pic.'<br>';
   echo $url.'<br>';
    echo $title.'<br>';
   
   $myObj=new myOb();

$myObj->t_desc = $desc;
$myObj->t_thumb = $pic;
$myObj->t_link = $url;
$myObj->t_title = $title;

$myJSON = json_encode($myObj);

array_push($array, $myObj);

//echo ((json_encode($array)));

  file_put_contents ("sl.txt",(json_encode($array)));
}

exit;

?>

