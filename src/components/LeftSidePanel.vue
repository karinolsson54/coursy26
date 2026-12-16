<template>
  <div class="subject-panel">
    <section class="kursinfo">
      <button
        v-for="category in subjectCategories"
        :key="category"
        type="button"
        class="subject-button"
        :class="{ selected: selectedSubjects.includes(category) }"
        :style="{ backgroundColor: categoryColors[category] }"
        @click="toggleSubject(category)"
      >
        {{ category }}
      </button>

    
    </section>

    <!-- Räknar procenten för varje ämne -->
    <section class="percentage">
        Procent
        <p v-for="(share, subject) in distribution" :key="subject">
          {{ subject }}: {{ Math.round(share * 100) }}%
        </p>
    </section>
    <section class="MyBarSection">
    <button class="clearButton"
        type="button"
        @click="clearSubjectsList()">
        Rensa
    </button>
    <IndividualStack v-model:distribution="distribution" :colors="categoryColors" />    </section>
  </div>
</template>

<script>
import IndividualStack from '@/components/IndividualStack.vue'

export default {
  name: 'LeftSidePanel',
  components: {
    IndividualStack
  },

  emits: ['distribution-changed'],

  data: function () {
    return {
      subjectCategories: [
        'Biologi',
        'Ekonomi',
        'Fysik',
        'IT',
        'Kemi',
        'Matematik',
        'Miljö',
        'Samhälle',
        'Teknik'
      ],

      categoryColors: {
        Biologi: '#7ed957',
        Ekonomi: '#ff7a7a',
        Fysik: '#ffb347',
        IT: '#5ec8ff',
        Kemi: '#ffe94d',
        Matematik: '#ff8ad8',
        Miljö: '#4fe0c0',
        Samhälle: '#c8a2ff',
        Teknik: '#b08a5a',
        Optional: '#d0d0d0'
      },

      distribution: {}
    }
  },

  computed: {
    selectedSubjects: function () {
      return Object.keys(this.distribution)
    }
  },

  watch: {
    distribution: {
      deep: true,
      handler: function (newDistribution) {
        this.$emit('distribution-changed', Object.assign({}, newDistribution))
      }
    }
  },

  methods: {
    clearSubjectsList: function () {
      this.distribution = {}
    },

    toggleSubject: function (category) {
      const current = this.distribution
      const subjects = Object.keys(current)
      const result = {}

      if (category in current) {
        const removed = current[category]
        const remaining = 1 - removed
        for (const subject of subjects) {
          if (subject === category) continue
          result[subject] = remaining > 0
            ? current[subject] / remaining
            : 1 / (subjects.length - 1)
        }
      } else {
        const numberOfSubjects = subjects.length
        for (const subject of subjects) {
          result[subject] = current[subject] * numberOfSubjects / (numberOfSubjects + 1)
        }
        result[category] = 1 / (numberOfSubjects + 1)
      }

      const sortedKeys = Object.keys(result).sort(function (a, b) {
        return a.localeCompare(b, 'sv')
      })
      const sortedDistribution = {}

      for (const key of sortedKeys) {
        sortedDistribution[key] = result[key]
      }
      this.distribution = sortedDistribution
    }
  }
}
</script>

<style>
.subject-panel {
  display: grid;
  grid-template-columns: 2fr 1fr 3fr;
  grid-template-rows: minmax(0, 1fr);
  gap: 1rem;
  height: 100%;
  min-height: 0;
  box-sizing: border-box;
  padding: 1rem;
  background-color: rgb(230, 230, 230);  
}

.kursinfo {
  grid-column: 1;
  grid-row: 1;
  min-height: 0;
  overflow-y: auto;
  
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

}

.MyBarSection {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  min-height: 0;
}

.clearButton {
  background-color: rgb(153, 0, 0);
  color: white;
  border-radius: 6px;
  cursor: pointer;
  height: 2rem; 
  padding: 0 1rem; 
  font-weight: bold;
  font-size: 1.2rem;
}

.subject-button.selected {
  outline: 3px solid black;
  font-weight: bold;
}
.subject-button {
  width: 100%;
  display: grid;
  min-height: 3rem;
  box-sizing: border-box;
  flex-shrink: 0;

  grid-template-columns: minmax(0, 1fr);
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem;
  text-align: left;
  cursor: pointer;
  border-radius: 4px;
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
</style>