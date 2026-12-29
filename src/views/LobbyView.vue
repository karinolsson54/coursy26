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
const socket = io("localhost:3000");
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
  beforeUnmount: function () {
    socket.off("roomJoinError", this.handleRoomJoinError);
      socket.off("lobbyProfileError", this.handleLobbyProfileError);
      socket.off("lobbyProfileLocked", this.handleLobbyProfileLocked);
      socket.off("removedFromLobby", this.handleRemovedFromLobby);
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