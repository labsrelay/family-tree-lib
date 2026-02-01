
export interface NodeData{
    key: string;
    type: string;
    data: Person | Parent;
    selectable?:boolean,
    selected?:boolean,
}

export interface Person {
    title?: string;
    name?: string;
    lastname?: string;
    middlenames?: string;
    gender?: string;
    isParent?: boolean,
    parentId?: string
    ownParentId?: string
    birthyear?: number;
    deathyear?: number;
    image?: string;
    mariedyear?: number;
    parentyear?: number;    
    haschildren?: boolean;
    ismaried?: boolean;
}

 
// export enum ParentType {
//    Mother = "Mother",
//    Father = "Father"
// }

export interface Parent extends Person {
//    parentType?:ParentType,
   

}

export interface FamilyNode  {
   name?:string;
   familyNodeId?: string;
   father?: NodeData;   
   mother?: NodeData;   
   children?: NodeData[]

}
 