<template>
  <section>
    <h1>Pokemon <span class="text-blue-500">{{ id }}</span></h1>

    <img
      :src="`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${id}.svg`"
      class="w-50 h-50 mt-5"
    />
  </section>
</template>

<script lang="ts" setup>
defineProps<{
  id: string;
}>();
</script>
