<?php
require_once 'config.php';

$userParam = $_GET['user'] ?? '';
if (empty($userParam)) {
    die("User tidak ditemukan.");
}

// Ambil semua soal untuk user ini
$stmt = $pdo->prepare("SELECT * FROM lsp_questions WHERE contributor = ? ORDER BY created_at DESC");
$stmt->execute([$userParam]);
$questions = $stmt->fetchAll(PDO::FETCH_ASSOC);

function calculateQuestionQuality($q) {
    $score = 0;
    $details = [];

    // 1. Panjang Pertanyaan (30%)
    $qLen = strlen(trim($q['question_text']));
    if ($qLen >= 20 && $qLen <= 300) {
        $score += 30;
        $details['panjang'] = ['score' => 30, 'max' => 30, 'desc' => 'Panjang pertanyaan ideal (20-300 karakter).', 'color' => 'success'];
    } elseif ($qLen > 0) {
        $score += 15;
        $details['panjang'] = ['score' => 15, 'max' => 30, 'desc' => 'Pertanyaan terlalu pendek atau terlalu panjang.', 'color' => 'warning'];
    } else {
        $details['panjang'] = ['score' => 0, 'max' => 30, 'desc' => 'Pertanyaan kosong.', 'color' => 'danger'];
    }

    // 2. Tanda Baca (20%)
    $lastChar = substr(trim($q['question_text']), -1);
    if (in_array($lastChar, ['?', ':', '.'])) {
        $score += 20;
        $details['tanda_baca'] = ['score' => 20, 'max' => 20, 'desc' => 'Menggunakan tanda baca akhir yang baik.', 'color' => 'success'];
    } else {
        $score += 10;
        $details['tanda_baca'] = ['score' => 10, 'max' => 20, 'desc' => 'Tidak diakhiri tanda baca (?, :, atau .).', 'color' => 'warning'];
    }

    // 3. Unik & Tidak Kosong (20%)
    $opts = [trim($q['a']), trim($q['b']), trim($q['c']), trim($q['d'])];
    $uniqueOpts = array_unique(array_filter($opts));
    if (count($uniqueOpts) === 4) {
        $score += 20;
        $details['opsi_unik'] = ['score' => 20, 'max' => 20, 'desc' => 'Semua pilihan jawaban unik dan terisi.', 'color' => 'success'];
    } else {
        $score += count($uniqueOpts) * 5;
        $details['opsi_unik'] = ['score' => count($uniqueOpts) * 5, 'max' => 20, 'desc' => 'Ada pilihan jawaban yang kosong atau duplikat.', 'color' => 'danger'];
    }

    // 4. Keseimbangan Panjang Opsi (30%)
    $lens = array_map('strlen', $uniqueOpts);
    if (count($lens) > 1) {
        $avg = array_sum($lens) / count($lens);
        $variance = 0;
        foreach($lens as $l) $variance += pow($l - $avg, 2);
        $sd = sqrt($variance / count($lens));
        
        if ($sd < 15) { // Sangat seimbang
            $score += 30;
            $details['opsi_seimbang'] = ['score' => 30, 'max' => 30, 'desc' => 'Panjang pilihan jawaban sangat seimbang (tidak mencolok).', 'color' => 'success'];
        } elseif ($sd < 30) {
            $score += 20;
            $details['opsi_seimbang'] = ['score' => 20, 'max' => 30, 'desc' => 'Panjang pilihan jawaban cukup seimbang.', 'color' => 'warning'];
        } else {
            $score += 10;
            $details['opsi_seimbang'] = ['score' => 10, 'max' => 30, 'desc' => 'Panjang pilihan jawaban jomplang/tidak seimbang.', 'color' => 'danger'];
        }
    } else {
        $details['opsi_seimbang'] = ['score' => 0, 'max' => 30, 'desc' => 'Pilihan jawaban tidak memadai untuk dihitung.', 'color' => 'danger'];
    }

    return ['total' => $score, 'details' => $details];
}

$totalScore = 0;
$analyzedQuestions = [];
foreach ($questions as $q) {
    $analysis = calculateQuestionQuality($q);
    $totalScore += $analysis['total'];
    $q['analysis'] = $analysis;
    $analyzedQuestions[] = $q;
}
$avgScore = count($questions) > 0 ? round($totalScore / count($questions)) : 0;
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Detail Kualitas Soal - <?= htmlspecialchars($userParam) ?></title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="style.css">
    <style>
        .quality-card { margin-bottom: 1.5rem; padding: 1.5rem; }
        .score-badge { display: inline-block; padding: 0.5rem 1rem; border-radius: 999px; font-weight: bold; font-size: 1.2rem; }
        .score-badge.success { background: #dcfce7; color: #166534; }
        .score-badge.warning { background: #ffedd5; color: #9a3412; }
        .score-badge.danger { background: #fee2e2; color: #991b1b; }
        .indicator-item { display: flex; justify-content: space-between; align-items: center; padding: 0.75rem 0; border-bottom: 1px solid var(--border-color); }
        .indicator-item:last-child { border-bottom: none; }
        .indicator-score { font-weight: 600; }
        .text-success { color: #16a34a; }
        .text-warning { color: #d97706; }
        .text-danger { color: #dc2626; }
    </style>
</head>
<body>
    <div class="background-elements">
        <div class="blob blob-1"></div>
        <div class="blob blob-2"></div>
    </div>
    <main class="container" style="max-width: 800px; padding-bottom: 3rem;">
        <header class="header">
            <div style="font-size: 3rem; margin-bottom: 1rem;">📊</div>
            <h1>Detail Kualitas Soal</h1>
            <p><?= htmlspecialchars($userParam) ?></p>
        </header>

        <section class="glass-card" style="text-align: center; margin-bottom: 2rem;">
            <h2>Rata-rata Kualitas</h2>
            <?php
                $badgeClass = 'danger';
                if ($avgScore >= 80) $badgeClass = 'success';
                elseif ($avgScore >= 50) $badgeClass = 'warning';
            ?>
            <div class="score-badge <?= $badgeClass ?>" style="font-size: 2.5rem; margin: 1rem 0;">
                <?= $avgScore ?>%
            </div>
            <p style="color: var(--text-secondary);">Dari total <?= count($questions) ?> soal yang dibuat.</p>
        </section>

        <section>
            <h2 style="margin-bottom: 1rem;">Rincian Tiap Soal</h2>
            <?php if (count($analyzedQuestions) === 0): ?>
                <div class="glass-card"><p style="text-align:center;">Belum ada soal.</p></div>
            <?php else: ?>
                <?php foreach ($analyzedQuestions as $idx => $q): ?>
                    <?php 
                        $an = $q['analysis']; 
                        $qBadge = 'danger';
                        if ($an['total'] >= 80) $qBadge = 'success';
                        elseif ($an['total'] >= 50) $qBadge = 'warning';
                    ?>
                    <div class="glass-card quality-card">
                        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem;">
                            <div style="flex: 1; padding-right: 1rem;">
                                <div class="q-badge" style="display:inline-block; margin-bottom: 0.5rem; padding:0.2rem 0.5rem; font-size:0.8rem; border-radius:4px; background:var(--background-alt); font-weight: 600;">
                                    Soal #<?= count($questions) - $idx ?> (<?= htmlspecialchars($q['question_type'] == 'sensus_ekonomi' ? 'SE' : 'RT') ?>)
                                </div>
                                <h3 style="margin: 0; font-size: 1.1rem; line-height: 1.4; color: var(--text-primary);">
                                    <?= htmlspecialchars($q['question_text']) ?>
                                </h3>
                            </div>
                            <div class="score-badge <?= $qBadge ?>">
                                <?= $an['total'] ?>%
                            </div>
                        </div>

                        <!-- Indikator Detail -->
                        <div style="background: rgba(255,255,255,0.5); border-radius: 8px; padding: 1rem;">
                            <div class="indicator-item">
                                <div>
                                    <strong>Panjang Pertanyaan (30%)</strong><br>
                                    <small style="color: var(--text-secondary);"><?= $an['details']['panjang']['desc'] ?></small>
                                </div>
                                <span class="indicator-score text-<?= $an['details']['panjang']['color'] ?>">
                                    <?= $an['details']['panjang']['score'] ?>/30
                                </span>
                            </div>
                            
                            <div class="indicator-item">
                                <div>
                                    <strong>Tanda Baca (20%)</strong><br>
                                    <small style="color: var(--text-secondary);"><?= $an['details']['tanda_baca']['desc'] ?></small>
                                </div>
                                <span class="indicator-score text-<?= $an['details']['tanda_baca']['color'] ?>">
                                    <?= $an['details']['tanda_baca']['score'] ?>/20
                                </span>
                            </div>

                            <div class="indicator-item">
                                <div>
                                    <strong>Kelengkapan Pengecoh (20%)</strong><br>
                                    <small style="color: var(--text-secondary);"><?= $an['details']['opsi_unik']['desc'] ?></small>
                                </div>
                                <span class="indicator-score text-<?= $an['details']['opsi_unik']['color'] ?>">
                                    <?= $an['details']['opsi_unik']['score'] ?>/20
                                </span>
                            </div>

                            <div class="indicator-item">
                                <div>
                                    <strong>Keseimbangan Opsi (30%)</strong><br>
                                    <small style="color: var(--text-secondary);"><?= $an['details']['opsi_seimbang']['desc'] ?></small>
                                </div>
                                <span class="indicator-score text-<?= $an['details']['opsi_seimbang']['color'] ?>">
                                    <?= $an['details']['opsi_seimbang']['score'] ?>/30
                                </span>
                            </div>
                        </div>
                    </div>
                <?php endforeach; ?>
            <?php endif; ?>
        </section>

        <div style="text-align: center; margin-top: 2rem;">
            <a href="index.html" class="btn-secondary" style="display: inline-block; text-decoration: none; padding: 0.75rem 1.5rem; border-radius: 8px; font-weight: 600;">&larr; Kembali ke Home</a>
        </div>
    </main>
</body>
</html>
