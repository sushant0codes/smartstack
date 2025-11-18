// frontend/src/services/api.js
// Keeps using 127.0.0.1 to avoid hostname issues on Windows.
export async function runQuery(query) {
  const url = "http://127.0.0.1:8000/api/process_query";

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query,
      requires_context: true
    })
  });

  if (!res.ok) {
    const text = await res.text();
    console.error("Backend ERROR:", res.status, text);
    throw new Error("Backend returned " + res.status);
  }

  return res.json();
}
