async function searchChatGPTOnWikipedia() {
  const url = "https://en.wikipedia.org/w/api.php";
  const params = new URLSearchParams({
    action: "query",
    list: "search",
    srlimit: 20,
    format: "json",
    origin: "*",
    srsearch: "plantain"
  });

  const response = await fetch(`${url}?${params.toString()}`, {
    method: "GET"
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const data = await response.json();
  console.log(data);
  return data;
}

// Use it
searchChatGPTOnWikipedia()
  .then(data => {
    console.log("Search results:", data.query.search[0].snippet);
  })
  .catch(err => {
    console.error("Error:", err);
  });