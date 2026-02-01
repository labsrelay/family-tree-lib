

<script setup lang="ts">
import { computed, ref } from 'vue';
import 'primeicons/primeicons.css'
import OrganizationChart from 'primevue/organizationchart';
import SimpleNode from './SimpleNode.vue';
import type { NodeData } from '../types/familyTreeTypes';

const props = defineProps<{
  node: any
  
}>() 
const emit = defineEmits(['selected'])
const isParentNode = computed(()=>{
    const {father, mother} = props.node.data 
    return father && mother? true : false
    
})
// console.log("wrapper",props.node.data.father, isParentNode.value)
const parent1 = ref({            
            key: '0_1',
            type: 'person',
            // leaf:false,
            data: {
                image: 'https://primefaces.org/cdn/primevue/images/avatar/stephenshaw.png',
                name: 'Stephen Shaw',
                title: 'CTO'
            }});

const parent2 = ref({
        key: '0',
    type: 'person',
    // leaf:false,
    data: {
        image: 'https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png',
        name: 'Amy Elsner',
        title: 'CEO'
    }
})    

const selection = ref({});
const parentSelected = (data: any)=>{
    // console.log(data)
    emit('selected',data)

}
// const isParent = computed(()=> props.node?.type === 'parent')

// export default {
//   components: { SimpleNode },
//   props: {
//     node: Object
//   },
//   computed: {
//     isParent() {
//       return this.node.data?.type === 'parent';
//     }
//   }
// }
</script>
<template>

            <div class="node-wrapper">
                <!-- Parent node content -->
            
                <div class="parent-container" v-if="isParentNode">
                    <SimpleNode :node="node.data.father" @select="parentSelected($event)" />
                    <!-- <SimpleNode :node="parent1" /> -->
                    <!-- <span class="pi pi-sparkles"></span> -->
                    <!-- <span class="pi pi-plus"></span> -->
                    <!-- <span class="pi pi-sync"></span> -->
                    <span class="pi pi-home"></span>
                    <!-- <SimpleNode :node="node.data.mother" /> -->
                    <SimpleNode :node="node.data.mother" @select="parentSelected($event)"  />
                </div>
                <div v-else class="flex flex-col">
                <div class="flex flex-col items-center"   >
                    <img v-if="node.data.image":alt="node.data.name" :src="node.data.image" class="mb-4 w-12 h-12" />
                    <span class="font-bold mb-2">{{ node.data.name }}</span>
                    <span>{{ node.data.title }}</span>
                </div>
            </div>
            </div>


</template>
<style scoped>
.parent-container {
  display: flex;
  gap: 1rem;
  align-items: center;
  justify-content: center;
}
</style>
