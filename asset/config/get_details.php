<?php
// include_once('./config.php');
// include_once('/home/xlg24s5iudho/IlanConfig/config.php');
// var_dump(file_exists('/home/xlg24s5iudho/IlanConfig/config.php'));
include_once(__DIR__ . '/../../IlanConfig/config.php');

class overall_details extends dbconfig
{
    public function item_list()
    {
        $item_count = [];

        $sql = 'SELECT COUNT(*) AS customer FROM xxits_aruvi_client_t';

        $result = mysqli_query($this->config(), $sql);

        while($row = mysqli_fetch_array($result))

        {
            if(!empty($row))
            {

                $item_count[]=$row;
            }
        }
        return($item_count);

    } 

    public function emp_list()

 

    {

 

        $item_count = [];

 

        $sql = 'SELECT COUNT(*) AS employee FROM xits_emp_det_t';

 

        $result = mysqli_query($this->config(), $sql);

 

        while($row = mysqli_fetch_array($result))

 

        {

 

            if(!empty($row))

 

            {

 

                $item_count[]=$row;

 

            }

 

        }

 

        return($item_count);

 

    } 

}


?>