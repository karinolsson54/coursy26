<template>
  <main class="start-grid">
  <section class="program-grid">
    <article
      v-for="match in programMatches"
      :key="match.programCode"
      class="program-column"
    >
      <h2
        class="program-name"
        :style="{ fontSize: titleFontSize(match.programName[lang]) }"
      >
        <a
          v-if="match.programUrl[lang]"
          class="program-name-link"
          :href="match.programUrl[lang]"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ match.programName[lang] }}
        </a>
        <span v-else>{{ match.programName[lang] }}</span>
      </h2>
      <p class="match-score">{{ (match.score * 100).toFixed(1) }} % match</p>

      <div class="program-bar-shell">
        <div 
          class="program-bar"
          role="img"
          :aria-label="match.programName[lang] + ' ämnesfördelning'"
        >
          <div
            v-for="(share, subject) in match.distribution"
            :key="subject"
            class="program-segment"
            :style="{
              height: share * 100 + '%',
              backgroundColor: subjectColors[subject]
            }"
            :title="(subjectName(subject) || subject) + ': ' + Math.round(share * 100) + '%'"
          >
            {{ subjectName(subject) || subject }}
          </div>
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
  import { t, subjectName, lang as currentLang } from '@/language'
  import subjectColors from '@/data/subjectColors.js';
  const socket = io("https://programkompassen.onrender.com");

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
        subjectColors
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
      t,
      subjectName,
      requestProgramMatches: function (distribution) {
        this.matchError = '';

        if (!distribution || Object.keys(distribution).length === 0) {
          this.programMatches = [];
          return;
        }

        socket.emit("getProgramDistribution", distribution);
      },

      handleProgramMatches: function (matches) {
        for (const match of matches) {
          const keys = Object.keys(match.distribution).sort(function(a,b) {
            return a.localeCompare(b, 'sv');
          });

          const sortedDistribution = {};
          for (const key of keys) {
            sortedDistribution[key] = match.distribution[key];
          }
          match.distribution = sortedDistribution;
        }
        this.programMatches = matches;
      },

      handleProgramMatchesError: function (errorMessage) {
        this.matchError = errorMessage;
      },

      titleFontSize: function (name) {
        const length = name ? name.length : 0;

        if (length <= 24) {
          return '1.35rem';
        }

        if (length <= 32) {
          return '1.15rem';
        }

        if (length <= 42) {
          return '1rem';
        }

        if (length <= 52) {
          return '0.85rem';
        }

        return '0.75rem';
      }
    },
    

    computed: {
      lang() { return currentLang.value }
    }
  }
</script>

<style scoped>
.program-bar-shell {
  width: 100%;
  height: 30rem;
  max-width: 15rem;
  background-color: rgb(230, 230, 230);
  border-radius: 12px;
  overflow: hidden;
  box-sizing: border-box;
}

.program-bar {
  width: 100%;
  height: 100%;
  display: block;
  overflow: hidden;
  border-radius: 12px;
}

.program-segment {
  width: 100%;
  display: grid;
  place-items: center;
  overflow: hidden;
  font-size: 0.65rem;
  box-sizing: border-box;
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
  padding: 2.5rem 3.5rem 2.5rem;
  align-items: start;
}

.program-column {
  min-width: 0;
  width: 100%;
  color: black;
  display: grid;
  grid-template-rows: 2rem 2rem 30rem;
  justify-items: center;
  row-gap: 0.75rem;
}

.program-name {
  margin: 0;
  height: 2rem;
  width: 100%;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  line-height: 0.95;
  overflow: hidden;
}

.program-name-link {
  color: inherit;
  font: inherit;
  text-decoration: none;
}

.program-name-link:hover {
  text-decoration: underline;
}

.program-name-link:focus-visible {
  outline: 2px solid rgb(153, 0, 0);
  outline-offset: 3px;
  border-radius: 2px;
}

.match-score {
  margin: 0;
  height: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  line-height: 1;
}


</style>
