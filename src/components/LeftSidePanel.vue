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
        {{ subjectName(category) }}      
      </button>

    
    </section>

    <section class="MyBarSection">
    <button class="clearButton"
        type="button"
        @click="clearSubjectsList()">
        {{ t('clear') }}
    </button>
    <IndividualStack v-model:distribution="distribution" :colors="categoryColors" />    </section>
  </div>
</template>

<script>
import IndividualStack from '@/components/IndividualStack.vue'
import { t, subjectName } from '@/language'

export default {
  name: 'LeftSidePanel',
  components: {
    IndividualStack
  },

  emits: ['distribution-changed'],

  props: {
    initialDistribution: {
      type: Object,
      default: function () {
        return {}
      }
    }
  },

  data: function () {
    return {
      subjectCategories: [
    'Biologi, bioteknik & medicin',
    'Data & IT',
    'Elektro & reglerteknik',
    'Energi, miljö & geovetenskap',
    'Fysik',
    'Industriell ekonomi',
    'Kemi & material',
    'Maskin & bygg',
    'Matematik',
    'Samhälle & humaniora'
  ],

  categoryColors: {
    'Biologi, bioteknik & medicin': '#7ed957',
    'Data & IT': '#5ec8ff',
    'Elektro & reglerteknik': '#ffe94d',
    'Energi, miljö & geovetenskap': '#4fe0c0',
    'Fysik': '#ffb347',
    'Industriell ekonomi': '#ff7a7a',
    'Kemi & material': '#c6e65a',
    'Maskin & bygg': '#b08a5a',
    'Matematik': '#ff8ad8',
    'Samhälle & humaniora': '#c8a2ff',
    Optional: '#d0d0d0'
  },

      distribution: Object.assign({}, this.initialDistribution)
    }
  },

  mounted: function () {
    this.$emit('distribution-changed', Object.assign({}, this.distribution))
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
    t,
    subjectName,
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
  grid-template-columns: 1fr 1fr;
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
  
  padding: 1.5rem;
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
  font-weight: 600;
  font-size: 1.2rem;
}

.subject-button.selected {
  outline: 3px solid black;
  font-weight: 600;
}
.subject-button {
  font-weight: bold;
  width: 70%;
  display: grid;
  min-height: 3rem;
  box-sizing: border-box;
  flex-shrink: 0;

  grid-template-columns: minmax(0, 1fr);
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem;
  text-align: center;
  cursor: pointer;
  border-radius: 4px;
  flex: 1;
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