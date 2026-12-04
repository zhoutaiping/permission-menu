/**
 * 数据权限 mock
 * 模拟 functionList / info 接口返回的 permFlag / optionPerm 字段：
 * - permFlag=1：显示数据权限复选框
 * - optionPerm=1：初始勾选（点击复选框可切换 1/0）
 *
 * 仅给以下 3 个节点注入（模拟接口只对部分菜单返回这两个字段）：
 *   RAA1   数据概览
 *   RAA2   待办消息
 *   RA1/A9 项目总表-列表
 * 真实接口接入后移除此文件的调用即可
 */
const MOCK_DATA_PERM_CODES = ['RAA1', 'RAA2', 'RA1/A9'];

export function applyDataPermMock(nodes) {
  nodes.forEach((n) => {
    if (MOCK_DATA_PERM_CODES.includes(String(n.code))) {
      n.permFlag = 1;
      n.optionPerm = 1;
    }
    if (n.childs && n.childs.length) applyDataPermMock(n.childs);
  });
  return nodes;
}

export default applyDataPermMock;
