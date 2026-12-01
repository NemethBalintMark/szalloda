<script setup>
import Rooms from './components/Rooms.vue';
import { RoomsData } from './data/RoomsData';
import Room from './classes/Room';
import { computed, ref } from 'vue';
import { FoglalasData } from './data/FoglalasData.js';
import Foglalas from './classes/Foglalas.js';
import NewReservation from './components/NewReservation.vue';
import Reservations from './components/Reservations.vue';

const szobak = ref([])
const foglalasok = ref([])
const kivalasztottSzoba = ref('')
const kivalasztottErkezes = ref('')
const kivalasztottTavozas = ref('')


const init = () => {
    for (let i = 0; i < RoomsData.length; i++) {
        szobak.value.push(new Room(RoomsData[i].szobaszam, RoomsData[i].szobatipus, RoomsData[i].ferohely, RoomsData[i].ejszakaAr))
    }
}

const foglalasInit = () => {
    for (let i = 0; i < FoglalasData.length; i++) {
        foglalasok.value.push(new Foglalas(100 + i, FoglalasData[i].nev, FoglalasData[i].szobaszam, FoglalasData[i].erkezesDatuma, FoglalasData[i].tavozasDatuma, FoglalasData[i].vendegekSzama))

    }
}

const datumTisztitas = (datum) => {
    if (!datum) return ''
    return String(datum)
        .replaceAll(' ', '')
        .replace(/\.$/, '')
        .replaceAll('.', '-')
}


const maiDatum = new Date().toLocaleDateString('sv-SE')

const szabadSzobakSzama = computed(() => {
    return szobak.value.filter(szoba => {
        return !foglalasok.value.some(foglalas => {
            if (
                String(foglalas.getSzobaszam()) !==
                String(szoba.getSzobaszam())
            ) {
                return false
            }

            const erkezes = datumTisztitas(foglalas.getErkezesDatuma())
            const tavozas = datumTisztitas(foglalas.getTavozasDatuma())

            return maiDatum >= erkezes && maiDatum < tavozas
        })
    }).length
})

init()
foglalasInit()
</script>

<template>

    <header class="main-header">
        <nav class="navbar navbar-expand-lg">
            <div class="container">

                <a class="navbar-brand d-flex align-items-center" href="#">
                    <img src="./assets/logo.png" class="logo" alt="Hotel">
                    <span>HOTEL</span>
                </a>

                <button class="navbar-toggler" type="button" data-bs-toggle="collapse"
                    data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent"
                    aria-expanded="false" aria-label="Menü megnyitása">
                    <span class="navbar-toggler-icon"></span>
                </button>

                <div class="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-3">

                        <li class="nav-item">
                            <a class="nav-link active" href="#rooms">Szobák</a>
                        </li>

                        <li class="nav-item">
                            <a class="nav-link" href="#res">Foglalások</a>
                        </li>

                        <li class="nav-item">
                            <a class="btn booking-btn" href="#new">
                                <i class="bi bi-plus-lg"></i>
                                Új foglalás
                            </a>
                        </li>

                    </ul>
                </div>
            </div>
        </nav>
        <div class="hero-section">
            <div class="container">
                <div class="row align-items-center gy-5">

                    <div class="col-lg-6">
                        <span class="eyebrow">
                            <i class="bi bi-sun"></i>
                            Recepciós munkafelület
                        </span>

                        <h1>
                            Minden foglalás.
                            <br>
                            <span>Egy helyen.</span>
                        </h1>

                        <p class="hero-subtitle">
                            Tekintse át a szobák állapotát, kezelje a vendégek
                            foglalásait gyorsan és magabiztosan.
                        </p>
                    </div>

                    <div class="col-lg-6">
                        <div class="stats-container">

                            <div class="stat-item">
                                <h3>{{ szobak.length }}</h3>
                                <span>Összes szoba</span>
                            </div>

                            <div class="stat-item">
                                <h3>{{ foglalasok.length }}</h3>
                                <span>Foglalás</span>
                            </div>

                            <div class="stat-item">
                                <h3>{{ szabadSzobakSzama }}</h3>
                                <span>Szabad szoba</span>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </div>
    </header>

    <main>
        <Rooms :szobak="szobak" :foglalasok="foglalasok" @szoba-kivalasztva="(adatok) => {
            kivalasztottSzoba = adatok.szobaszam
            kivalasztottErkezes = adatok.erkezes
            kivalasztottTavozas = adatok.tavozas
        }" />

        <NewReservation :szobak="szobak" :foglalasok="foglalasok" :kivalasztott-szoba="kivalasztottSzoba"
            :kivalasztott-erkezes="kivalasztottErkezes" :kivalasztott-tavozas="kivalasztottTavozas" />
        <Reservations :foglalasok="foglalasok" />
    </main>
    <footer class="py-3 mt-5">
        <div class="container d-flex justify-content-between pt-3">
            <p>&copy; 2026 Harmónia Hotel</p>
            <p>Recepciós foglaláskezelő</p>
        </div>
    </footer>
</template>

<style scoped>
footer {
    color: #9c9b9b;
}

.main-header,
footer {
    background: #005300;
}

.main-header .navbar {
    background: #004200;
    padding: 14px 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.logo {
    width: 43px;
    height: 43px;
    object-fit: contain;
    margin-right: 12px;
}

.navbar-brand {
    color: #fff !important;
    font-weight: 700;
    letter-spacing: 2px;
    font-size: 19px;
}

.navbar-nav .nav-link {
    color: rgba(255, 255, 255, 0.75);
    font-size: 14px;
    transition: .2s;
}

.navbar-nav .nav-link:hover,
.navbar-nav .nav-link.active {
    color: #fff;
}

.booking-btn {
    background: #f4f1e8;
    color: #005300;
    padding: 10px 18px;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 600;
    transition: .2s;
}

.booking-btn:hover {
    background: #e4cf10;
    color: #003d00;
}

.navbar-toggler {
    border-color: rgba(255, 255, 255, 0.3);
}

.navbar-toggler:focus {
    box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.15);
}

.navbar-toggler-icon {
    filter: brightness(0) invert(1);
}

.hero-section {
    padding: 75px 0 90px;
    background: linear-gradient(135deg, #005300, #003d25);
}

.eyebrow {
    color: #e3b44e;
    font-size: 13px;
    text-transform: uppercase;
    font-weight: 700;
    letter-spacing: 1.5px;
}

.eyebrow i {
    margin-right: 5px;
}

.hero-section h1 {
    margin-top: 25px;
    font-size: clamp(36px, 5vw, 55px);
    line-height: 1.2;
    color: #fff;
    font-weight: 400;
}

.hero-section h1 span {
    font-family: "Lora", serif;
    font-style: italic;
    color: #e4cf10;
}

.hero-subtitle {
    max-width: 470px;
    margin-top: 20px;
    color: rgba(255, 255, 255, 0.7);
    line-height: 1.8;
    font-size: 15px;
}

.stats-container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.15);
    border-radius: 16px;
    padding: 25px 15px;
    backdrop-filter: blur(10px);
}

.stat-item {
    text-align: center;
    color: white;
    padding: 5px;
}

.stat-item+.stat-item {
    border-left: 1px solid rgba(255, 255, 255, 0.15);
}

.stat-item h3 {
    font-size: 32px;
    font-weight: 600;
    margin-bottom: 5px;
}

.stat-item span {
    font-size: 12px;
    color: rgba(255, 255, 255, 0.7);
}
</style>
