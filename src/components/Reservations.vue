<script setup>

</script>

<template>
    <section class="mt-5" id="res">
        <div class="container">
            <p class="eyebrow">Nyilvántartás</p>
            <h2>Aktív foglalások</h2>
            <div class="row">
                <div class="col-lg-6">
                    <p class="subtitle">Érkezési dátum szerint rendezve.</p>
                </div>
                <div class="col-lg-6 mb-5">
                    <div class="position-relative">
                        <i class="bi bi-search position-absolute top-50 start-0 translate-middle-y ms-3 text-muted"></i>
                        <input type="text" class="form-control ps-5 py-2" placeholder="Keresés vendégnév alapján...">
                    </div>
                </div>
            </div>
            <div class="table-card shadow-sm">
                <div class="table-responsive">
                    <table class="table align-middle mb-0 custom-table">
                        <thead>
                            <tr>
                                <th class="ps-4">Azonosító</th>
                                <th>Vendég</th>
                                <th>Szoba</th>
                                <th>Időszak</th>
                                <th>Fő</th>
                                <th class="text-end pe-4">Műveletek</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td class="ps-4 fw-bold id-col">#1001</td>
                                <td class="fw-bold text-dark">Kovács Anna</td>
                                <td>
                                    <div class="fw-medium text-dark">101</div>
                                    <div class="room-type">Egyágyas</div>
                                </td>
                                <td class="text-dark">
                                    2026. dec. 2. <span class="text-muted mx-1">&rarr;</span> 2026. dec. 5.
                                </td>
                                <td class="text-dark">1</td>
                                <td class="text-end pe-4">
                                    <button class="btn btn-outline-primary btn-action me-2" title="Szerkesztés">
                                        <i class="bi bi-pencil"></i>
                                    </button>
                                    <button class="btn btn-outline-danger btn-action" title="Törlés">
                                        <i class="bi bi-trash"></i>
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </section>
</template>

<style scoped>
.eyebrow {
    font-size: 16px;
    font-weight: 700;
    color: #205e50;
}

.eyebrow, th {
    text-transform: uppercase;
}

.subtitle {
    color: #5f5f5f;
}

.table-card {
    background: #ffffff;
    border-radius: 12px;
    border: 1px solid #eceef0;
    overflow: hidden;
}

.custom-table thead th {
    background-color: #f8f9fa;
    color: #8898aa;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.5px;
    padding-top: 16px;
    padding-bottom: 16px;
    border-bottom: 1px solid #eceef0;
}

.custom-table tbody td {
    padding-top: 18px;
    padding-bottom: 18px;
    border-bottom: 1px solid #f2f4f6;
    font-size: 15px;
}

.custom-table tbody tr:last-child td {
    border-bottom: none;
}

.custom-table tbody tr:hover {
    background-color: #fcfdfd;
}

.id-col {
    color: #205e50;
}

.room-type {
    font-size: 13px;
    color: #8898aa;
}

.btn-action {
    width: 34px;
    height: 34px;
    padding: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 6px;
    font-size: 14px;
}
</style>
