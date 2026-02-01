//  import {type NodeData, type FamilyNode, type Parent, type Person} from '../../types/familyTreeTypes'
//  import { uuid } from 'vue3-uuid';

import { Program } from "../commander/Program";
import type { CommandDefinition } from "../commander/types";
// import type { ManageTree } from "./manage";


export class TreeCli { 

    program: Program 
    // manage:ManageTree 

    constructor(program: Program  ){
        this.program =  program 
        // this.program =  new Program()
        // this.manage = treeManager
    }

    createCommand(props:CommandDefinition){
        const {command,arg,options,action} = props
        // const prog = new Program()
        // const prog = this.program
        this.program.command(command)
            .argument(arg) 
            .registerOptionList(options)
            .action(action) 
        return this.program

    }
}


 