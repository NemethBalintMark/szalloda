<script setup>
import { ref, computed, watch } from 'vue'
import Foglalas from '../classes/Foglalas.js'

const props = defineProps({
    szobak: {
        type: Array,
        required: true
    },
    foglalasok: {
        type: Array,
        required: true
    },
    kivalasztottSzoba: {
        type: String,
        default: ''
    },
    kivalasztottErkezes: {
        type: String,
        default: ''
    },
    kivalasztottTavozas: {
        type: String,
        default: ''
    },
    szerkesztendoFoglalas: {
        type: Object,
        default: null
    }
})

const nev = ref('')
const szobaszam = ref('')
const vendegek = ref(1)
const erkezes = ref('')
const tavozas = ref('')
const uzenet = ref('')
const sikeres = ref(false)

const emit = defineEmits(['szerkesztes-kesz'])


watch(
    () => [
        props.kivalasztottSzoba,
        props.kivalasztottErkezes,
        props.kivalasztottTavozas
    ],
    ([ujSzoba, ujErkezes, ujTavozas]) => {
        if (ujSzoba) {
            szobaszam.value = String(ujSzoba)
        }

        if (ujErkezes) {
            erkezes.value = ujErkezes
        }

        if (ujTavozas) {
            tavozas.value = ujTavozas
        }
    },
    { immediate: true }
)


watch(
    () => props.szerkesztendoFoglalas,
    (foglalas) => {
        if (!foglalas) return

        nev.value = foglalas.getNev()
        szobaszam.value = String(foglalas.getSzobaszam())
        erkezes.value = foglalas.getErkezesDatuma().replaceAll('.', '-')
        tavozas.value = foglalas.getTavozasDatuma().replaceAll('.', '-')
        vendegek.value = foglalas.getVendegekSzama()

        sikeres.value = false
        uzenet.value = ''
    }
)

const datumAtalakitas = (datum) => {
    if (!datum) return ''
    return datum.replaceAll('.', '-')
}

const ervenyesDatum = computed(() => {
    return (
        erkezes.value &&
        tavozas.value &&
        tavozas.value > erkezes.value
    )
})


const szobaFoglalt = (szoba) => {
    if (!ervenyesDatum.value) return false

    return props.foglalasok.some(foglalas => {
        if (
            String(foglalas.getSzobaszam()) !==
            String(szoba.getSzobaszam())
        ) {
            return false
        }
        if (
            props.szerkesztendoFoglalas &&
            foglalas.getFoglalasAzonosito() ===
            props.szerkesztendoFoglalas.getFoglalasAzonosito()
        ) {
            return false
        }

        const foglalasErkezes = datumAtalakitas(
            foglalas.getErkezesDatuma()
        )

        const foglalasTavozas = datumAtalakitas(
            foglalas.getTavozasDatuma()
        )

        return (
            erkezes.value < foglalasTavozas &&
            tavozas.value > foglalasErkezes
        )
    })
}


const szabadSzobak = computed(() => {
    if (!ervenyesDatum.value) {
        return props.szobak
    }

    return props.szobak.filter(szoba => !szobaFoglalt(szoba))
})


const kivalasztottSzoba = computed(() => {
    return props.szobak.find(
        szoba => String(szoba.getSzobaszam()) === String(szobaszam.value)
    )
})



const foglalas = () => {
    sikeres.value = false
    uzenet.value = ''

    if (
        !nev.value.trim() ||
        !szobaszam.value ||
        !erkezes.value ||
        !tavozas.value
    ) {
        uzenet.value = 'Kérjük, töltsön ki minden mezőt!'
        return
    }

    if (!ervenyesDatum.value) {
        uzenet.value = 'A távozás dátuma későbbi legyen az érkezésnél!'
        return
    }

    const letszam = Number(vendegek.value)

    if (!Number.isInteger(letszam) || letszam < 1) {
        uzenet.value = 'A vendégek száma legalább 1 legyen!'
        return
    }

    if (!kivalasztottSzoba.value) {
        uzenet.value = 'A kiválasztott szoba nem található!'
        return
    }

    if (letszam > kivalasztottSzoba.value.getFerohely()) {
        uzenet.value = `A szoba maximum ${kivalasztottSzoba.value.getFerohely()} fő elhelyezésére alkalmas!`
        return
    }

    if (szobaFoglalt(kivalasztottSzoba.value)) {
        uzenet.value = 'Ez a szoba már foglalt a kiválasztott időszakban!'
        return
    }

    if (props.szerkesztendoFoglalas) {
        const regiFoglalas = props.szerkesztendoFoglalas

        const index = props.foglalasok.findIndex(
            f => f.getFoglalasAzonosito() ===
                regiFoglalas.getFoglalasAzonosito()
        )

        if (index === -1) {
            uzenet.value = 'A foglalás nem található!'
            return
        }

        const modositottFoglalas = new Foglalas(
            regiFoglalas.getFoglalasAzonosito(),
            nev.value.trim(),
            szobaszam.value,
            erkezes.value.replaceAll('-', '.'),
            tavozas.value.replaceAll('-', '.'),
            letszam
        )

        props.foglalasok.splice(index, 1, modositottFoglalas)

        emit('szerkesztes-kesz')

        uzenet.value = 'A foglalás sikeresen módosítva!'

    } else {
        const azonosito = props.foglalasok.length
            ? Math.max(...props.foglalasok.map(f =>
                Number(f.getFoglalasAzonosito()) || 0
            )) + 1
            : 1

        const ujFoglalas = new Foglalas(
            azonosito,
            nev.value.trim(),
            szobaszam.value,
            erkezes.value.replaceAll('-', '.'),
            tavozas.value.replaceAll('-', '.'),
            letszam
        )

        props.foglalasok.push(ujFoglalas)

        uzenet.value = 'A foglalás sikeresen rögzítve!'
    }

    sikeres.value = true

    nev.value = ''
    szobaszam.value = ''
    vendegek.value = 1
    erkezes.value = ''
    tavozas.value = ''
}

</script>

<template>
    <section class="mt-5" id="new">
        <div class="container">
            <div class="row align-items-center gy-4">

                <div class="col-lg-6">
                    <p class="eyebrow">Foglaláskezelés</p>

                    <h2>Érkezéstől a távozásig, egyszerűen.</h2>

                    <p class="mt-3 subtitle">
                        A rendszer automatikusan ellenőrzi a dátumokat,
                        a szoba kapacitását és az esetleges ütközéseket.
                    </p>

                    <ul>
                        <li><i class="bi bi-check-circle-fill"></i> Azonnali elérhetőség-ellenőrzés</li>
                        <li><i class="bi bi-check-circle-fill"></i> Férőhely ellenőrzése</li>
                        <li><i class="bi bi-check-circle-fill"></i> Automatikus foglalásfrissítés</li>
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

                        <form @submit.prevent="foglalas">

                            <div class="mb-4">
                                <label class="form-label">Vendég neve</label>

                                <div class="input-group flex-nowrap">
                                    <span class="input-group-text">
                                        <i class="bi bi-person"></i>
                                    </span>

                                    <input v-model="nev" type="text" class="form-control" placeholder="pl. Kiss Júlia"
                                        required>
                                </div>
                            </div>

                            <div class="row g-3">

                                <div class="col-12 col-md-7">
                                    <label class="form-label">Szoba</label>

                                    <select v-model="szobaszam" class="form-select" required>
                                        <option value="" disabled>
                                            Válasszon szobát
                                        </option>

                                        <option v-for="szoba in szabadSzobak" :key="szoba.getSzobaszam()"
                                            :value="String(szoba.getSzobaszam())">
                                            {{ szoba.getSzobaszam() }}. szoba -
                                            {{ szoba.getSzobatipus() }}
                                        </option>
                                    </select>

                                    <small v-if="ervenyesDatum && szabadSzobak.length === 0" class="text-danger">
                                        Nincs szabad szoba erre az időszakra.
                                    </small>
                                </div>

                                <div class="col-12 col-md-5">
                                    <label class="form-label">Vendégek</label>

                                    <input v-model.number="vendegek" type="number" class="form-control" min="1"
                                        :max="kivalasztottSzoba?.getFerohely() || undefined" required>

                                    <small v-if="kivalasztottSzoba">
                                        Maximum {{ kivalasztottSzoba.getFerohely() }} fő
                                    </small>
                                </div>

                                <div class="col-12 col-md-6">
                                    <label class="form-label">Érkezés</label>

                                    <input v-model="erkezes" type="date" class="form-control"
                                        :max="tavozas || undefined" required>
                                </div>

                                <div class="col-12 col-md-6">
                                    <label class="form-label">Távozás</label>

                                    <input v-model="tavozas" type="date" class="form-control"
                                        :min="erkezes || undefined" required>
                                </div>

                            </div>

                            <div v-if="uzenet" class="alert mt-4 mb-0"
                                :class="sikeres ? 'alert-success' : 'alert-danger'">
                                {{ uzenet }}
                            </div>

                            <button type="submit" class="booking-submit mt-4">
                                <i class="bi bi-check-lg"></i>
                                {{ szerkesztendoFoglalas ? 'Módosítás mentése' : 'Foglalás rögzítése' }}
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
    margin-top: 25px;
}

ul li {
    list-style: none;
    margin-bottom: 10px;
}

ul li i {
    color: #004200;
    margin-right: 8px;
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
    font-size: 14px;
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
    font-size: 14px;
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
    min-height: 45px;
    background: #205e50;
    color: #fff;
    border: none;
    border-radius: 7px;
    font-size: 15px;
    font-weight: 600;
    transition: .2s;
}

.booking-submit:hover {
    background: #174a3e;
}

.booking-submit i {
    margin-right: 5px;
}

@media (max-width: 576px) {
    .booking-card {
        padding: 20px;
    }

    .container {
        padding: 20px;
    }
}
</style>
