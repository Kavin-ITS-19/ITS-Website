<?php
// ============================================================
// ADMIN CONFIG — edit these two values before going live
// ============================================================
define('ADMIN_USERNAME', 'admin');
define('ADMIN_PASSWORD', 'Ilan@123'); // <-- CHANGE THIS

define('EMPLOYEES_JSON_PATH', __DIR__ . '/../data/employees.json');

session_start();

function check_login($username, $password) {
    // hash_equals() prevents timing attacks on the comparison
    return hash_equals(ADMIN_USERNAME, $username) && hash_equals(ADMIN_PASSWORD, $password);
}

function require_login() {
    if (empty($_SESSION['its_admin_logged_in'])) {
        header('Location: login.php');
        exit;
    }
}
