<?php
// filepath: c:\xampp\htdocs\adminhub\import_dossiers.php
header('Content-Type: application/json');

$servername = "localhost";
$username = "root";
$password = "";
$dbname = "plateforme_gestion_yaye";

try {
    $pdo = new PDO("mysql:host=$servername;dbname=$dbname;charset=utf8", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    echo json_encode(['success' => false, 'error' => 'Connexion échouée: ' . $e->getMessage()]);
    exit;
}

$data = json_decode(file_get_contents('php://input'), true);

if (!isset($data['dossiers']) || !is_array($data['dossiers'])) {
    echo json_encode(['success' => false, 'error' => 'Données invalides']);
    exit;
}

$dossiers = $data['dossiers'];
$inserted = 0;

// Supposons que la première ligne contient les entêtes (titres des colonnes)
$headers = array_map('strtolower', $dossiers[0]);
unset($dossiers[0]);

foreach ($dossiers as $row) {
    // Adapter selon l'ordre et le nom des colonnes de ton Excel
    $titre = $row[0] ?? '';
    $description = $row[1] ?? '';
    $date_limite = $row[2] ?? '';
    $statut = $row[3] ?? 'En cours';
    $progress = $row[4] ?? 0;

    if (empty($titre)) continue; // Ignore les lignes vides

    $stmt = $pdo->prepare("INSERT INTO dossiers (titre, description, date_limite, statut, progress) VALUES (?, ?, ?, ?, ?)");
    if ($stmt->execute([$titre, $description, $date_limite, $statut, $progress])) {
        $inserted++;
    }
}

echo json_encode(['success' => true, 'inserted' => $inserted]);
