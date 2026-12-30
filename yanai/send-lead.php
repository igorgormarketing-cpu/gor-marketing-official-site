<?php
/**
 * GOR MARKETING — Guaranteed Resend API + CRM Lead Delivery for yanai-ins.co.il (v3.0)
 * 1) Sends instant RTL Hebrew email via Resend API (key stored outside public_html at ../.resend_key).
 *    Primary: From leads@gormarketing.com -> To alon@yanai-ins.co.il + Bcc gmarketingsupp@gmail.com.
 *    Fail-safe fallback (while domain DNS verifies): onboarding@resend.dev -> gmarketingsupp@gmail.com.
 * 2) Syncs server-side to GOR CRM Supabase (submit-lead -> leads + notifications + bot_events).
 * 3) Writes fail-safe backup log outside public_html (../yanai_leads_backup.jsonl).
 */
declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');

$allowedHosts = ['yanai-ins.co.il', 'www.yanai-ins.co.il'];
$origin  = $_SERVER['HTTP_ORIGIN']  ?? '';
$referer = $_SERVER['HTTP_REFERER'] ?? '';

$originHost  = $origin  ? strtolower((string) parse_url($origin,  PHP_URL_HOST)) : '';
$refererHost = $referer ? strtolower((string) parse_url($referer, PHP_URL_HOST)) : '';
$isAllowed   = in_array($originHost, $allowedHosts, true) || in_array($refererHost, $allowedHosts, true);

if ($originHost && in_array($originHost, $allowedHosts, true)) {
    header('Access-Control-Allow-Origin: https://' . $originHost);
    header('Vary: Origin');
}
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') { http_response_code(204); exit; }
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') { http_response_code(405); echo json_encode(['ok' => false, 'error' => 'Method not allowed']); exit; }
if (!$isAllowed) { http_response_code(403); echo json_encode(['ok' => false, 'error' => 'Forbidden origin']); exit; }

$raw = file_get_contents('php://input');
if ($raw === false || strlen($raw) > 15000) { http_response_code(400); echo json_encode(['ok' => false, 'error' => 'Invalid payload']); exit; }
$data = json_decode($raw, true);
if (!is_array($data)) { http_response_code(400); echo json_encode(['ok' => false, 'error' => 'Bad JSON']); exit; }
if (!empty($data['website_hp'])) { echo json_encode(['ok' => true, 'mail_sent' => false]); exit; }

$cleanLine = static function ($val, int $max): string {
    $s = is_string($val) ? $val : '';
    $s = preg_replace('/[\r\n\x00-\x1F\x7F]+/u', ' ', $s) ?? '';
    return mb_substr(trim($s), 0, $max, 'UTF-8');
};
$cleanText = static function ($val, int $max): string {
    $s = is_string($val) ? $val : '';
    $s = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]+/u', ' ', $s) ?? '';
    return mb_substr(trim($s), 0, $max, 'UTF-8');
};

$name  = $cleanLine($data['name']  ?? '', 120);
$phone = $cleanLine($data['phone'] ?? '', 40);
$email = $cleanLine($data['email'] ?? '', 160);
$notes = $cleanText($data['notes'] ?? '', 2000);
$page  = $cleanLine($data['page']  ?? 'index.html', 180);

$digits = preg_replace('/[^0-9]/', '', $phone) ?? '';
if (mb_strlen($name, 'UTF-8') < 2 || strlen($digits) < 9) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'נא להזין שם מלא ומספר טלפון תקין'], JSON_UNESCAPED_UNICODE);
    exit;
}

$TO_EMAIL   = 'alon@yanai-ins.co.il';
$BCC_EMAIL  = 'gmarketingsupp@gmail.com';
$FROM_EMAIL = 'leads@gormarketing.com';

date_default_timezone_set('Asia/Jerusalem');
$dateStr = date('d/m/Y');
$timeStr = date('H:i');
$pageUrl = 'https://yanai-ins.co.il/' . ltrim($page, '/');
$ip      = $cleanLine($_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['REMOTE_ADDR'] ?? '', 80);
$ua      = $cleanLine($_SERVER['HTTP_USER_AGENT'] ?? '', 250);

// 1. Fail-safe backup log outside public_html
try {
    $logFile = dirname(__DIR__) . '/yanai_leads_backup.jsonl';
    $logRow = json_encode(['ts' => date('c'), 'name' => $name, 'phone' => $phone, 'email' => $email, 'notes' => $notes, 'page' => $pageUrl, 'ip' => $ip], JSON_UNESCAPED_UNICODE);
    if ($logRow !== false) @file_put_contents($logFile, $logRow . "\n", FILE_APPEND | LOCK_EX);
} catch (\Throwable $e) {}

// 2. Build RTL HTML email
$esc = static fn(string $v): string => htmlspecialchars($v, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$subjectText = 'פנייה חדשה מהאתר - ינאי סוכנות לביטוח (' . $name . ')';
$phoneHref   = preg_replace('/[^0-9+]/', '', $phone) ?? $phone;
$emailRow    = $email !== '' ? '<p style="margin:6px 0;"><strong>דוא&quot;ל:</strong> <a href="mailto:' . $esc($email) . '">' . $esc($email) . '</a></p>' : '<p style="margin:6px 0;"><strong>דוא&quot;ל:</strong> לא הוזן</p>';
$notesRow    = $notes !== '' ? '<p style="margin:6px 0;"><strong>תוכן הפנייה:</strong><br>' . nl2br($esc($notes)) . '</p>' : '';

$bodyHtml = '<!DOCTYPE html><html dir="rtl" lang="he"><head><meta charset="UTF-8"></head>'
    . '<body dir="rtl" style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.7;color:#111827;direction:rtl;text-align:right;margin:0;padding:16px;background:#f8fafc;">'
    . '<div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:10px;padding:20px 24px;">'
    . '<h2 style="margin:0 0 14px;font-size:18px;color:#0f172a;border-bottom:2px solid #6b46c1;padding-bottom:8px;">פנייה חדשה מאתר ינאי סוכנות לביטוח</h2>'
    . '<p style="margin:6px 0;"><strong>שם:</strong> ' . $esc($name) . '</p>'
    . '<p style="margin:6px 0;"><strong>טלפון:</strong> <a href="tel:' . $esc($phoneHref) . '" dir="ltr" style="unicode-bidi:embed;">' . $esc($phone) . '</a></p>'
    . $emailRow . $notesRow
    . '<hr style="border:none;border-top:1px solid #e2e8f0;margin:16px 0;">'
    . '<p style="margin:4px 0;font-size:13px;color:#475569;"><strong>תאריך:</strong> ' . $esc($dateStr) . ' · <strong>שעה:</strong> ' . $esc($timeStr) . '</p>'
    . '<p style="margin:4px 0;font-size:13px;color:#475569;"><strong>קישור לעמוד:</strong> <a href="' . $esc($pageUrl) . '">' . $esc($pageUrl) . '</a></p>'
    . '<p style="margin:4px 0;font-size:12px;color:#64748b;"><strong>IP השולח:</strong> ' . $esc($ip) . '</p>'
    . '</div></body></html>';

// 3. Send via Resend API
$resendKey = trim((string) @file_get_contents(dirname(__DIR__) . '/.resend_key'));
$mailSent  = false;
$mailMode  = 'none';
$resendId  = null;

$sendViaResend = static function (array $payload) use ($resendKey): array {
    $ch = curl_init('https://api.resend.com/emails');
    curl_setopt_array($ch, [
        CURLOPT_POST           => true,
        CURLOPT_POSTFIELDS     => json_encode($payload, JSON_UNESCAPED_UNICODE),
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT        => 8,
        CURLOPT_HTTPHEADER     => [
            'Authorization: Bearer ' . $resendKey,
            'Content-Type: application/json',
        ],
    ]);
    $resp = curl_exec($ch);
    $code = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    $decoded = is_string($resp) ? json_decode($resp, true) : null;
    return ['ok' => ($code >= 200 && $code < 300), 'code' => $code, 'data' => $decoded];
};

if ($resendKey !== '' && function_exists('curl_init')) {
    $primaryPayload = [
        'from'     => 'ינאי סוכנות לביטוח <' . $FROM_EMAIL . '>',
        'to'       => [$TO_EMAIL],
        'bcc'      => [$BCC_EMAIL],
        'subject'  => $subjectText,
        'html'     => $bodyHtml,
        'reply_to' => ($email !== '' && filter_var($email, FILTER_VALIDATE_EMAIL)) ? $email : $TO_EMAIL,
    ];
    $r1 = $sendViaResend($primaryPayload);
    if ($r1['ok']) {
        $mailSent = true;
        $mailMode = 'resend_verified_domain';
        $resendId = $r1['data']['id'] ?? null;
    } else {
        // Fallback while gormarketing.com DNS verifies -> delivers immediately to owner Gmail so ZERO leads are lost
        $fallbackPayload = [
            'from'     => 'ינאי סוכנות לביטוח <onboarding@resend.dev>',
            'to'       => [$BCC_EMAIL],
            'subject'  => '[ליד ינאי] ' . $subjectText,
            'html'     => $bodyHtml,
            'reply_to' => ($email !== '' && filter_var($email, FILTER_VALIDATE_EMAIL)) ? $email : $TO_EMAIL,
        ];
        $r2 = $sendViaResend($fallbackPayload);
        if ($r2['ok']) {
            $mailSent = true;
            $mailMode = 'resend_fallback_owner';
            $resendId = $r2['data']['id'] ?? null;
        }
    }
}

// 4. Sync to GOR CRM Supabase (submit-lead -> leads + notifications + bot_events)
$crmSaved = false;
try {
    $crmPayload = json_encode([
        'name'    => $name,
        'phone'   => $phone,
        'email'   => $email,
        'company' => 'ליד מאתר ינאי סוכנות לביטוח',
        'service' => 'ינאי סוכנות לביטוח',
        'message' => ($notes !== '' ? $notes . "\n" : '') . 'עמוד: ' . $pageUrl,
        'source'  => 'yanai-ins.co.il (' . $page . ')',
    ], JSON_UNESCAPED_UNICODE);

    if ($crmPayload !== false && function_exists('curl_init')) {
        $ch = curl_init('https://flddxrssxeuahcvmnnbx.supabase.co/functions/v1/submit-lead');
        curl_setopt_array($ch, [
            CURLOPT_POST           => true,
            CURLOPT_POSTFIELDS     => $crmPayload,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_TIMEOUT        => 6,
            CURLOPT_HTTPHEADER     => ['Content-Type: application/json', 'Origin: https://yanai-ins.co.il'],
        ]);
        curl_exec($ch);
        $crmCode = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);
        $crmSaved = ($crmCode >= 200 && $crmCode < 300);
    }
} catch (\Throwable $e) {}

echo json_encode([
    'ok'        => ($mailSent || $crmSaved),
    'mail_sent' => $mailSent,
    'mail_mode' => $mailMode,
    'resend_id' => $resendId,
    'crm_saved' => $crmSaved,
    'date'      => $dateStr . ' ' . $timeStr,
], JSON_UNESCAPED_UNICODE);
