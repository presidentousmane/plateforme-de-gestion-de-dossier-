<?php
header('Content-Type: application/json');
$pdo = new PDO('mysql:host=localhost;dbname=plateforme_gestion_yaye', 'root', '');
$query = $pdo->query("SELECT COUNT(*) as total, 
    SUM(CASE WHEN statut = 'En cours' THEN 1 ELSE 0 END) as encours, 
    SUM(CASE WHEN statut = 'Clôturé' THEN 1 ELSE 0 END) as clotures, 
    SUM(CASE WHEN statut = 'En étude' THEN 1 ELSE 0 END) as enetude 
    FROM dossiers");
$stats = $query->fetch(PDO::FETCH_ASSOC);

$query = $pdo->query("SELECT titre, date_limite, statut FROM dossiers ORDER BY date_limite DESC LIMIT 5");
$stats['dossiers'] = $query->fetchAll(PDO::FETCH_ASSOC);

echo json_encode($stats);
?>