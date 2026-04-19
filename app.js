import { getGold } from "./api.js";

async function load() {
  try {
    const data = await getGold();

    document.getElementById("price").textContent =
      data.gramMAD24 + " درهم/غرام";

  } catch (e) {
    document.getElementById("price").textContent = "خطأ";
  }
}

load();