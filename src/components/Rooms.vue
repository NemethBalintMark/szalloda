<script setup>

</script>

<template>
    <section class="mt-5">
        <div class="container">
            <p class="eyebrow">
                Áttekintés
            </p>
            <h2>Szobák elérhetősége</h2>
            <p class="subtitle">Válasszon időszakot a pontos foglalás megtekintéséhez.</p>
            <form class="mt-5">
                <div class="d-flex">
                    <div class="d-flex flex-column me-5">
                        <label class="pb-3">Érkezés</label>
                        <input type="date" class="form-control py-2">
                    </div>
                    <div class="d-flex flex-column me-5">
                        <label class="pb-3">Távozás</label>
                        <input type="date" class="form-control py-2">
                    </div>
                    <div class="d-flex flex-column me-5">
                        <label class="pb-3">Szobatípus</label>
                        <select class="form-select">
                            <option selected>Mindegyik</option>
                            <option value="1">Egyágyas</option>
                            <option value="2">Kétágyas</option>
                            <option value="3">Lakosztály</option>
                        </select>
                    </div>
                    <div class="d-flex mt-5">
                        <div class="form-check form-switch">
                            <input class="form-check-input" type="checkbox" role="switch">
                            <label class="form-check-label">Csak szabad szobák</label>
                        </div>
                    </div>
                </div>
            </form>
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

form label {
    font-weight: 500;
    color: rgb(0, 83, 0);
}

input[type="date"] {
    padding-right: 100px;
}

select {
    padding-right: 200px;
}

form {
    border: 1px solid #ccc;
    padding: 30px 40px;
    border-radius: 20px;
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
