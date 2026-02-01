

<script setup lang="ts">
import OrganizationChart from 'primevue/organizationchart';
import { computed, reactive, ref, watch } from 'vue';
import SimpleNode from './SimpleNode.vue';
import NodeWrapper from './NodeWrapper.vue';
import { useFamilyTree } from '../composables/useFamilyTree';

const props = defineProps<{
  nodes: any,
  selection:any
  
}>() 
const emit = defineEmits(['node-selected'])
// reactive({[props.nodes.data.father.key]:true})
const selection = ref(props.selection)
const selectionRo = computed(()=> props.selection)
const orgKey = ref()
watch(selectionRo,(val)=>{
    console.log('=====>>>',val,selection.value)
    selection.value = val
    orgKey.value +=1
})
// computed(()=> props.selection);
// console.log('selection', selection.value)
const {initFamilyNode, createChildNode} = useFamilyTree()
const data = initFamilyNode()
// data.children.push(createChildNode({name:"child2"}))
// data.children.push(initFamilyNode())
console.log(data)
const isParentFn = (node)=>{
    const {father, mother} = node.data 
    return father && mother? true : false
}
const nodeRef = ref('nodeRef')
const disableSelect = (data)=>{
    if(data.data.isParent){
        // selection.value = {[data.key]:true}
        
    }
    // console.log(selection.value )
}
const nodeSelected = (data)=>{
    // console.log(selection.value,data )
    if(!isParentFn(data)){

        emit( "node-selected",data)
    }  
    
}

// export default {
//   components: { OrganizationChart, NodeWrapper },
//   props: {
//     nodes: { type: Array, required: true },
//   }
// }
</script>
<template> 
    <!-- <SimpleNode :node="nodes"/> -->
    <OrganizationChart :ref_key="orgKey" v-model:selectionKeys="selection" :value="nodes" collapsible selectionMode="multiple" @node-select="nodeSelected">
        <template #person="slotProps">
            <NodeWrapper   :node="slotProps.node" @selected="nodeSelected"  />
             
             <!-- <div v-else class="flex flex-col">
                <div class="flex flex-col items-center">
                    <img :alt="slotProps.node.data.name" :src="slotProps.node.data.image" class="mb-4 w-12 h-12" />
                    <span class="font-bold mb-2">{{ slotProps.node.data.name }}</span>
                    <span>{{ slotProps.node.data.title }}</span>
                </div>
            </div>   -->
        </template>
 
        <template #default="slotProps">
            <span>{{ slotProps.node.label }}</span>
        </template>
    </OrganizationChart>    
    <!-- <OrganizationChart :value="nodes">
  
    <template #default="slotProps">
         <span>{{ slotProps.node.label }}</span>
      <NodeWrapper :node="slotProps.node" />
    </template> 
  </OrganizationChart>  -->
</template>