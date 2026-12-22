<template>
  <header class="top-bar">
    <section>
        <h1>Programkompassen</h1>
    </section>
    <section class="room-controls">
    <button class="CreateRoom" @click="router.push({ name: 'CreateView' })">Skapa rum</button>
    <input class="JoinRoom" type="text" v-model="roomId" placeholder="Ange rums-ID" @keyup.enter="joinRoom" />
     <button class="StartView" @click="router.push({ name: 'Start' })">Till start</button>
    </section>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const roomId = ref('')

function joinRoom() {
    const id = roomId.value.trim()
    if (!id) {
        alert('Ange ett giltigt rums-ID.') /* Trim() tar bort ev. blanksteg i början och slutet */
        return
    }
    router.push({ name: 'LobbyView',
        params: { id } 
    })
}
</script>

<style scoped>
.top-bar {
  display: grid;
  grid-template-columns: 1fr 2fr;
  align-items: center;
  width: 100%;
  min-height: 5rem;
  background-color: rgb(153, 0, 0);
}

.top-bar h1 {
  color: white;
}

.room-controls {
  display: flex;
  align-items: center;
  justify-content: space-evenly;
  gap: 1.5rem;
  padding: 0 1rem;
}

.CreateRoom, .StartView {
  background-color: rgb(153, 0, 0);
  color: white;
  border: none;
  padding: 0.35rem 0.8rem;
  border-radius: 4px;
  min-width: 120px;
  cursor: pointer; 
  font-size: 1rem;
  font-weight: 600;
}

.CreateRoom:hover,
.StartView:hover {
  background-color: rgb(120, 0, 0);
}

.JoinRoom {
  background-color: rgb(255, 255, 255);
  color: black;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: text;
  font-size: 0.8rem;
}

</style>
