<script setup>
import { ref, computed, watch } from 'vue'

const props = defineProps({
    szobak: {
        type: Array,
        required: true
    },
    foglalasok: {
        type: Array,
        required: true
    }
})


const emit = defineEmits([
    'szoba-kivalasztva',
    'szabad-szobak-valtozas'
])

const erkezes = ref('')
const tavozas = ref('')
const szobatipus = ref('Mindegyik')
const csakSzabad = ref(false)


const szobatipusok = computed(() => {
    return [
        'Mindegyik',
        ...new Set(
            props.szobak.map(szoba => szoba.getSzobatipus())
        )
    ]
})


const datumAtalakitas = (datum) => {
    if (!datum) return ''
    return String(datum)
        .replaceAll(' ', '')
        .replace(/\.$/, '')
        .replaceAll('.', '-')
}


const szobaFoglalt = (szoba) => {
    if (!erkezes.value || !tavozas.value) return false
    return props.foglalasok.some(foglalas => {


        if (
            String(foglalas.getSzobaszam()) !==
            String(szoba.getSzobaszam())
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


const ervenyesIdoszak = computed(() => {
    return (
        erkezes.value &&
        tavozas.value &&
        tavozas.value > erkezes.value
    )
})


const szurtSzobak = computed(() => {
    return props.szobak.filter(szoba => {
        if (
            szobatipus.value !== 'Mindegyik' &&
            szoba.getSzobatipus() !== szobatipus.value
        ) {
            return false
        }


        if (
            csakSzabad.value &&
            ervenyesIdoszak.value &&
            szobaFoglalt(szoba)
        ) {
            return false
        }
        return true
    })
})


const szabadSzobakSzama = computed(() => {
    if (!ervenyesIdoszak.value) {
        return props.szobak.length
    }

    return props.szobak.filter(szoba => {
        return !szobaFoglalt(szoba)
    }).length
})

watch(
    szabadSzobakSzama,
    (ujErtek) => {
        emit('szabad-szobak-valtozas', ujErtek)
    },
    { immediate: true }
)

</script>

<template>
    <section class="mt-5" id="rooms">
        <div class="container">
            <p class="eyebrow">Áttekintés</p>

            <h2>Szobák elérhetősége</h2>

            <p class="subtitle"> Válasszon időszakot a pontos foglalás megtekintéséhez. </p>


            <form class="mt-5" @submit.prevent>
                <div class="filter-container">
                    <div class="filter-item">
                        <label>Érkezés</label>
                        <input type="date" class="form-control py-2" v-model="erkezes" :max="tavozas || undefined">
                    </div>


                    <div class="filter-item">
                        <label>Távozás</label>
                        <input type="date" class="form-control py-2" v-model="tavozas" :min="erkezes || undefined">
                    </div>


                    <div class="filter-item">
                        <label>Szobatípus</label>
                        <select class="form-select py-2" v-model="szobatipus">
                            <option v-for="tipus in szobatipusok" :key="tipus" :value="tipus">
                                {{ tipus }}
                            </option>
                        </select>
                    </div>


                    <div class="filter-switch">
                        <div class="form-check form-switch">
                            <input class="form-check-input" type="checkbox" role="switch" id="csakSzabad"
                                v-model="csakSzabad">

                            <label class="form-check-label" for="csakSzabad">
                                Csak szabad szobák
                            </label>
                        </div>
                    </div>


                </div>
            </form>


            <div class="availability-info mt-4" v-if="ervenyesIdoszak">
                <span>
                    <i class="bi bi-door-open"></i>
                    {{ szabadSzobakSzama }} szabad szoba
                </span>
            </div>


            <div v-if="erkezes && tavozas && !ervenyesIdoszak" class="alert alert-warning mt-4"> A távozás dátumának
                későbbinek kell lennie az érkezés dátumánál! </div>


            <div class="row mt-4 g-4">
                <div class="col-xl-3 col-lg-4 col-md-6" v-for="szoba in szurtSzobak" :key="szoba.getSzobaszam()">
                    <div class="room-card" :class="{
                        'room-occupied':
                            ervenyesIdoszak &&
                            szobaFoglalt(szoba)
                    }">


                        <div class="d-flex justify-content-between align-items-center">
                            <div class="room-icon">
                                <i class="bi bi-door-closed"></i>
                            </div>

                            <span class="room-status" :class="{
                                'status-free':
                                    !ervenyesIdoszak ||
                                    !szobaFoglalt(szoba),

                                'status-occupied':
                                    ervenyesIdoszak &&
                                    szobaFoglalt(szoba)
                            }">
                                <i class="bi bi-circle-fill"></i>
                                {{
                                    !ervenyesIdoszak
                                        ? 'Válasszon időszakot'
                                        : szobaFoglalt(szoba)
                                            ? 'Foglalt'
                                            : 'Szabad'
                                }}
                            </span>
                        </div>


                        <div class="room-category">
                            {{ szoba.getSzobatipus() }}
                        </div>


                        <h5 class="room-title">
                            {{ szoba.getSzobaszam() }}. szoba
                        </h5>


                        <div class="room-info">
                            <span>
                                <i class="bi bi-people"></i>
                                {{ szoba.getFerohely() }} fő
                            </span>

                            <span class="room-price">
                                {{
                                    Number(
                                        szoba.getEjszakaAr()
                                    ).toLocaleString('hu-HU')
                                }} Ft / éj </span>
                        </div>

                        <a class="room-button" :href="ervenyesIdoszak && !szobaFoglalt(szoba) ? '#new' : undefined"
                            @click="emit('szoba-kivalasztva', {
                                szobaszam: String(szoba.getSzobaszam()),
                                erkezes: erkezes,
                                tavozas: tavozas
                            })">
                            {{
                                !ervenyesIdoszak
                                    ? 'Válasszon időszakot'
                                    : szobaFoglalt(szoba)
                                        ? 'Jelenleg foglalt'
                            : 'Szoba foglalása'
                            }}
                        </a>
                    </div>
                </div>
                <div v-if="szurtSzobak.length === 0" class="col-12 text-center no-results">
                    <i class="bi bi-search"></i>
                    <h5>Nem található szoba</h5>
                    <p> Próbáljon meg másik időszakot vagy szobatípust választani.</p>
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
    color: #205e50;
}

.subtitle {
    color: #5f5f5f;
}

h2 {
    color: #172c3e;
    font-weight: 600;
}

form {
    border: 1px solid #ccc;
    padding: 30px 40px;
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

.filter-container {
    display: flex;
    align-items: end;
    gap: 25px;
    flex-wrap: wrap;
}

.filter-item {
    display: flex;
    flex-direction: column;
    min-width: 180px;
    flex: 1;
}

.filter-item label {
    padding-bottom: 12px;
    font-weight: 500;
    color: rgb(0, 83, 0);
}

.filter-item input,
.filter-item select {
    width: 100%;
}

.filter-switch {
    padding-bottom: 10px;
}

.form-check-label {
    color: #205e50;
    font-weight: 500;
}

.availability-info {
    background: #e8f2ee;
    color: #205e50;
    padding: 15px 20px;
    border-radius: 10px;
    font-weight: 600;
}

.room-card {
    height: 100%;
    background: #fff;
    border: 1px solid #e1e9e5;
    border-top: 3px solid #379e7d;
    border-radius: 15px;
    padding: 18px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
    transition: .2s;
}

.room-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
}

.room-occupied {
    border-top-color: #dc5959;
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
    font-size: 18px;
}

.room-status {
    font-size: 10px;
    font-weight: 600;
    padding: 6px 10px;
    border-radius: 20px;
}

.room-status i {
    font-size: 7px;
    margin-right: 3px;
}

.status-free {
    background: #e5f4ee;
    color: #24775e;
}

.status-occupied {
    background: #fce8e8;
    color: #bd4141;
}

.room-category {
    color: #dc923d;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 1px;
    margin-top: 15px;
    margin-bottom: 5px;
}

.room-title {
    color: #172c3e;
    font-size: 20px;
    font-weight: 600;
    margin: 0;
}

.room-info {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 18px;
    margin-bottom: 18px;
    font-size: 12px;
    color: #637580;
    gap: 5px;
}

.room-price {
    color: #205e50;
    font-weight: 700;
}

.room-button {
    display: block;
    width: 100% !important;
    background: #205e50;
    color: white;
    border: none;
    border-radius: 6px;
    padding: 9px 10px;
    font-size: 13px;
    transition: .2s;
    text-decoration: none;
    text-align: center;
}

.room-button:hover:not(:disabled) {
    background: #174a3e;
}

.room-button:disabled {
    background: #aaa;
    cursor: not-allowed;
}

.no-results {
    padding: 50px 20px;
    color: #637580;
}

.no-results i {
    font-size: 35px;
    color: #205e50;
}

.no-results h5 {
    margin-top: 15px;
    color: #172c3e;
}

@media (max-width: 768px) {

    .filter-container {
        flex-direction: column;
        align-items: stretch;
    }

    .filter-item {
        width: 100%;
    }

    form {
        padding: 20px;
    }

}
</style>
