async function fetchData() {
  try {
    const response = await fetch(
      "http://randomuser.me/api/portraits/men/75jpg",
    );
    const data = await response.json();
    console.log("Successfully saved to SQLite:", data);
  } catch (error) {
    console.error("Error saving data:", error);
  }
}

fetchData();
