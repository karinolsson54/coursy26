<template>
  <header class="top-bar">
    <section>
        <h1>Programkompassen</h1>
    </section>
    <section class="room-controls">
    <button class="CreateRoom" @click="goToCreate">{{ t('createRoom') }}</button>
    <input class="JoinRoom" type="text" v-model="roomId" :placeholder="t('roomID')" @keyup.enter="joinRoom"/>
    <button class="StartView" @click="goToStart">{{ t('startPage') }}</button>
    <button class="LangButton" @click="toggleLanguage">
      <img class="globe" src="@/assets/lang_icon.svg">
        {{ lang === 'sv' ? 'English' : 'Svenska' }}
    </button>
    </section>
  </header>
</template>

<script>
import { t, lang as appLang, setLang } from '@/language'

export default {
  name: 'TopBar',

  data: function() {
    return {
      roomId: ''
    }
  },

  computed: {
    lang: function() {
      return appLang.value;
    }
  },

  methods: {
    t,

    joinRoom: function() {
      const id = this.roomId.trim();

      if (!id) {
        alert(t('invalidRoom'));
        return;
      }

      this.$router.push({
        name: 'LobbyView',
        params: { id: id }
      });
    },

    goToCreate: function() {
      this.$router.push({ name: 'CreateView' });
    },

    goToStart: function() {
      this.$router.push({ name: 'Start' });
    },

    toggleLanguage: function() {
      setLang(appLang.value === 'sv' ? 'en' : 'sv');
    }
  }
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

.CreateRoom, .StartView, .LangButton {
  background-color: transparent;
  color: white;
  border: none;
  padding: 0.35rem 0.8rem;
  border-radius: 4px;
  cursor: pointer; 
  font-size: 1rem;
  font-weight: 600;
  display: inline-flex;
  gap: 0.5rem;
  align-items: center;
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

.CreateRoom:hover,
.StartView:hover,
.LangButton:hover
 {
  background-color: rgb(120, 0, 0);
}


.globe {
  width: 1.3rem;
  height: 1.3rem;
}

</style>
