<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
    foglalasok: {
        type: Array,
        required: true
    },
    szobak: {
        type: Array,
        required: true
    }
})

const emit = defineEmits(['szerkesztes'])

const kereses = ref('')


const szurtFoglalasok = computed(() => {
    const keresettNev = kereses.value.trim().toLowerCase()

    return props.foglalasok
        .filter(foglalas => {
            return foglalas.getNev()
                .toLowerCase()
                .includes(keresettNev)
        })
        .sort((a, b) => {
            return a.getErkezesDatuma()
                .localeCompare(b.getErkezesDatuma())
        })
})


const datumFormazas = (datum) => {
    if (!datum) return ''

    const [ev, honap, nap] = datum.split('.')

    return `${ev}. ${Number(honap)}. ${Number(nap)}.`
}

const torles = (foglalas) => {
    const megerosites = confirm(
        `Biztosan törölni szeretné ${foglalas.getNev()} foglalását?`
    )

    if (!megerosites) return

    const index = props.foglalasok.findIndex(
        f => f.getFoglalasAzonosito() === foglalas.getFoglalasAzonosito()
    )

    if (index !== -1) {
        props.foglalasok.splice(index, 1)
    }
}
</script>

<template>
    <section class="mt-5" id="res">
        <div class="container">
            <p class="eyebrow">Nyilvántartás</p>
            <h2>Aktív foglalások</h2>

            <div class="row">
                <div class="col-lg-6">
                    <p class="subtitle">
                        Érkezési dátum szerint rendezve.
                    </p>
                </div>

                <div class="col-lg-6 mb-5">
                    <div class="position-relative">
                        <i class="bi bi-search position-absolute top-50 start-0 translate-middle-y ms-3 text-muted"></i>

                        <input v-model="kereses" type="text" class="form-control ps-5 py-2"
                            placeholder="Keresés vendégnév alapján...">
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
                            <tr v-for="foglalas in szurtFoglalasok" :key="foglalas.getFoglalasAzonosito()">
                                <td class="ps-4 fw-bold id-col">
                                    #{{ foglalas.getFoglalasAzonosito() }}
                                </td>

                                <td class="fw-bold text-dark">
                                    {{ foglalas.getNev() }}
                                </td>

                                <td>
                                    <div class="fw-medium text-dark">
                                        {{ foglalas.getSzobaszam() }}
                                    </div>
                                </td>

                                <td class="text-dark">
                                    {{ datumFormazas(foglalas.getErkezesDatuma()) }}

                                    <span class="text-muted mx-1">
                                        &rarr;
                                    </span>

                                    {{ datumFormazas(foglalas.getTavozasDatuma()) }}
                                </td>

                                <td class="text-dark">
                                    {{ foglalas.getVendegekSzama() }}
                                </td>
                                <td class="text-end pe-4">
                                    <button class="btn btn-sm btn-outline-success me-2"
                                        @click="emit('szerkesztes', foglalas)">
                                        <i class="bi bi-pencil"></i>
                                        Szerkesztés
                                    </button>

                                    <button class="btn btn-sm btn-outline-danger" @click="torles(foglalas)">
                                        <i class="bi bi-trash"></i>
                                        Törlés
                                    </button>
                                </td>
                            </tr>

                            <tr v-if="szurtFoglalasok.length === 0">
                                <td colspan="5" class="text-center py-5">
                                    <i class="bi bi-search fs-3 text-muted"></i>

                                    <h5 class="mt-3">
                                        Nem található foglalás
                                    </h5>

                                    <p class="text-muted mb-0">
                                        Próbáljon másik vendégnevet keresni.
                                    </p>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <p class="text-muted mt-3">
                Megjelenített foglalások: {{ szurtFoglalasok.length }}
                / {{ foglalasok.length }}
            </p>
        </div>
    </section>
</template>

<style scoped>
.eyebrow {
    font-size: 16px;
    font-weight: 700;
    color: #205e50;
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
</style>
