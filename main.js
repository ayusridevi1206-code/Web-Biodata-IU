// kode untuk menampilkan biodata
function tampilBiodata(){

  document.getElementById("biodata").innerHTML = `

  <p><strong>Nama:</strong> Ayu Sri Devi</p>
  <p><strong>Umur:</strong> 19 tahun</p>
  <p><strong>Alamat:</strong> Padang</p>
  <p><strong>Hobi:</strong></p> `;
}
// kode untuk mengimput dan menambah data hobi
function tambahHobi() {

  let input = document.getElementById("inputHobi").value;

  if (input !== "") {

    const daftarHobi = document.getElementById("daftarHobi");
    const itemBaru = document.createElement("li");
    itemBaru.textContent = input;
    daftarHobi.appendChild(itemBaru);
    document.getElementById("inputHobi").value = "";

    alert("Hobi berhasil ditambahkan!");
  }
}

function hapusHobi() {

  document.getElementById("daftarHobi").innerHTML = "";
  alert("semua hobi berhasil dihapus!");
}

// addEventListener

const tombolMode = document.getElementById("modeBtn");
const card = document.getElementById("biodataCard");

tombolMode.addEventListener("click", function () {
  card.classList.toggle("dark-mode");
});