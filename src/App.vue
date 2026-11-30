<script setup>
import Rooms from './components/Rooms.vue';
import { RoomsData } from './data/RoomsData';
import Room from './classes/Room';
import { computed, ref } from 'vue';
import { FoglalasData } from './data/FoglalasData.js';
import Foglalas from './classes/Foglalas.js';

const szobak = ref([])
const foglalasok = ref([])


const init = () =>{
    for (let i = 0; i < RoomsData.length; i++) {
    szobak.value.push(new Room(RoomsData[i].szobaszam, RoomsData[i].szobatipus, RoomsData[i].ferohely, RoomsData[i].ejszakaAr))
}
}

const foglalasInit = () => {
    for (let i = 0; i < FoglalasData.length; i++) {
        foglalasok.value.push(
            new Foglalas(
                i + 1,
                FoglalasData[i].nev,
                FoglalasData[i].szoabszam,
                FoglalasData[i].erkezesDatuma,
                FoglalasData[i].tavozasDatuma,
                FoglalasData[i].vendegekSzama
            )
        )
    }
}

init()
foglalasInit()
</script>

<template>
    <header>
        <nav class="navbar navbar-expand-lg bg-body-tertiary p-3">
            <div class="container">
                <div>
                    <img src="./assets/logo.png" class="logo" alt="Logo" title="Logo">
                    <a class="navbar-brand">Hotel</a>
                </div>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse"
                    data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent"
                    aria-expanded="false" aria-label="Toggle navigation">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
                        <li class="nav-item">
                            <a class="nav-link" href="#">Szobák</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" href="#">Foglalások</a>
                        </li>
                        <li class="nav-item">
                            <a class="btn btn-light ms-2 mt-1" href="#">+ Új foglalás</a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
        <div class="container-fluid pb-5">
            <div class="container">
                <div class="row">
                    <div class="col-lg-6">
                        <span class="eyebrow"><i class="bi bi-sun"></i> Recepciós munkafelület</span>
                        <h1><span>Minden foglalás.</span> <br> <span>Egy helyen.</span></h1>
                        <p class="mt-3 subtitle">Tekintse át a szobák állapotát, kezelje a vendégek foglalásait gyorsan és magabiztosan.</p>
                    </div>
                    <div class="col-lg-6">
                        <div class="atlatszoHatter">
                            <div class="d-flex justify-content-center flex-end">
                                <p>{{ szobak.length }} <br> szoba</p>
                                <p>{{ foglalasok.length }} <br> foglalás</p>
                                <p>{{ szobak.length - foglalasok.length }} <br> szabad most</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </header>
    <main>
        <Rooms :szobak="szobak" :foglalasok="foglalasok" />
    </main>
    <footer>

    </footer>
</template>

<style scoped>
.logo {
    width: 50px;
    margin-right: 20px;
}

.navbar-brand {
    text-transform: uppercase;
    font-weight: 700;
}

nav {
    background-color: rgb(0, 66, 0) !important;
}

nav a,
h1 span:first-of-type {
    color: #fff;
}

nav .btn {
    color: #000;
}

header>div {
    padding-top: 80px;
    background-color: rgb(0, 83, 0);
}

.eyebrow {
    color: rgb(219, 143, 0);
    font-size: 15px;
    text-transform: uppercase;
    font-weight: 600;
}

h1 {
    margin-top: 30px;
    font-size: 50px;
}

h1 span {
    font-family: "Lora", serif;
    font-optical-sizing: auto;
    font-weight: 400;
    font-style: normal;
}

h1 span:last-of-type {
    font-style: italic;
    color: #e4cf10;
}

.subtitle {
    color: #aaa;
}

.atlatszoHatter {
    background-color: rgba(255, 255, 255, 0.3);
    border-radius: 10px;
    padding: 20px;
    margin-top: 30px;
}

.atlatszoHatter p {
    font-size: 35px;
    color: #ffffff;
    margin-left: 50px;
    text-align: center;
}

</style>
