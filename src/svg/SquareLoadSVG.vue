<script setup lang="ts">
const props = defineProps<{
  width: string
  height: string
}>()
</script>

<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="75 75 1050 1050"
    :width="props.width"
    :height="props.height"
    preserveAspectRatio="xMidYMid meet"
    xmlns:c2pa="http://c2pa.org/manifest"
  >
    <rect x="75" y="75" width="300" height="300" fill="#c00000">
      <animate
        attributeName="fill"
        calcMode="discrete"
        dur="0.8s"
        repeatCount="indefinite"
        keyTimes="0;0.125;0.25;0.375;0.5;0.625;0.75;0.875"
        values="#c00000;#c00000;#c00000;#c00000;#c00000;#d9d9d9;#d9d9d9;#d9d9d9"
      />
    </rect>
    <rect x="450" y="75" width="300" height="300" fill="#d9d9d9">
      <animate
        attributeName="fill"
        calcMode="discrete"
        dur="0.8s"
        repeatCount="indefinite"
        keyTimes="0;0.125;0.25;0.375;0.5;0.625;0.75;0.875"
        values="#d9d9d9;#c00000;#c00000;#c00000;#c00000;#c00000;#d9d9d9;#d9d9d9"
      />
    </rect>
    <rect x="825" y="75" width="300" height="300" fill="#d9d9d9">
      <animate
        attributeName="fill"
        calcMode="discrete"
        dur="0.8s"
        repeatCount="indefinite"
        keyTimes="0;0.125;0.25;0.375;0.5;0.625;0.75;0.875"
        values="#d9d9d9;#d9d9d9;#c00000;#c00000;#c00000;#c00000;#c00000;#d9d9d9"
      />
    </rect>
    <rect x="825" y="450" width="300" height="300" fill="#d9d9d9">
      <animate
        attributeName="fill"
        calcMode="discrete"
        dur="0.8s"
        repeatCount="indefinite"
        keyTimes="0;0.125;0.25;0.375;0.5;0.625;0.75;0.875"
        values="#d9d9d9;#d9d9d9;#d9d9d9;#c00000;#c00000;#c00000;#c00000;#c00000"
      />
    </rect>
    <rect x="825" y="825" width="300" height="300" fill="#c00000">
      <animate
        attributeName="fill"
        calcMode="discrete"
        dur="0.8s"
        repeatCount="indefinite"
        keyTimes="0;0.125;0.25;0.375;0.5;0.625;0.75;0.875"
        values="#c00000;#d9d9d9;#d9d9d9;#d9d9d9;#c00000;#c00000;#c00000;#c00000"
      />
    </rect>
    <rect x="450" y="825" width="300" height="300" fill="#c00000">
      <animate
        attributeName="fill"
        calcMode="discrete"
        dur="0.8s"
        repeatCount="indefinite"
        keyTimes="0;0.125;0.25;0.375;0.5;0.625;0.75;0.875"
        values="#c00000;#c00000;#d9d9d9;#d9d9d9;#d9d9d9;#c00000;#c00000;#c00000"
      />
    </rect>
    <rect x="75" y="825" width="300" height="300" fill="#c00000">
      <animate
        attributeName="fill"
        calcMode="discrete"
        dur="0.8s"
        repeatCount="indefinite"
        keyTimes="0;0.125;0.25;0.375;0.5;0.625;0.75;0.875"
        values="#c00000;#c00000;#c00000;#d9d9d9;#d9d9d9;#d9d9d9;#c00000;#c00000"
      />
    </rect>
    <rect x="75" y="450" width="300" height="300" fill="#c00000">
      <animate
        attributeName="fill"
        calcMode="discrete"
        dur="0.8s"
        repeatCount="indefinite"
        keyTimes="0;0.125;0.25;0.375;0.5;0.625;0.75;0.875"
        values="#c00000;#c00000;#c00000;#c00000;#d9d9d9;#d9d9d9;#d9d9d9;#c00000"
      />
    </rect>
    <rect x="450" y="450" width="300" height="300" fill="#c00000" />
  </svg>
</template>

<style>
svg {
  max-width: 100%;
}
</style>
