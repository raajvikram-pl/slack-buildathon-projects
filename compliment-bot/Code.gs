function doPost(e) {
  const compliments = [
    "You're doing an amazing job today—keep crushing it! 🚀",
    "Your focus and problem-solving skills are next level! 💡",
    "The team is lucky to have you around! ⭐"
  ];
  const msg = compliments[Math.floor(Math.random() * compliments.length)];

  const payload = {
    response_type: "in_channel",
    text: msg
  };

  return ContentService.createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
