<script setup>

</script>

<template>
    <section class="mt-5" id="new">
        <div class="container">
            <div class="row">
                <div class="col-lg-6">
                    <p class="eyebrow">Foglaláskezelés</p>
                    <h2>Érkezéstől a távozásig, egyszerűen.</h2>
                    <p class="mt-3 subtitle">A rendszer automatikusan ellenőrzi a dátumakoat, a szoba kapacitását és az
                        esetleges ütközéseket.</p>
                    <ul>
                        <li><i class="bi bi-check-circle-fill"></i> Azonnali elérhetőség-ellenőrzés</li>
                        <li><i class="bi bi-check-circle-fill"></i> Biztonságos módosítás</li>
                        <li><i class="bi bi-check-circle-fill"></i> Egyértelmű visszajelzések</li>
                    </ul>
                </div>
                <div class="col-lg-6">
                    <div class="booking-card">

                        <div class="booking-header">
                            <p class="eyebrow">Gyors ügyintézés</p>
                            <h2>Új foglalás</h2>
                            <p class="booking-subtitle">
                                Minden mező kitöltése kötelező.
                            </p>
                        </div>

                        <form>
                            <div class="mb-4">
                                <label class="form-label">Vendég neve</label>

                                <div class="input-group d-flex flex-nowrap">
                                    <span class="input-group-text">
                                        <i class="bi bi-person"></i>
                                    </span>
                                    <input type="text" class="form-control" placeholder="pl. Kiss Júlia" required>
                                </div>
                            </div>

                            <div class="row g-3">
                                <div class="col-12 col-md-7">
                                    <label class="form-label">Szoba</label>
                                    <select class="form-select" required>
                                        <option value="" selected disabled>
                                            Válasszon szobát
                                        </option>
                                        <option value="101">101. szoba</option>
                                        <option value="102">102. szoba</option>
                                        <option value="103">103. szoba</option>
                                    </select>
                                </div>
                                <div class="col-12 col-md-5">
                                    <label class="form-label">Vendégek</label>
                                    <input type="number" class="form-control" value="1" min="1" required>
                                </div>
                                <div class="col-12 col-md-6">
                                    <label class="form-label">Érkezés</label>
                                    <input type="date" class="form-control" required>
                                </div>
                                <div class="col-12 col-md-6">
                                    <label class="form-label">Távozás</label>
                                    <input type="date" class="form-control" required>
                                </div>

                            </div>
                            <button type="submit" class="booking-submit mt-4">
                                <i class="bi bi-check-lg"></i>
                                Foglalás rögzítése
                            </button>

                        </form>

                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<style scoped>
.eyebrow {
    text-transform: uppercase;
    font-weight: 700;
    font-size: 12px;
    color: #dc923d;
    letter-spacing: 2px;
}

.subtitle {
    color: #5f5f5f;
    font-size: 15px;
}

.container {
    background-color: rgb(220, 146, 61, 0.2);
    padding: 30px;
    border-radius: 20px;
}

ul li {
    list-style-type: none;
    margin-bottom: 10px;
}

ul {
    padding-left: 0;
}

ul li i {
    color: #004200;
}


.booking-card {
    background: #fff;
    border: 1px solid #e2e8e4;
    border-radius: 20px;
    padding: 30px;
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.03);
}

.booking-header {
    margin-bottom: 32px;
}

.booking-header .eyebrow {
    color: #d99a48;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 1.5px;
    margin-bottom: 5px;
}

.booking-header h2 {
    font-family: "Lora", serif;
    color: #173b32;
    font-size: 30px;
    margin-bottom: 3px;
}

.booking-subtitle {
    color: #78838a;
    font-size: 16px;
    margin-bottom: 0;
}

.booking-card .form-label {
    display: block;
    color: #315b50;
    font-size: 14px;
    font-weight: 600;
    margin-bottom: 10px;
}

.booking-card .form-control,
.booking-card .form-select {
    min-height: 50px;
    border: 1px solid #d8e2dd;
    border-radius: 7px;
    color: #334155;
    font-size: 16px;
    padding: 10px 13px;
    box-shadow: none;
    width: 100%;
}

.booking-card .form-control:focus,
.booking-card .form-select:focus {
    border-color: #379e7d;
    box-shadow: 0 0 0 3px rgba(55, 158, 125, 0.12);
}

.booking-card .input-group-text {
    background: #f5f7f5;
    border: 1px solid #d8e2dd;
    color: #315b50;
    padding: 0 15px;
}

.booking-card .input-group .form-control {
    border-radius: 0 7px 7px 0;
}

.booking-card .input-group-text {
    border-radius: 7px 0 0 7px;
}

.booking-submit {
    width: 100%;
    min-height: 43px;
    background: #205e50;
    color: #fff;
    border: none;
    border-radius: 7px;
    font-size: 16px;
    font-weight: 600;
    transition: .2s;
}

.booking-submit:hover {
    background: #174a3e;
}

.booking-submit i {
    margin-right: 5px;
}
</style>
