<script setup lang="ts">
import OrgTree from '@liushuai05/org-tree';
import '@liushuai05/org-tree/dist/org-tree.css';
    // import vue3TreeOrg from 'vue3-tree-org'
import { ref } from 'vue';

      const horizontal = ref(false)
      const collapsable= ref(true)
      const onlyOneNode= ref(true)
      const cloneNodeDrag= ref(true)
      const expandAll= ref(true)
      const style = ref({
        background: "#fff",
        color: "#5e6d82",
      })

    const onMenus = ({ node, command })=> {
      console.log(node, command);
    }
    const onNodeClick = (e, data)=> {
      console.log(e,data)
    //   this.$Message.info(data.label);
    }
    const expandChange = ()=> {
    //   this.toggleExpand(this.data, this.expandAll);
    }
 
    const tree = ref({
          "id":1,"label":"xxx科技有限公司",
          "data":{isParent:true},
          "children":[
              {
                  "id":2,"pid":1,"label":"产品研发部",
                  "style":{"color":"#fff","background":"#108ffe"},
                  "children":[
                      {"id":6,"pid":2,"label":"禁止编辑节点","disabled":true},
                      {"id":8,"pid":2,"label":"禁止拖拽节点","noDragging":true},
                      {"id":10,"pid":2,"label":"测试"}
                  ]
              },
              {
                  "id":3,"pid":1,"label":"客服部",
                  "children":[
                      {"id":11,"pid":3,"label":"客服一部"},
                      {"id":12,"pid":3,"label":"客服二部"}
                  ]
              },
              {"id":4,"pid":1,"label":"业务部"}
          ]
      })

      const     defineMenus = (e, node) =>{
      if (node.disabled) {
        return [
            // { name:'复制', command: 'copy' },
            { name:'Delete', command: 'delete' },
        ]
      } else {
        return [
            // { name:'Copy', command: 'copy' },
            { name:'Add', command: 'add' },
            { name:'Edit', command: 'edit' },
            { name:'Delete', command: 'delete' },
        ]
      }
    }
      const renderContent = (h, data)=> {
       
        console.log("data",h);
        return h(
          "span",
          {
            style: {
              width: "100%",
              display: "block",
              textAlign: "left",
            },
          },
          [
            h("dd", [
              h("img", { src: data.avatar, style: { width: "60px", height: "60px" } }),
            ]),
            data.user &&
              h("dd", { style: { fontSize: "10px" } }, "用户名：" + data.user),
          ]
        );
      }
      // NodeClick(e,data){
      //     top.location = '{php echo webUrl('relationship/diagram')}' +'&agentid='+ data.id;
      // },
      const collapse = (list)=> {
        // var _this = this;
        list.forEach(function (child) {
          if (child.expand) {
            child.expand = false;
          }
          child.children && collapse(child.children);
        });
      }
     const onExpand = (e, data)=> {
        if ('expand' in data) {
          data.expand = !data.expand;
          if (!data.expand && data.children) {
            collapse(data.children);
          }
        } else {
          //   this.$set(data, 'expand', true);
          // 深拷贝
          tree.value = JSON.parse(JSON.stringify(tree.value));
        }
      }
      // toggleExpand(data, val) {
      //     var _this = this;
      //     if (Array.isArray(data)) {
      //         data.forEach(function(item) {
      //             _this.$set(item, "expand", val);
      //             if (item.children) {
      //                 _this.toggleExpand(item.children, val);
      //             }
      //         });
      //     } else {
      //         this.$set(data, "expand", val);
      //         if (data.children) {
      //             _this.toggleExpand(data.children, val);
      //         }
      //     }
      // },
      const initOrg = () => {
        // this.$set(this.data, 'expand', true);
         
        tree.value = JSON.parse(JSON.stringify(tree.value));
        if (tree.value.children) {
          // this.data.children.forEach((item,index)=>{
          //     this.$set(item,'expand',true);
          // })
        }
      }      
 
</script>

<template>
       <!-- <div class="org-content">
      <OrgTree
        :data="tree"
        collapsable
        @on-expand="onExpand"
        :horizontal="true"
        :render-content="renderContent"
        
        initOrg
      />
      </div>      -->
      <div style="height: 95vh;">
        <vue3-tree-org
            :data="tree"
            :horizontal="horizontal"
            :collapsable="collapsable"
            :label-style="style"
            :node-draggable="true"
            :scalable="false"
            :only-one-node="onlyOneNode"
            :default-expand-level="2"
            :clone-node-drag="cloneNodeDrag"
            :define-menus="defineMenus"
            @on-contextmenu="onMenus"
            @on-node-click="onNodeClick"
        >
            
            <template v-slot="{node}">
                <div class="tree-org-node__text node-label">
                    
                <div class="flex flex-col md:flex-row gap-4">
                  <div class="flex-1 bg-blue-200 p-4">
                    Left
                  </div>
                  <div class="flex-1 bg-green-200 p-4">
                    Right with very long name
                  </div>
                </div>                     
                    <div>节点名称：{{node.label}}</div>
                </div>
            </template> 
            <template v-slot:expand="{node}">
                <div>{{node.children.length}}</div>
            </template>
        </vue3-tree-org>
    </div>  
</template>

<style lang="scss" scoped>
.tree-org-node__text {
    text-align: left;
    font-size: 14px;
    .custom-content {
        padding-bottom: 8px;
        margin-bottom: 8px;
        border-bottom: 1px solid currentColor;
    }
}
</style>
