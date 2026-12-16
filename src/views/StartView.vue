<template>
  <main class="start-grid">
  <section class="program-grid">
    <article
      v-for="match in programMatches"
      :key="match.programCode"
      class="program-column"
    >
      <h2 class="program-name">{{ match.programName }}</h2>
      <p class="match-score">{{ (match.score * 100).toFixed(1) }} % match</p>

      <div
        class="program-bar"
        role="img"
        :aria-label="match.programName + ' ämnesfördelning'"
      >
        <div
          v-for="(share, subject) in match.distribution"
          :key="subject"
          class="program-segment"
          :style="{
            height: share * 100 + '%',
            backgroundColor: categoryColors[subject]
          }"
          :title="subject + ': ' + Math.round(share * 100) + '%'"
        >
          {{ subject }}
        </div>
      </div>
    </article>
  </section>

    <p v-if="matchError" role="alert">
      {{ matchError }}
    </p>
  </main>

</template>

<script>
  import io from 'socket.io-client';

  const socket = io("localhost:3000");

  export default {
    name: 'StartView',

    props: {
      userDistribution: {
        type: Object,
        required: true
      }
    },

    data: function () {
      return {
        programMatches: [],
        matchError: '',
        categoryColors: {
          Biologi: '#7ed957',
          Ekonomi: '#ff7a7a',
          Fysik: '#ffb347',
          IT: '#5ec8ff',
          Kemi: '#ffe94d',
          Matematik: '#ff8ad8',
          Miljö: '#4fe0c0',
          Samhälle: '#c8a2ff',
          Teknik: '#b08a5a'
        }
      }
    },

    created: function () {
      socket.on("programMatches", this.handleProgramMatches);
      socket.on("programMatchesError", this.handleProgramMatchesError);

      this.requestProgramMatches(this.userDistribution);
    },

    watch: {
      userDistribution: {
        deep: true,
        handler: function (newDistribution) {
          this.requestProgramMatches(newDistribution);
        }
      }
    },

    beforeUnmount: function () {
      socket.off("programMatches", this.handleProgramMatches);
      socket.off("programMatchesError", this.handleProgramMatchesError);
    },

    methods: {
      requestProgramMatches: function (distribution) {
        this.matchError = '';

        if (!distribution || Object.keys(distribution).length === 0) {
          this.programMatches = [];
          return;
        }

        socket.emit("getProgramDistribution", distribution);
      },

      handleProgramMatches: function (matches) {
        this.programMatches = matches;
      },

      handleProgramMatchesError: function (errorMessage) {
        this.matchError = errorMessage;
      }
    }
  }
</script>

<style scoped>
.program-bar {
  width: 4rem;
  height: 12rem;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 6px;
}

.program-segment {
  width: 100%;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  overflow: hidden;
  font-size: 0.65rem;
}

.start-grid {
  height: 100%;
  min-height: 0;
  display: grid;
}

.rectangle {
  min-width: 0;
  background-color: rgb(230, 230, 230);
  border-radius: 12px;
  color: black;
  display: grid;
  place-items: center;
  
}

.program-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 5rem;
  padding: 5.25rem 3.5rem 2.5rem;
}

.program-column {
  min-width: 0;
  background-color: rgb(230, 230, 230);
  border-radius: 12px;
  color: black;
  display: grid;
  place-items: center;
}

.program-name {
  margin: 0;
  min-height: 3.6rem;
}

.match-score {
  margin: 0;
}


</style>
