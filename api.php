<?php
header("Content-Type: application/json");

$input = json_decode(file_get_contents("php://input"), true);
$userMessage = $input["message"] ?? "";

$apiKey = "<YOUR_OPENROUTER_API_KEY>";

$data = [
  "model" => "deepseek/deepseek-chat-v3.1:free",
  "messages" => [
    ["role" => "system", "content" => "You are ShuroAI, a Personal AI Assistant. Always professional, friendly, and systematic."],
    ["role" => "user", "content" => $userMessage]
  ]
];

$ch = curl_init("https://openrouter.ai/api/v1/chat/completions");
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
  "Authorization: Bearer " . $apiKey,
  "Content-Type: application/json"
]);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($data));

$response = curl_exec($ch);
if(curl_errno($ch)){
  echo json_encode(["reply" => "API error: " . curl_error($ch)]);
  exit;
}
curl_close($ch);

$result = json_decode($response, true);
$reply = $result["choices"][0]["message"]["content"] ?? "Sorry, I couldn’t process that.";

echo json_encode(["reply" => $reply]);
?>