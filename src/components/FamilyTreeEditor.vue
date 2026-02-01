

<script setup lang="ts"> 
import { reactive, ref } from 'vue'; 
// import { Command } from 'commander'
import hljs from 'highlight.js';
import {
    Terminal,
    TerminalApi,
    type SuccessFunc,
    type FailedFunc,
    type TerminalMessageClass, 
    type DragConfig } from "vue-web-terminal"
import CodeEditor from "simple-code-editor";
import { useFamilyTree } from '../composables/useFamilyTree';
import FamilyTree from './FamilyTree.vue';
import { Program } from '../lib/commander/Program'
import {ManageTree} from '../lib/tree/manage'
import { TreeCli } from '../lib/tree/cli';
import type { CommandDefinition } from '../lib/commander/types';
// import { Vue3TreeOrg } from 'vue3-tree-org';
import Vue3TreeOrg from './vue3-tree-org/tree-org.vue'

 

 
const {initFamilyNode, extractForm} = useFamilyTree()
const tree = ref(initFamilyNode())
tree.value.data.father.selected = true
const data = JSON.stringify(extractForm(tree.value),null,2)
console.log(tree)

const program = new Program()
const treeHandler = new ManageTree()

// program
//   .command('split')
//   .description('Split a string into substrings and display as an array')
//   .argument('<string>', 'string to split')
//   .option('--first', 'display just the first substring')
//   .option('-s, --separator <char>', 'separator character', ',')
//   .action((str: string, options) => {
//     const limit = options.first ? 1 : undefined
//     console.log(options)
//     return str.split(options.separator, limit)
//   })

// program
//   .command('deploy')
//   .option('-e, --env <env>', 'environment')
//   .option('-t, --tags <tag...>', 'labels', [])
//   .action((options) => {
//     return {
//       env: options.env,
//       tags: options.tags,
//     }
//   })

// program
//   .command('new')
//   .argument('<string>', 'item to create')
//   .option('-f, --father <father>', 'Father name','dad')
//   .option('-m, --mother <mother>', 'Mother name')
//   .option('-c, --child <child...>', 'list of children names', [])
//   .action((cmd, options) => {
//     console.log(cmd,options)
    
//     return treeHandler.createFromTerminal(options)
 
//   })

  const programPros:CommandDefinition = {
    command: "new",
    arg:"node", 
    options:[
        { flags: '-f, --father <father>', description: 'Father name', defaultValue:'Dad'},
        { flags: '-m, --mother <mother>', description: 'Mother name', defaultValue:'Mom'},
        { flags: '-c, --child <child...>', description: 'list of children names', defaultValue:[]}
    ],
    action:(...[cmd, options]) => {
        console.log(cmd,options)    
        return treeHandler.createFromTerminal(options as Record<string, any>) 
    }
  }

  const treeCli = new TreeCli(program)
  const createCmd =  treeCli.createCommand(programPros)

const onCursorChange = (e: any)=>{
      const textarea = e.target
  const cursorPos = textarea.selectionStart

  const lines = data.split('\n')

  let currentPos = 0
  let lineNumber = 0

  for (let i = 0; i < lines.length; i++) {
    currentPos += lines[i].length + 1
    if (cursorPos <= currentPos) {
      lineNumber = i
      break
    }
  }

  const clickedLine = lines[lineNumber]

  console.log('Line number:', lineNumber + 1)
  console.log('Line content:', clickedLine)

  }

const terminalName = ref('family-tree')  
const terminalContext = ref('family-tree')  
const dragConf = reactive<DragConfig>({
  width: "50%",
  height: "70%",
  zIndex: 100,
  init: {
    x: 200,
    y: 200
  },
  pinned: false
})

const onExecCmd = (key: string, command: string, success: SuccessFunc, failed: FailedFunc) => {
  if (key === 'fail') {
    failed('Something wrong!!!')
  } else {
    let allClass = ['success', 'error', 'system', 'info', 'warning'];

    let clazz = allClass[Math.floor(Math.random() * allClass.length)];
    // const output = program.parse(`${command}`)


       const cmdResult = createCmd.parse(`${command}`)
       if(cmdResult.ok){

        //    console.log(output)
           //program.parse('deploy -e prod -t api -t web')
           success({
             type: 'json',
             class: clazz as TerminalMessageClass,
             tag: clazz,
             content: treeHandler.extractForm(cmdResult.output) as object
           //   content: `Your command is '${ JSON.stringify(output,null,2)}'`
           })
       } else {
        failed(cmdResult.error.message)
       }


    // try{

    //     const output = createProg.parse(`${command}`)
    //     console.log(output)
    //     //program.parse('deploy -e prod -t api -t web')
    //     success({
    //       type: 'json',
    //       class: clazz as TerminalMessageClass,
    //       tag: clazz,
    //       content: output as object
    //     //   content: `Your command is '${ JSON.stringify(output,null,2)}'`
    //     })
    // }
    // catch(err){
    //     console.log(err)
    //     failed("some went wrong:", err)
    // }
  }
}
const selectedNode = ref()
const onSelectedNode = (data) =>{
    data.selected = true 
    selectedNode.value = {[data.key]:true}
    console.log(data)

}

const _textEditorClose = (state) =>{
    
}
// const props = defineProps<{
//   nodes: any
  
// }>() 
 
</script>
<template>
<div class="flex flex-row md:flex-row h-screen editor-box">
  <div class="w-full md:w-1/2 bg-blue-500 flex items-center justify-center text-white text-2xl">
   
  <!-- <terminal name="my-terminal"
            theme="dark"
            @exec-cmd="onExecCmd"
            :drag-conf="dragConf"
  /> -->
 
 <terminal :name="terminalName" @exec-cmd="onExecCmd" :context="terminalContext">
 
 
 
    <template #helpBox="{showHeader, item}">
      {{ item }}
    </template>

     
    <template #textEditor="{data}">
        <textarea name="editor" 
                  class="t-text-editor" 
                  v-model="data.value" 
                  @focus="data.onFocus" 
                  @blur="data.onBlur"></textarea>
        <div class="t-text-editor-floor" align="center">
            <button class="t-text-editor-floor-btn" @click="_textEditorClose(false)">Cancel</button>
            <button class="t-text-editor-floor-btn" @click="_textEditorClose(true)">Save & Close(Ctrl + S)</button>
        </div>
    </template>
</terminal>



    <!-- <CodeEditor :value="data" :line-nums="true" theme="atom-one-dark" :header="true" :copy-code="false" width="100%" @click="onCursorChange"></CodeEditor> -->
  </div>
  <div class="w-full md:w-1/2 bg-green-500 flex items-center justify-center text-white text-2xl">
    <!-- <FamilyTree :nodes="tree" @node-selected="onSelectedNode" :selection="selectedNode" /> -->
     <Vue3TreeOrg />
  </div>
</div>

 
</template>
<style scoped>
    .editor-box{
        width: 100%;
        height: 90vh;

    }
</style>