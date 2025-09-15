<?php
try {
    $pdo = new PDO('mysql:host=localhost;dbname=plateforme_gestion_yaye', 'root', '');
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    echo json_encode(['success' => false, 'error' => 'Erreur de connexion à la base de données']);
    exit;
}

// Requête SQL pour compter les dossiers par statut
$sql = "SELECT 
            COUNT(*) AS total,
            SUM(CASE WHEN statut = 'En cours' THEN 1 ELSE 0 END) AS enCours,
            SUM(CASE WHEN statut = 'Clôturé' THEN 1 ELSE 0 END) AS clotures,
            SUM(CASE WHEN statut = 'En étude' THEN 1 ELSE 0 END) AS enEtude
        FROM dossiers";
$stmt = $pdo->prepare($sql);
$stmt->execute();
$data = $stmt->fetch(PDO::FETCH_ASSOC);

echo json_encode($data);
?>
