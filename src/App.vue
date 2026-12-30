<script>
import { RouterView } from 'vue-router'
import SubjectPanel from '@/components/LeftSidePanel.vue'
import TopBar from '@/components/TopBar.vue'

function getSessionDistribution() {
  try {
    const storedDistribution = sessionStorage.getItem('userDistribution')
    return storedDistribution ? JSON.parse(storedDistribution) : {}
  } catch {
    return {}
  }
}

export default {
  name: 'App',
  components: {
    RouterView,
    SubjectPanel,
    TopBar
  },
  data: function () {
    return {
      userDistribution: getSessionDistribution()
    }
  },
  methods: {
    updateUserDistribution: function (distribution) {
      this.userDistribution = { ...distribution }
      sessionStorage.setItem('userDistribution', JSON.stringify(distribution))
    }
  }
}


</script>

<template>
  <div class="app-shell">
    <TopBar />
  <div class="layout">
    <aside class="left-column">
      <SubjectPanel
        :initial-distribution="userDistribution"
        @distribution-changed="updateUserDistribution"
      />
    </aside>
    <main class="right-column">
      <RouterView v-slot="{ Component, route }">
        <component :is="Component" v-bind="route.name === 'Start' || route.name === 'LobbyView' ? { userDistribution } : {}"/>
      </RouterView>
    </main>
  </div>
  </div>
</template>

<style>
.app-shell {
  display: grid;
  grid-template-rows: auto minmax(0, 1fr);
  height: 100vh;
}

.layout {
  display: grid;
  grid-template-columns: 1fr 2fr;
  min-height: 0;
}

.left-column,
.right-column {
  min-width: 0;
  min-height: 0;
}

.right-column {
  background: white url('@/assets/UU_logo_grey.svg') no-repeat -1rem -7rem / 190%;
  background-filter: grayscale(1);
}
</style>

