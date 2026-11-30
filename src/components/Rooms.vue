<script setup>

</script>

<template>
    <section class="mt-5" id="rooms">
        <div class="container">
            <p class="eyebrow">
                Áttekintés
            </p>
            <h2>Szobák elérhetősége</h2>
            <p class="subtitle">Válasszon időszakot a pontos foglalás megtekintéséhez.</p>
            <div class="row">
                <div class="col-lg-12">

                    <form class="filter-form mt-5">
                        <div class="row g-3 align-items-end">

                            <div class="col-12 col-md-6 col-lg-3">
                                <label class="form-label">Érkezés</label>
                                <input type="date" class="form-control">
                            </div>

                            <div class="col-12 col-md-6 col-lg-3">
                                <label class="form-label">Távozás</label>
                                <input type="date" class="form-control">
                            </div>

                            <div class="col-12 col-md-6 col-lg-3">
                                <label class="form-label">Szobatípus</label>
                                <select class="form-select">
                                    <option selected>Mindegyik</option>
                                    <option value="1">Egyágyas</option>
                                    <option value="2">Kétágyas</option>
                                    <option value="3">Lakosztály</option>
                                </select>
                            </div>

                            <div class="col-12 col-md-6 col-lg-3">
                                <div class="form-check form-switch filter-switch">
                                    <input class="form-check-input" type="checkbox" role="switch" id="availableRooms">
                                    <label class="form-check-label" for="availableRooms">
                                        Csak szabad szobák
                                    </label>
                                </div>
                            </div>

                        </div>
                    </form>

                </div>
            </div>
            <div class="mt-5">
                <div class="room-card">
                    <div class="d-flex justify-content-between align-items-center">
                        <div class="room-icon">
                            <i class="bi bi-person"></i>
                        </div>

                        <span class="room-status">
                            <i class="bi bi-circle-fill"></i>
                            Szabad
                        </span>
                    </div>
                    <div class="room-category">
                        EGYÁGYAS
                    </div>

                    <h5 class="room-title">
                        101. szoba
                    </h5>
                    <div class="room-info d-flex justify-content-between align-items-center">
                        <span>
                            <i class="bi bi-people"></i>
                            1 fő
                        </span>

                        <span class="room-price">
                            18 900 Ft / éj
                        </span>
                    </div>
                    <button class="room-button">
                        Szoba foglalása
                    </button>

                </div>
            </div>
        </div>
    </section>
</template>

<style scoped>
.eyebrow {
    text-transform: uppercase;
    font-size: 16px;
    font-weight: 700;
}

.subtitle,
.eyebrow,
form label {
    color: #5f5f5f;
}

.filter-form {
    border: 1px solid #e2e8e4;
    padding: 30px;
    border-radius: 20px;
    background: #fff;
}

.filter-form label {
    font-weight: 500;
    color: #005300;
    margin-bottom: 10px;
}

.filter-form .form-control,
.filter-form .form-select {
    min-height: 45px;
    border-color: #dce4df;
    border-radius: 8px;
    font-size: 14px;
    width: 100%;
}

.filter-form .form-control:focus,
.filter-form .form-select:focus {
    border-color: #379e7d;
    box-shadow: 0 0 0 3px rgba(55, 158, 125, 0.12);
}

.filter-switch {
    min-height: 45px;
    display: flex;
    align-items: center;
    gap: 10px;
}

.filter-switch .form-check-input {
    margin: 0;
    cursor: pointer;
    flex-shrink: 0;
}

.filter-switch .form-check-label {
    margin: 0;
    font-size: 14px;
    white-space: nowrap;
}

.room-card {
    width: 100%;
    max-width: 270px;
    background: #fff;
    border: 1px solid #e1e9e5;
    border-top: 3px solid #379e7d;
    border-radius: 15px;
    padding: 13px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02);
}

.room-icon {
    width: 39px;
    height: 39px;
    border-radius: 12px;
    background: #e8f2ee;
    color: #176552;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 17px;
}

.room-status {
    background: #e5f4ee;
    color: #24775e;
    font-size: 10px;
    font-weight: 600;
    padding: 5px 10px;
    border-radius: 20px;
}

.room-status i {
    font-size: 7px;
    margin-right: 3px;
}

.room-category {
    color: #dc923d;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 1px;
    margin-top: 12px;
    margin-bottom: 3px;
}

.room-title {
    color: #172c3e;
    font-size: 19px;
    font-weight: 500;
    margin: 0;
}

.room-info {
    margin-top: 13px;
    margin-bottom: 14px;
    font-size: 11px;
    color: #637580;
}

.room-price {
    color: #526c7b;
    font-weight: 600;
    font-size: 11px;
}

.room-button {
    width: 100%;
    background: #205e50;
    color: white;
    border: none;
    border-radius: 5px;
    padding: 7px 10px;
    font-size: 13px;
    transition: .2s;
}

.room-button:hover {
    background: #174a3e;
    color: white;
}
</style>
