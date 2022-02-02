<?php

class myOb {
 
  public $t_desc;
  public $t_thumb;
  public $t_link;
  public $t_title;
  
}

$mainUrl=$_GET['url'];
$pageIn=$_GET['page'];


            require_once "./simple_html_dom.php";

$array=[];
 
$filename = 'sl.txt';

if (file_exists("$filename")) {

    $txtDate=date ("Y/m/d ", filemtime($filename));

   echo "$filename was last modified: " . $txtDate;
}

$now = date("Y/m/d");
 
//$date = new DateTime('04/27/2021');
//$txtDate = $date->format('Y/m/d');


if($now > $txtDate)
{
   echo ('LOADING');

for($page=$pageIn;$page<$pageIn+3;$page++)
{

$html = file_get_html($mainUrl . '/' . $page);

$videos = $html->find('.dg-catterm-list');


foreach($videos as $it){
     $link = $it->find('a',0)->attr['href'];

      
      getLink($link, $array);
     
} // foreach end

} //for end
} // date compare if end

function getLink($link, &$array)
{
      $urlLink= 'https://secondlife.com' . $link;
   
    //  echo $urlLink;
  
$html = file_get_html($urlLink);

$videos = $html->find('#dg-entry',0);

   $url=$videos->find('#dg-entry-picture',0);
   $pic= $url->find('img',0)->attr['src'];
  
   
   $desc=$videos->find('p',0)->plaintext;
   $title= $html->find('#dg-title',0)->plaintext;
   
   $uu=$videos->find('#dg-entry-CTA',0);
    $url= $uu->find('a',1)->attr['href'];

    
   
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

echo ((json_encode($array)));

  file_put_contents ("sl.txt",(json_encode($array)));

}  // function getlink end




?>

