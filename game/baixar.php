<?php
// baixar.php — sequential download delivery (alias externo fixo)
// Location: /Downloads/baixar.php
// Files:    /Downloads/download/eternal-lands-01.zip ... eternal-lands-99.zip
//           (fallbacks: /Downloads/eternal-lands-NN.zip, /download/eternal-lands-NN.zip)
// Requires: ?id=9digits (else 403, no download)
// State:    download_state.json (in same folder as baixar.php)
// Log:      download.log        (in same folder as baixar.php)
// A file is "considered downloaded" once >= 70% of its bytes are sent,
// then the next request serves the next file.
//
// OBS: o nome EXTERNO entregue ao usuário é SEMPRE "Eternal-Lands-1.8.4-Windows.zip",
//      independente de qual arquivo interno (eternal-lands-NN.zip) está sendo servido.

$stateFile      = __DIR__ . '/download_state.json';
$logFile        = __DIR__ . '/download.log';
$maxFiles       = 99;
$chunkSize      = 24576;
$thresholdPct   = 0.70;
$externalName   = 'Eternal-Lands-1.8.4-Windows.zip'; // nome fixo mostrado ao usuário

function blog($logFile, $dlId, $ip, $msg) {
    $ts = date('Y-m-d H:i:s');
    $line = "[$ts] [ID: $dlId] [IP: $ip] $msg\n";
    @file_put_contents($logFile, $line, FILE_APPEND | LOCK_EX);
}

function clientIp() {
    $ip = $_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['REMOTE_ADDR'] ?? 'unknown';
    $ip = trim(explode(',', $ip)[0]);
    $ip = preg_replace('/[^0-9a-fA-F:\.]/', '', $ip);
    return $ip === '' ? 'unknown' : $ip;
}

function readState($stateFile) {
    if (!is_file($stateFile)) return ['current' => 1];
    $fp = @fopen($stateFile, 'r');
    if (!$fp) return ['current' => 1];
    flock($fp, LOCK_SH);
    $json = stream_get_contents($fp);
    flock($fp, LOCK_UN);
    fclose($fp);
    $dec = json_decode($json, true);
    if (!is_array($dec) || !isset($dec['current'])) return ['current' => 1];
    return $dec;
}

function tryAdvance($stateFile, $expectedCurrent) {
    $sfp = @fopen($stateFile, 'c+');
    if (!$sfp) return false;
    flock($sfp, LOCK_EX);
    $raw = stream_get_contents($sfp);
    $st  = json_decode($raw, true);
    if (!is_array($st)) $st = ['current' => 1];
    $changed = false;
    if ((int)$st['current'] === $expectedCurrent) {
        $st['current'] = $expectedCurrent + 1;
        $st['last_advanced'] = date('Y-m-d H:i:s');
        ftruncate($sfp, 0);
        rewind($sfp);
        fwrite($sfp, json_encode($st, JSON_PRETTY_PRINT));
        $changed = true;
    }
    flock($sfp, LOCK_UN);
    fclose($sfp);
    return $changed;
}

function findZip($baseDir, $filename) {
    $paths = [
        $baseDir . '/download/' . $filename,
        $baseDir . '/' . $filename,
        $baseDir . '/../download/' . $filename,
    ];
    foreach ($paths as $p) {
        if (is_file($p)) return $p;
    }
    return null;
}

$idParam = $_GET['id'] ?? '';
$ip      = clientIp();

if (!preg_match('/^\d{9}$/', $idParam)) {
    $dlId = 'dl_' . uniqid();
    blog($logFile, $dlId, $ip, "REJECTED - invalid or missing id");
    http_response_code(403);
    header('Content-Type: text/plain; charset=utf-8');
    exit('403 Forbidden');
}

$state   = readState($stateFile);
$current = (int)$state['current'];
if ($current < 1) $current = 1;

if ($current > $maxFiles) {
    http_response_code(404);
    header('Content-Type: text/plain; charset=utf-8');
    exit('No more files available');
}

$filename = sprintf('eternal-lands-%02d.zip', $current); // nome INTERNO
$filepath = findZip(__DIR__, $filename);

if (!$filepath) {
    http_response_code(404);
    header('Content-Type: text/plain; charset=utf-8');
    exit('File not found: ' . $filename);
}

$filesize = filesize($filepath);
if ($filesize <= 0) {
    http_response_code(500);
    header('Content-Type: text/plain; charset=utf-8');
    exit('Empty file');
}

$dlId = 'dl_' . uniqid();

while (ob_get_level() > 0) { @ob_end_clean(); }
@ini_set('zlib.output_compression', '0');
@ini_set('output_buffering', '0');

// ============================================================
// AQUI ESTÁ A ÚNICA MUDANÇA REAL:
// o nome externo entregue ao usuário é SEMPRE o mesmo.
// ============================================================
header('Content-Type: application/zip');
header('Content-Disposition: attachment; filename="' . $externalName . '"');
header('Content-Length: ' . $filesize);
header('Cache-Control: no-store, no-cache, must-revalidate');
header('Pragma: no-cache');
header('X-Accel-Buffering: no');
header('X-Content-Type-Options: nosniff');

// loga qual arquivo interno está sendo servido sob qual nome externo
blog($logFile, $dlId, $ip,
    "START - Internal: $filename ($filesize bytes) | External: $externalName | [req_id: $idParam]");

$fp = @fopen($filepath, 'rb');
if (!$fp) {
    http_response_code(500);
    exit;
}

$sent           = 0;
$thresholdBytes = (int)ceil($filesize * $thresholdPct);
$advanced       = false;

while (!feof($fp)) {
    $chunk = fread($fp, $chunkSize);
    if ($chunk === false || $chunk === '') break;

    echo $chunk;
    @flush();

    $sent += strlen($chunk);

    $pct = (int)(($sent / $filesize) * 100);
    blog($logFile, $dlId, $ip, "PROGRESS - {$pct}% sent ($sent/$filesize bytes)");

    if (!$advanced && $sent >= $thresholdBytes) {
        tryAdvance($stateFile, $current);
        $advanced = true;
    }
}
fclose($fp);

if ($sent >= $filesize) {
    blog($logFile, $dlId, $ip, "COMPLETED - 100% sent successfully! (internal: $filename -> external: $externalName)");
} else {
    blog($logFile, $dlId, $ip, "ABORTED - $sent/$filesize bytes sent (internal: $filename)");
}