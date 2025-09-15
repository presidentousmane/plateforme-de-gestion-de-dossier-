<?php
$host = 'localhost';
$dbname = 'plateforme_gestion_yaye';
$username = 'root';
$password = ''; // Par défaut sur XAMPP, le mot de passe est vide

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    die("Erreur de connexion : " . $e->getMessage());
}
?>
