let total = 0;

const receiptNumber = Math.floor(Math.random() * 100000);
const today = new Date().toLocaleDateString("id-ID", {
  day: "2-digit",
  month: "long",
  year: "numeric"
});

document.getElementById("meta").innerText =
  `No: ${receiptNumber}\n${today}`;

function rupiah(x) {
  return x.toLocaleString("id-ID");
}

function tambah() {
  const item = document.getElementById("item").value;
  const price = Number(document.getElementById("price").value);
  const qty = Number(document.getElementById("qty").value);

  if (!item || !price || !qty) {
    alert("isi dulu njir");
    return;
  }

  const subtotal = price * qty;
  total += subtotal;

  const li = document.createElement("li");
  li.textContent = `${item} x${qty}  Rp ${rupiah(subtotal)}`;
  document.getElementById("list").appendChild(li);

  document.getElementById("total").textContent = rupiah(total);

  document.getElementById("item").value = "";
  document.getElementById("price").value = "";
  document.getElementById("qty").value = "";
}

function download() {
  html2canvas(document.getElementById("receipt")).then(canvas => {
    const link = document.createElement("a");
    link.download = "receipt.png";
    link.href = canvas.toDataURL();
    link.click();
  });
}
