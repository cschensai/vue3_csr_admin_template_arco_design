<script setup>
import { cloneDeep } from 'lodash-es'
import { ref } from 'vue'
import { VueDraggable } from 'vue-draggable-plus'
import { Modal } from '@arco-design/web-vue'

const columns = [
  {
    title: 'Name',
    dataIndex: 'name',
  },
  {
    title: 'age',
    dataIndex: 'age',
  },
  {
    title: 'gender',
    dataIndex: 'gender',
  },
  {
    title: 'address',
    dataIndex: 'address',
  },
]
const data = ref([
  {
    group: 'group1',
    children: [
      { key: '1', name: '张三 (Index 0)', age: 23, gender: 'male', address: '北京市朝阳区' },
      { key: '2', name: '李四 (Index 1)', age: 25, gender: 'female', address: '上海市浦东新区' },
      { key: '3', name: '王五 (Index 2)', age: 30, gender: 'male', address: '深圳市南山区' },
      { key: '4', name: '赵六 (Index 3)', age: 28, gender: 'female', address: '成都市武侯区' },
    ],
  },
  {
    group: 'group2',
    children: [
      { key: '5', name: '张三 (Index 0)', age: 23, gender: 'male', address: '北京市朝阳区' },
      { key: '6', name: '李四 (Index 1)', age: 25, gender: 'female', address: '上海市浦东新区' },
      { key: '7', name: '王五 (Index 2)', age: 30, gender: 'male', address: '深圳市南山区' },
      { key: '8', name: '赵六 (Index 3)', age: 28, gender: 'female', address: '成都市武侯区' },
      { key: '9', name: '赵六 (Index 3)', age: 28, gender: 'female', address: '成都市武侯区' },
      { key: '10', name: '赵六 (Index 3)', age: 28, gender: 'female', address: '成都市武侯区' },
      { key: '11', name: '赵六 (Index 3)', age: 28, gender: 'female', address: '成都市武侯区' },
      { key: '12', name: '赵六 (Index 3)', age: 28, gender: 'female', address: '成都市武侯区' },
      { key: '13', name: '赵六 (Index 3)', age: 28, gender: 'female', address: '成都市武侯区' },
      { key: '14', name: '赵六 (Index 3)', age: 28, gender: 'female', address: '成都市武侯区' },
      { key: '15', name: '赵六 (Index 3)', age: 28, gender: 'female', address: '成都市武侯区' },
    ],
  },
  {
    group: 'group3',
    children: [
      { key: '11', name: '张三 (Index 0)', age: 23, gender: 'male', address: '北京市朝阳区' },
      { key: '12', name: '李四 (Index 1)', age: 25, gender: 'female', address: '上海市浦东新区' },
      { key: '13', name: '王五 (Index 2)', age: 30, gender: 'male', address: '深圳市南山区' },
      { key: '14', name: '赵六 (Index 3)', age: 28, gender: 'female', address: '成都市武侯区' },
    ],
  },
])

const cloneData = ref([])

function handleDragStart(e) {
  cloneData.value = cloneDeep(data.value)
  console.log(333, cloneData.value)
}
function handleDragEnd(e) {
  Modal.confirm({
    title: '提示',
    content: '确定要保存吗？',
    alignCenter: false,
    top: '120px',
    onOk: () => {
      console.log(1111, cloneDeep(data.value))
    },
    onCancel() {
      data.value = cloneData.value
      console.log(2222, data.value)
    },
  })
}
</script>

<template>
  <a-collapse :default-active-key="['group1', 'group2', 'group3']" expand-icon-position="right">
    <a-collapse-item v-for="group in data" :key="group.group" :header="group.group">
      <template #expand-icon>
        <icon-plus />
      </template>
      <VueDraggable
        v-model="group.children"
        target=".sort-target"
        :animation="150"
        :group="{ name: 'shared-drag-group', pull: true, put: true }"
        filter=".empty-text"
        handle=".drag-icon"
        scroll
        @start="handleDragStart"
        @end="handleDragEnd"
      >
        <table class="drag-table">
          <thead class="table-head">
            <tr>
              <th>{{ null }}</th>
              <th>姓名</th>
              <th>年龄</th>
              <th>性别</th>
              <th>地址</th>
            </tr>
          </thead>
          <tbody class="sort-target">
            <tr v-for="item in group.children" :key="item.key" class="table-item">
              <td class="drag-icon" width="30">
                <icon-drag-dot-vertical />
              </td>
              <td>{{ item.name }}</td>
              <td>{{ item.age }}</td>
              <td>{{ item.gender === 'male' ? '👨 男' : '👩 女' }}</td>
              <td>{{ item.address }}</td>
            </tr>
            <tr v-if="!group.children?.length" class="empty-text">
              <td :colspan="4">
                暂无数据
              </td>
            </tr>
          </tbody>
        </table>
      </VueDraggable>
    </a-collapse-item>
  </a-collapse>
  <div>
    <pre>{{ JSON.stringify(data, null, 2) }}</pre>
  </div>
</template>

<style scoped lang="less">
.drag-table {
  width: 100%;
  border-collapse: collapse;
  background-color: #fff;
  border-radius: 4px;
  overflow: hidden;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);

  .table-head {
    background-color: #f2f3f5;

    tr {
      th {
        padding: 12px 16px;
        text-align: left;
        font-weight: 600;
        font-size: 14px;
        color: #1d2129;
        border-bottom: 1px solid #e5e6eb;
        white-space: nowrap;

        &:first-child {
          padding-left: 20px;
        }

        &:last-child {
          padding-right: 20px;
        }
      }
    }
  }

  .sort-target {
    tr {
      transition: all 0.2s ease;
      border-bottom: 1px solid #e5e6eb;

      &:last-child {
        border-bottom: none;
      }

      &:hover {
        background-color: #f7f8fa;
      }

      &.table-item {
        &:hover {
          background-color: #f2f3f5;
        }
        .drag-icon {
          cursor: move;
        }
      }

      td {
        padding: 12px 16px;
        font-size: 14px;
        color: #1d2129;
        line-height: 1.5;

        &:first-child {
          padding-left: 20px;
        }

        &:last-child {
          padding-right: 20px;
        }
      }
    }
    .empty-text {
      font-size: 14px;
      text-align: center;
    }
  }
}
</style>
