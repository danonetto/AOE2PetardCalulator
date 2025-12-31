export async function getTables() {
  const res = await fetch("http://127.0.0.1:5000/tables");
  const data = await res.json();
  console.log("Ages:", data.ages);
  console.log("Buildings:", data.buildings);
  return data;
}
