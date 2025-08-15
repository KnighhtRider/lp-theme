<?php
// Collect form data
$data = $_POST;

// The Rera API URL
$reraUrl = 'http://reraonline.com/app/submit.php';

// Initialize cURL to send data to the Rera API
$ch = curl_init($reraUrl);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, http_build_query($data));
curl_setopt($ch, CURLOPT_HTTPHEADER, array("Cache-Control: no-cache"));

// Execute the request and capture the response
$response = curl_exec($ch);

// Check for errors
if ($response === false) {
    echo 'Error: ' . curl_error($ch);
} else {
    // Redirect to the thank-you page
    header('Location: thanks.html');
    exit();
}

// Close the cURL session
curl_close($ch);
?>
