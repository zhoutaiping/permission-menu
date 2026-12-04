<template>
  <div id="app-root" class="app-container">
    <div class="permission-card">
      <div class="permission-title">
        <span>权限配置列表</span>
        <el-button type="primary" size="small" @click="handleSave">
          保存
        </el-button>
      </div>

      <div class="permission-body">
        <!-- 左侧菜单 -->
        <sidebar-menu
          :menu="menu"
          :active-id="activeId"
          @select="handleSelect"
        ></sidebar-menu>

        <!-- 右侧详情（可通过 locked-codes prop 传入默认锁定 code，不传则用组件内常量） -->
        <permission-detail
          :menu="menu"
          :active-id="activeId"
          :locked-codes="lockedCodes"
        ></permission-detail>
      </div>
    </div>
  </div>
</template>

<script>
import menuData from './data/menu';
import applyDataPermMock from './data/mock';
import { ensureUniqueIds, enforceLocked } from './utils/menu';
import SidebarMenu from './components/SidebarMenu.vue';
import PermissionDetail from './components/PermissionDetail.vue';

export default {
  name: 'App',
  components: { SidebarMenu, PermissionDetail },
  data() {
    return {
      // 预处理：为重复 id 节点生成全局唯一的 _renderKey/_renderIndex，原始 id 保留不动
      menu: applyDataPermMock(ensureUniqueIds(menuData)),
      activeId: 'all',
      // 默认选中且不可取消的权限 code（通过 props 传给 PermissionDetail）
      lockedCodes:[] // ['RAA2', 'RAA1/A1'],
    };
  },
  methods: {
    handleSelect(index) {
      this.activeId = index;
    },
    // 保存：先确保默认锁定节点 isOn=2，再打印所有节点（含选中状态），保留完整树形结构，不做扁平化
    handleSave() {
      enforceLocked(this.menu, this.lockedCodes);
      const cloneTree = (nodes) =>
        nodes.map((n) => {
          const item = {
            id: n.id,
            parentId: n.parentId,
            name: n.name,
            code: n.code,
            type: n.meanType,
            level: n.level,
            isOn: n.isOn,
            childs: n.childs && n.childs.length ? cloneTree(n.childs) : [],
          };
          // 数据权限字段：仅当接口返回过该字段时才携带（做好兼容，不传 undefined）
          if (n.permFlag !== undefined && n.permFlag !== null) {
            item.permFlag = n.permFlag;
          }
          if (n.optionPerm !== undefined && n.optionPerm !== null) {
            item.optionPerm = n.optionPerm;
          }
          return item;
        });
      const result = cloneTree(this.menu);
      console.log('保存的权限数据（完整树形，含选中状态，未扁平化）：', result);
    },
  },
};
</script>

<style>
* {
  box-sizing: border-box;
}
html,
body {
  margin: 0;
  padding: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'PingFang SC',
    'Helvetica Neue', Helvetica, 'Microsoft YaHei', Arial, sans-serif;
  background: #f5f7fa;
  color: #303133;
  height: 100%;
}
#app-root {
  height: 100vh;
  overflow: hidden;
  padding: 24px;
}
.permission-card {
  max-width: 1280px;
  height: 100%;
  margin: 0 auto;
  background: #ffffff;
  border-radius: 6px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
  padding: 24px 28px;
  display: flex;
  flex-direction: column;
}
.permission-title {
  flex-shrink: 0;
  font-size: 18px;
  font-weight: 600;
  color: #303133;
  padding-bottom: 16px;
  border-bottom: 1px solid #ebeef5;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.permission-body {
  flex: 1;
  min-height: 0;
  overflow: hidden;
  display: flex;
  gap: 20px;
  padding-top: 20px;
  align-items: stretch;
}

@media (max-width: 992px) {
  .permission-body {
    flex-direction: column;
  }
  .permission-sidebar {
    width: 100%;
  }
}
</style>
