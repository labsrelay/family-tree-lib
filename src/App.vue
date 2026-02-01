<script setup lang="ts">
import { ref } from 'vue';
import Vue3TreeOrg from './components/vue3-tree-org/tree-org.vue'
import FamilyTree from './components/FamilyTree.vue';

 import { uuid } from 'vue3-uuid';
import FamilyTreeEditor from './components/FamilyTreeEditor.vue';
  const NAMESPACE = "65f9af5d-f23f-4065-ac85-da725569fdcd";

  const UUID = ref<string|any>('');
  const choose = ( type ) => {
    if ( type === 3 ) {
      UUID.value =  uuid.v3();
    } else if ( type === 4) {
      UUID.value = uuid.v4();
    } else if ( type === 5 ) {
      UUID.value = uuid.v5("Name 1", NAMESPACE);
    } else {
       UUID.value = uuid.v1();
    }
  }

// import HelloWorld from './components/HelloWorld.vue'
const  fmlt_data = ref([
{
    key: '0',
    type: 'parent',
    styleClass: '!bg-indigo-100 text-white rounded-xl',
    data: {
      left: { label: 'Mother', info: '…',gender: 'female', name:"Mom" },
      right: { label: 'Father', info: '…',gender: 'male', name:"Dad"  }
    },
    children: [
      {
        key: '0_1',
        type:'person',
        data: { 
          label: 'Child',gender: 'male',name:"Child" 
        }
      }
    ] 
    },     
 
])


const data = ref({
    key: '0',
    type: 'person',
    data: {
        image: 'https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png',
        name: 'Amy Elsner',
        title: 'CEO'
    },
    // children: [
    //     {
    //         key: '0_0',
    //         type: 'person',
    //         data: {
    //             image: 'https://primefaces.org/cdn/primevue/images/avatar/annafali.png',
    //             name: 'Anna Fali',
    //             title: 'CMO'
    //         },
    //         children: [
    //             {
    //                 key: '0_0_0',
    //                 label: 'Sales'
    //             },
    //             {
    //                 key: '0_0_"1',
    //                 label: 'Marketing'
    //             }
    //         ]
    //     },
    //     {
            // key: '0_1',
            // type: 'person',
            // data: {
            //     image: 'https://primefaces.org/cdn/primevue/images/avatar/stephenshaw.png',
            //     name: 'Stephen Shaw',
            //     title: 'CTO'
            // },
    //         children: [
    //             {
    //                 key: '0_1_0',
    //                 label: 'Development'
    //             },
    //             {
    //                 key: '0_1_1',
    //                 label: 'UI/UX Design'
    //             }
    //         ]
    //     }
    // ]
});

/*

{
    key: '0',
    type: 'person',
    styleClass: '!bg-indigo-100 text-white rounded-xl',
    data: {
        image: 'https://primefaces.org/cdn/primevue/images/avatar/amyelsner.png',
        name: 'Amy Elsner',
        title: 'CEO'
    }

{
  id: 'p1',
  name: 'John Doe',
  gender: 'male', // optional
  birth: '1980',
  death: null,
  meta: 'Engineer',
  avatar: '/avatars/john.png'
}
*/
</script>

<template>
<div>
 <!-- <FamilyTree :nodes="data" /> -->
 <!-- <FamilyTreeEditor /> -->
  <Vue3TreeOrg />
  
</div>
</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
