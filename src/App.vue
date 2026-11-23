<script setup>
import Rooms from './components/Rooms.vue';
import { RoomsData } from './data/RoomsData';
import Room from './classes/Room';
import { computed, ref } from 'vue';

const szobak = ref([])


const init = () =>{
    for (let i = 0; i < RoomsData.length; i++) {
    szobak.value.push(new Room(RoomsData[i].szobaszam, RoomsData[i].szobatipus, RoomsData[i].ferohely, RoomsData[i].ejszakaAr))
}
}

init()
</script>

<template>
    
</template>

<style scoped>

</style>
