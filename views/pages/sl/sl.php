<?php



$cat =$_GET['cat'];
$sub =$_GET['sub'];
$pages =$_GET['pages'];

echo $cat;
echo '<br>';
echo $pages;
class myObj {
 
  public $t_desc;
  public $t_thumb;
  public $t_link;
  public $t_title;
  
}
            require_once "./simple_html_dom.php";

$array=[];
$pages=$pages+1; 

$url= 'https://secondlife.com/destinations/'.$cat .'/'. $sub . '/';

echo $url;


for($page=1;$page<$pages;$page++)
{

    $url1= $url  . $page;

echo $url1;

$html = file_get_html($url1);



$videos = $html->find('.dg-catterm-list');

//var_dump($videos);

$x=1;

foreach($videos as $it){
     $link = $it->find('a',0)->attr['href'];
    $img = $it->find('img',0)->attr['src'];
    $desc= $it->find('p.description',0)->plaintext;
   $title= $it->find('h3',0)->plaintext;

/*
    echo $desc . '<br>';
      echo $link . '<br>';
     echo $img . '<br>';
      echo $title . '<br>';
      echo  '<br>';
*/

 
     getLink($link, $array);

     $filename='./lists/' . $cat . '.txt';

    file_put_contents ($filename,(json_encode($array)));



}
}


function getLink($link, &$array)
{
      $urlLink= 'https://secondlife.com' . $link;
   
    
  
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
 
   $myObj=new myObj();

$myObj->t_desc = $desc;
$myObj->t_thumb = $pic;
$myObj->t_link = $url;
$myObj->t_title = $title;

$myJSON = json_encode($myObj);

array_push($array, $myObj);

echo $desc . '<br>';
      echo $url . '<br>';
      echo $pic . '<br>';
      echo $title . '<br>';
      echo  '<br>';

    return $array;
}
 

exit;

?>

