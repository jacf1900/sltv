<?php

$txt=$_GET['txt'];
$title=$_GET['title'];

echo $txt;

  copy($txt,"./sl.txt");

  file_put_contents('title.txt',$title);




?>