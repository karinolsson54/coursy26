<template>
  <header>
    <div v-bind:class="['hamburger', {'close': !hideNav}]" 
         v-on:click="toggleNav">
    </div>
    <div class="logo">
      <img src="/img/logo.png">
      Programkompass 
      <img src="../assets/logo.svg">
    </div>
  </header>

  <!--
  <ResponsiveNav v-bind:hideNav="hideNav">
    <button v-on:click="switchLanguage">
      {{ uiLabels.changeLanguage }}
    </button>
    <router-link to="/create/">
      {{ uiLabels.createPoll }}
    </router-link>
    <a href="">
      {{ uiLabels.about }}
    </a>
  </ResponsiveNav>

   <ResponsiveNav v-bind:hideNav="hideNav">
    <a href="">
      {{ uiLabels.about }} </a>
   </ResponsiveNav>
   Detta är gamla funktioner på hemsidan. Text, startpoll och länk till att delta i en poll.
  <h1>{{ uiLabels["sales-pitch"] }}</h1>
  <h2>{{ uiLabels.subHeading }}</h2>
  
  <label>
    Write poll id: 
    <input type="text" v-model="newPollId">
  </label> 
  <router-link v-bind:to="'/lobby/' + newPollId">
    {{ uiLabels.participatePoll }}
  </router-link> -->

<main class="start-grid">

  <div class="rectangle-left">
    <section class="kursinfo">
  <button
    v-for="subject in subjects"
    :key="subject.id"
    type="button"
    class="subject-button"
  >
    <span>{{ subject.name }}</span>
    <span
      class="subject-color"
      :style="{ backgroundColor: subject.hex }"
      aria-hidden="true"
    ></span>
  </button>
  </section>

    <div class="rectangle rectangle-choosing">
        Innehåll här
    </div>

    <button type="button" class="choosing-button">
        Få din marchning
    </button>
  </div>

  <section class="right-rectangles">
    <div class="rectangle">Ruta 1</div>
    <div class="rectangle">Ruta 2</div>
    <div class="rectangle">Ruta 3</div>
  </section>
</main>



</template>

<script>
import ResponsiveNav from '@/components/ResponsiveNav.vue';
import io from 'socket.io-client';
const socket = io("localhost:3000");

export default {
  name: 'StartView',
  components: {
    ResponsiveNav
  },
  data: function () {
    return {
      uiLabels: {},
      newPollId: "",
      lang: localStorage.getItem( "lang") || "en",
      hideNav: true,
      subjects: [
        { id: 'physics', name: 'Fysik', hex: '#e74c3c', value: 40 },
        { id: 'biology', name: 'Biologi', hex: '#3498db', value: 35 },
        { id: 'chemistry', name: 'Kemi', hex: '#2ecc71', value: 25 }
  ]
    }
  },
  computed: {
   colorSegments() {
    const total = this.subjects.reduce(function (sum, color) {
      return sum + color.value;
    }, 0);

    return this.subjects.map(function (color) {
      return {
      ...color,
      percentage: total > 0 ? (color.value / total) * 100 : 0
    };
  });
  }
},
  created: function () {
    socket.on( "uiLabels", labels => this.uiLabels = labels );
    socket.emit( "getUILabels", this.lang );
  },
  methods: {
    switchLanguage: function() {
      if (this.lang === "en") {
        this.lang = "sv"
      }
      else {
        this.lang = "en"
      }
      localStorage.setItem( "lang", this.lang );
      socket.emit( "getUILabels", this.lang );
    },
    toggleNav: function () {
      this.hideNav = ! this.hideNav;
    }
  }
}
</script>
<style scoped>
  header {
    background-color: gray;
    width: 100%;
    display: grid;
    grid-template-columns: 2em auto;
  }
  .logo {
    text-transform: uppercase;
    letter-spacing: 0.25em;
    font-size: 2.5rem;
    color: white;
    padding-top:0.2em;
  }
  .logo img {
    height:2.5rem;
    vertical-align: bottom;
    margin-right: 0.5rem; 
  }
  .hamburger {
    color:white;
    width:1em;
    display: flex;
    align-items: center;
    justify-content: left;
    padding:0.5rem;
    top:0;
    left:0;
    height: 2rem;
    cursor: pointer;
    font-size: 1.5rem;
  }

@media screen and (max-width:50em) {
  .logo {
    font-size: 5vw;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .hamburger::before {
    content: "☰";
  }
  .close::before {
    content: "✕";
  }
  .hide {
    left:-12em;
  }
}

.start-grid {
  height: calc(100vh - 7.5rem);
  display: grid;
  grid-template-columns: 2fr 3fr;
}

.kursinfo {
  grid-column: 1 / 3;
  grid-row: 1 / 5;
  min-height: 0;
  overflow-y: auto;
  
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.subject-button {
  width: 100%;
  display: grid;
  min-height: 3rem;
  box-sizing: border-box;
  flex-shrink: 0;

  grid-template-columns: 1fr 1.5rem;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem;
  text-align: left;
  cursor: pointer;
}

.subject-color {
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 3px;
}

.rectangle {
  min-width: 0;
  background-color: rgb(133, 204, 216);
  border-radius: 12px;
  color: white;
  display: grid;
  place-items: center;
  
}


.rectangle-left {
  height: 100%;
  min-width: 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  grid-template-rows: repeat(4, minmax(0, 1fr));
  background-color: #f5e492;
}

.rectangle-choosing {
  
  grid-column: 3 / 5;
  grid-row: 1 / 5;
  place-self: stretch;
  margin: 3.5rem 2.833rem;
  
}

.choosing-button {
  grid-column: 3 / 5;
  grid-row: 2;
  margin: 3.5rem 2.833rem;
  min-height: 3rem;
}



.right-rectangles {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 5rem;
  padding: 3.5rem;
}


</style>
