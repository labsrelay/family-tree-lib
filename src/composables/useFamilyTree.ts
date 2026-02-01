 
import {type NodeData, type FamilyNode, type Parent, type Person} from '../types/familyTreeTypes'
 import { uuid } from 'vue3-uuid';


export const useFamilyTree = () => {
 

const getNodeTemplate = (defaults:Record<string, any>,isChild:boolean = true) => {
    const template: Person ={
        title :"",
        name :"",
        lastname :"",
        middlenames :"",
        gender :"",
        isParent : !isChild,
        parentId :"",
        ownParentId :"",
        birthyear :0,
        deathyear :0,
        image :"",
        mariedyear :0,
        parentyear :0,
        haschildren: false,
        ismaried: false
         
    };
    return Object.assign(template, defaults)

}
const updateNode = (node:any, key:string, value:any) =>{
    if(Object.keys(node).includes(key)){

        node.data[key] = value
    }

}

const createParentNode = (data: Parent | any)    =>{
    const parent:NodeData = {
        key: uuid.v4(),
        type:"person",
        data,
        selectable:true,
    };
    return parent;
}

const createChildNode = (data: Person)    =>{
    const child:NodeData = {
        key: uuid.v4(),
        type:"person",
        data
    };
    return child;
}

const extractForm = (tree:any)=>{
    const {data,children} = tree 
    let form:any = {
        father: data.father.data,
        mother:data.mother.data,
        children: children.map((child: any)=> child.data),
    }
    return form

}
 
 const initFamilyNode = () =>{
     
    const father: Parent = getNodeTemplate({name:"father"}, false);
    const mother: Parent =  getNodeTemplate({name:"mother"}, false);
    const child: Person =  getNodeTemplate({name:"child"});
    const    parents:any = createParentNode( {
                father: createParentNode(father) ,
                mother:createParentNode(mother),
        }
        );
// parents.type = "parent"


    return {
        ...parents,
        // selectable:false, 
        familyNodeId:uuid.v4(),
        children:[createChildNode(child)]
        
    }
 }
  

  return {
    initFamilyNode,
    createChildNode,
    extractForm,
    updateNode
  }
}

