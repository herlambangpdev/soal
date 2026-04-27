<?php
$host   = '10.0.11.161';       // Di shared hosting, gunakan 
$dbName = 'lspwebbp_db'; // Nama DB dengan prefix cPanel (sesuaikan jika berbeda)
$user   = 'lspwebbp_hp';    // Username MySQL (dengan prefix cPanel)
$pass   = '*Hp040391';

try {
    // Langsung connect ke database yang sudah ada di server remote
    $pdo = new PDO("mysql:host=$host;dbname=$dbName;charset=utf8mb4", $user, $pass);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);

    // Buat tabel jika belum ada
    $tableQuery = "
        CREATE TABLE IF NOT EXISTS lsp_questions (
            id INT AUTO_INCREMENT PRIMARY KEY,
            contributor VARCHAR(255) NOT NULL,
            question_text TEXT NOT NULL,
            a VARCHAR(500) NOT NULL,
            b VARCHAR(500) NOT NULL,
            c VARCHAR(500) NOT NULL,
            d VARCHAR(500) NOT NULL,
            correct_answer CHAR(1) NOT NULL,
            question_type VARCHAR(50) NOT NULL DEFAULT 'sensus_ekonomi',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ";
    $pdo->exec($tableQuery);

    // Tambah kolom question_type jika belum ada (migrasi aman)
    try {
        $pdo->exec("ALTER TABLE lsp_questions ADD COLUMN question_type VARCHAR(50) NOT NULL DEFAULT 'sensus_ekonomi'");
    } catch (PDOException $alterEx) {
        // Kolom sudah ada, abaikan
    }

} catch (PDOException $e) {
    die(json_encode([
        'status'  => 'error',
        'message' => 'Database connection failed: ' . $e->getMessage()
    ]));
}
?>
