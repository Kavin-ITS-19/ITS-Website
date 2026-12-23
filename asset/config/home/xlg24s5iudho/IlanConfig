<?php

class dbconfig

{

   private $servername = "184.168.112.169";
 
    private $username = "aruvi_db";
 
    private $password = "Aruvi@F2024";
 
    private $dbname = "aruvi_its";

    private $conn = null; 

    public function config()

    {

        $conn=mysqli_connect($this->servername,$this->username,$this->password,$this->dbname);

        if(!$conn)

        {

            die("Connection Failed:" .mysqli_connect_error());

        }

        mysqli_select_db($conn,$this->dbname);

        return $conn;

    }

}

?>  