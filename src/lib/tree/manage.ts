 import {type NodeData, type FamilyNode, type Parent, type Person} from '../../types/familyTreeTypes'
 import { uuid } from 'vue3-uuid';


export class ManageTree {
//   private rootNode:FamilyNode =  {}
//   private parentNode:NodeData =  {}
//   private childNode:NodeData =  {}




   getNodeTemplate(defaults:Record<string, any>,isChild:boolean = true) : Person{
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

  updateNode(node:NodeData, key:string, value:any){
      if(Object.keys(node.data).includes(key)){
  
          node.data[key] = value
      }
  
  }

  createParentNode(data: Parent ): NodeData {
      const parent:NodeData = {
          key: uuid.v4(),
          type:"person",
          data,
          selectable:true,
          selected:false
      };
      return parent;
  }

  createChildNode(data: Person):NodeData{
      const child:NodeData = {
          key: uuid.v4(),
          type:"person",
          data,
          selected:false
      };
      return child;
  }
  
  extractForm(tree:any){
      const {father,mother,children} = tree 
      let form:any = {
          father: father.data,
          mother:mother.data,
          children: children.map((child: any)=> child.data),
      }
      return form
  
  }
  
  initFamilyNode():FamilyNode{
      
     const father: Parent = this.getNodeTemplate({name:"father"}, false);
     const mother: Parent =  this.getNodeTemplate({name:"mother"}, false);
     const child: Person =  this.getNodeTemplate({name:"child"});
     const    parents:any = this.createParentNode( {
                 father: this.createParentNode(father) ,
                 mother:this.createParentNode(mother),
         } ); 
 
 
     return {
         ...parents,  
         familyNodeId:uuid.v4(),
         children:[this.createChildNode(child)]
         
     }
  }

  validateTerminalOptions(options:Record<string, any>){
    const keys = ['father','mother','child']
    const optKeys = Object.keys(options)
    const check = optKeys.map((opt) => keys.includes(opt))
    return check.length !== 0 && !check.includes(false)

  }
  createFromTerminal(options:Record<string, any>){
      let form:FamilyNode = {}
    if(this.validateTerminalOptions(options)){
        const {father, mother, child} = options
        
        if(father){ 
            form.father = this.createParentNode(this.getNodeTemplate({name:father}, false))
            
        }
        if(mother){ 
            form.mother = this.createParentNode(this.getNodeTemplate({name:mother}, false))
            
        }
        if(child){ 
            if(Array.isArray(child)){
                form.children = child.map((name)=> this.createChildNode(this.getNodeTemplate({name})))

            }else {

                form.children = [this.createChildNode(this.getNodeTemplate({name:child}))]
            }
            
        }
    }
    return form
  }



  /*
  
  
  
  
   
    
  
  */

//   command(name: string) {
//     const cmd = new Command(name)
//     this.commands.set(name, cmd)
//     return cmd
//   }

//   parse(input: string) {
//     const tokens = input.trim().split(/\s+/)
//     if (!tokens.length) return
 
//     const name = tokens.shift()!
//     const command = this.commands.get(name)

//     if (!command) {
//       throw new Error(`Unknown command: ${name}`)
//     }

//     return command.execute(tokens)
//   }
}
