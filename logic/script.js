document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('product-grid');
    const checklistContainer = document.getElementById('checklist-alat');
    const formBooking = document.getElementById('form-booking');
    // --- LOGIKA UNTUK HALAMAN DETAIL ---
const detailContainer = document.getElementById('detail-container');
if (detailContainer) {
    // 1. Ambil ID dari URL (contoh: ?id=2)
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    fetch('../data/1.json')
        .then(res => res.json())
        .then(data => {
            // 2. Cari produk yang ID-nya cocok
            const item = data.find(p => p.id === productId);

            if (item) {
                // 3. Tampilkan data ke HTML
                detailContainer.innerHTML = `
                    <div class="flex flex-col md:flex-row gap-10 bg-white p-8 rounded-3xl border">
                        <div class="flex-1">
                            <img src="${item.gambar}" class="w-full rounded-2xl shadow-sm" onerror="this.src='https://via.placeholder.com/500'">
                        </div>
                        <div class="flex-1 space-y-4">
                            <h2 class="text-4xl font-bold text-gray-800">${item.nama}</h2>
                            <p class="text-2xl text-green-600 font-bold">Rp ${item.harga.toLocaleString()}/hari</p>
                            <p class="text-gray-600 leading-relaxed">${item.deskripsi}</p>
                            <div class="pt-6">
                                <a href="booking.html" class="inline-block bg-green-600 text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-green-700 transition">Sewa Sekarang</a>
                            </div>
                        </div>
                    </div>
                `;
            } else {
                detailContainer.innerHTML = `<h2 class="text-center text-red-500">Produk tidak ditemukan!</h2>`;
            }
        })
        .catch(err => {
            console.error("Gagal memuat detail:", err);
            detailContainer.innerHTML = `<p class="text-center">Terjadi kesalahan saat memuat data.</p>`;
        });
}
    // 1. FUNGSI UNTUK HALAMAN KATALOG
    if (grid) {
        fetch('../data/1.json')
            .then(res => res.json())
            .then(data => {
                grid.innerHTML = ''; 
                data.forEach(item => {
                    grid.innerHTML += `
                        <div class="bg-white border rounded-2xl overflow-hidden hover:shadow-lg transition">
                            <img src="${item.gambar}" class="w-full h-52 object-cover" onerror="this.src='https://via.placeholder.com/300'">
                            <div class="p-6">
                                <h3 class="text-xl font-bold">${item.nama}</h3>
                                <p class="text-green-600 font-bold mt-1 text-lg">Rp ${item.harga.toLocaleString()}/hari</p>
                                <div class="flex gap-2 mt-5">
                                    <a href="detail.html?id=${item.id}" class="flex-1 text-center bg-gray-100 py-2 rounded-lg font-semibold">Detail</a>
                                    <a href="booking.html" class="flex-1 text-center bg-green-600 text-white py-2 rounded-lg font-semibold">Booking</a>
                                </div>
                            </div>
                        </div>`;
                });
            })
            .catch(err => console.error("Gagal memuat katalog:", err));
    }

    // 2. FUNGSI UNTUK HALAMAN BOOKING (CHECKLIST)
    if (checklistContainer) {
        fetch('../data/1.json')
            .then(res => res.json())
            .then(data => {
                checklistContainer.innerHTML = ''; 
                data.forEach(item => {
                    checklistContainer.innerHTML += `
                        <label class="flex items-center space-x-3 cursor-pointer p-2 hover:bg-green-50 rounded-md border border-gray-100">
                            <input type="checkbox" name="alat" value="${item.nama}" class="w-4 h-4 text-green-600 rounded">
                            <span class="text-sm font-medium">${item.nama} - Rp ${item.harga.toLocaleString()}</span>
                        </label>`;
                });
            })
            .catch(err => console.error("Gagal memuat checklist:", err));
    }

    // 3. HANDLE SUBMIT FORM
    if (formBooking) {
        formBooking.addEventListener('submit', (e) => {
            e.preventDefault();
            const checkboxes = document.querySelectorAll('input[name="alat"]:checked');
            const alatTerpilih = Array.from(checkboxes).map(cb => cb.value);

            if (alatTerpilih.length === 0) {
                alert("Silakan pilih minimal satu alat!");
                return;
            }

            alert("Booking Berhasil untuk: " + alatTerpilih.join(", "));
        });
    }
});