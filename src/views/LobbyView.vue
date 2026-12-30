<template>
  <main class="lobby">
    <h1>Lobby</h1>
    <h2>{{ t('roomID') }}: {{ roomId }}</h2>
    <p v-if="errorMessage" role="alert">{{ errorMessage }}</p>
    <p>{{ t('lobbyInfo') }}</p>
    <p v-if="removedMessage" role="alert">{{ removedMessage }}</p>
    <section>
    <label for="player-name">Namn</label>
    <input
      id="player-name"
      v-model="name"
      type="text"
      maxlength="30"
      :disabled="isLocked" />

    <button class="submit-button"
      type="button"
      :disabled="isLocked"
      @click="submitSubjectLobby">
      {{ isLocked ? "Låst" : t('submit') }}
      </button>
    </section>
  </main>
</template>

<script>
import io from 'socket.io-client';
const socket = io("https://programkompassen.onrender.com");
import { t } from '@/language'

export default {
  name: 'LobbyView',

  props: {
    userDistribution: {
      type: Object,
      required: true
    }
  },

  data: function () {
    return {
      roomId: "",
      name: "",
      errorMessage: "",
      removedMessage: "",
      isLocked: false
    }
  },

  created: function () {
    this.roomId = this.$route.params.id;
    socket.on("roomJoinError", this.handleRoomJoinError);
    socket.on("lobbyProfileError", this.handleLobbyProfileError);
    socket.on("lobbyProfileLocked", this.handleLobbyProfileLocked);
    socket.on("removedFromLobby", this.handleRemovedFromLobby);
    socket.emit("joinRoom", this.roomId);
  },
  beforeUnmount: function () { //Skickar leaveRoom och städar bort alla lyssnare när man går från en vy till en annan
    socket.emit("leaveRoom", this.roomId);

    socket.off("roomJoinError", this.handleRoomJoinError);
    socket.off("lobbyProfileError", this.handleLobbyProfileError);
    socket.off("lobbyProfileLocked", this.handleLobbyProfileLocked);
    socket.off("removedFromLobby", this.handleRemovedFromLobby);
  },
  watch: { //Det behövs en watch för att kunna byta rum om du redan är inne i ett rum. Du stannar i vyn men vill "ladda om" den. 
    '$route.params.id': function(newId, oldId) {
      if (!newId || newId === oldId) {
        return;
      }

      socket.emit("leaveRoom", oldId);

      this.roomId = newId;
      this.name = "";
      this.errorMessage = "";
      this.removedMessage = "";
      this.isLocked = false;

      socket.emit("joinRoom", newId);
    }
  },
  methods: {
    t,

    handleRoomJoinError: function (message) {
      this.errorMessage = message;
    },

    handleLobbyProfileError: function(message) {
     this.errorMessage = message;
    },

    handleLobbyProfileLocked: function() {
      this.isLocked = true;
      this.errorMessage = "";
      this.removedMessage = "";
    },

    handleRemovedFromLobby: function(d) {
      this.isLocked = false;
      this.name = "";
      this.removedMessage = d.message;
    },

    submitSubjectLobby: function () { 
      this.errorMessage = "";

      socket.emit("lockLobbyProfile", {
        roomId: this.roomId,
        name: this.name,
        distribution: this.userDistribution
      });
    }
  }
}
</script>

<style scoped>

.submit-button {
  background-color: rgb(153, 0, 0);
  color: white;
  border-radius: 6px;
  cursor: pointer;
  height: 2rem; 
  padding: 0 1rem; 
  font-weight: 600;
  font-size: 1.2rem;
}

</style>