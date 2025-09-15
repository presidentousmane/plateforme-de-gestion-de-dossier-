<?php
// Connexion à la base de données
$host = 'localhost';
$dbname = 'plateforme_gestion_yaye';
$username = 'root';
$password = ''; // Remplacez par votre mot de passe MySQL

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        // Récupérer les données envoyées
        $titre = $_POST['titre'];
        $description = $_POST['description'];
        $dateLimite = $_POST['dateLimite'];

        // Insérer le dossier dans la base de données
        $stmt = $pdo->prepare("INSERT INTO dossiers (titre, description, date_limite, statut) VALUES (?, ?, ?, ?)");
        $stmt->execute([$titre, $description, $dateLimite, 'En cours']);

        echo json_encode(['status' => 'success']);
    }
} catch (PDOException $e) {
    echo json_encode(['status' => 'error', 'message' => $e->getMessage()]);
}
?>
