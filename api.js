const API = "https://your-backend.onrender.com/api";

export async function getGold() {
  const res = await fetch(API + "/gold");
  const json = await res.json();
  return json.data;
}