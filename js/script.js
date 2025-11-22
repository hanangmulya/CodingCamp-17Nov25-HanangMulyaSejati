let namaUser = prompt("Masukkan nama kamu:");
if (namaUser === null || namaUser.trim() === "") {
    namaUser = "Guest";
}
document.getElementById("userName").innerText = namaUser;

document.getElementById("messageForm").addEventListener("submit", function(e) {
    e.preventDefault(); // agar tidak reload halaman

    let nama = document.getElementById("nama").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let pesan = document.getElementById("pesan").value.trim();

    if (nama === "" || email === "" || phone === "" || pesan === "") {
        alert("Semua field wajib diisi!");
        return;
    }

    if (!email.includes("@")) {
        alert("Email tidak valid!");
        return;
    }

    if (isNaN(phone)) {
        alert("Nomor telepon harus angka!");
        return;
    }

    document.getElementById("output").innerHTML = `
        <h3>Hasil Form:</h3>
        <p><strong>Nama:</strong> ${nama}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Pesan:</strong> ${pesan}</p>
    `;
});
