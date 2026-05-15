<?php
/**
 * PHP Mailer API for AK Construction
 * 
 * This script handles form submissions from the React frontend.
 * It uses PHPMailer to send emails securely via SMTP.
 * 
 * Instructions:
 * 1. Download PHPMailer from: https://github.com/PHPMailer/PHPMailer
 * 2. Place the PHPMailer files in a 'phpmailer' folder in the same directory as this script.
 * 3. Update the SMTP configuration below.
 */

// Allow from any origin (Security Note: You should specify your actual domain here)
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(["status" => "error", "message" => "Invalid request method."]);
    exit();
}

// Load PHPMailer classes
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;
use PHPMailer\PHPMailer\SMTP;

// Path to PHPMailer (Adjust if necessary)
require __DIR__ . '/phpmailer/src/Exception.php';
require __DIR__ . '/phpmailer/src/PHPMailer.php';
require __DIR__ . '/phpmailer/src/SMTP.php';

// Get JSON data from request body
$inputData = json_decode(file_get_contents("php://input"), true);

if (!$inputData) {
    echo json_encode(["status" => "error", "message" => "No data provided."]);
    exit();
}

$fullName = $inputData['fullName'] ?? '';
$phone = $inputData['phone'] ?? '';
$email = $inputData['email'] ?? '';
$message = $inputData['message'] ?? '';

// Basic Validation
if (empty($fullName) || empty($email) || empty($message)) {
    echo json_encode(["status" => "error", "message" => "Please fill in all required fields."]);
    exit();
}

$mail = new PHPMailer(true);

try {
    // --- SMTP Settings ---
    $mail->isSMTP();
    $mail->Host       = 'smtp.gmail.com'; 
    $mail->SMTPAuth   = true;
    $mail->Username   = 'taskenginembw@gmail.com'; 
    $mail->Password   = 'rgxi vkao aqli pafs'; 
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port       = 587;

    // --- Recipients ---
    $mail->setFrom('taskenginembw@gmail.com', 'AK Construction Website');
    $mail->addAddress('info@akconstructions.in', 'AK Construction Info'); 
    $mail->addReplyTo($email, $fullName);

    // --- Content ---
    $mail->isHTML(true);
    $mail->Subject = 'New Contact Form Submission: ' . $fullName;
    
    $bodyContent = "
        <h2>New Contact Message</h2>
        <p><strong>Full Name:</strong> {$fullName}</p>
        <p><strong>Phone:</strong> {$phone}</p>
        <p><strong>Email:</strong> {$email}</p>
        <p><strong>Message:</strong><br>{$message}</p>
    ";
    
    $mail->Body    = $bodyContent;
    $mail->AltBody = "New Message from {$fullName}\nPhone: {$phone}\nEmail: {$email}\nMessage: {$message}";

    $mail->send();
    echo json_encode(["status" => "success", "message" => "Message sent successfully!"]);

} catch (Exception $e) {
    echo json_encode(["status" => "error", "message" => "Message could not be sent. Mailer Error: {$mail->ErrorInfo}"]);
}
?>
