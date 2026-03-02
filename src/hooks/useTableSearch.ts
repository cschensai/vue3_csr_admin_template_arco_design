import { ref } from 'vue'
import type { PaginationProps } from '@arco-design/web-vue'
import { cloneDeep } from 'lodash-es'

export interface SortParams {
  orders?: string | undefined
  sort?: string | undefined
}

export interface SearchParams {
  [key: string]: any
}
export interface UseTableParamsPayload {
  pagination?: Ref<PaginationProps>
  sortParams?: Ref<SortParams>
  searchParams?: Ref<SearchParams>
  isSort?: boolean
  immediate?: boolean
  fetchData?: (params: SearchAllParams) => any
}

export interface SearchAllParams {
  pageNo: number
  pageSize: number
  query?: {
    [key: string]: any
  }
  orders?: string
  sort?: string
}
/**
 *
 * @param payload 配置参数
 *  pagination: 初始化分页参数
 *  sortParams: 初始化排序参数，排序字段和排序方式(一般不用传递)
 *  searchParams: 初始化搜索参数，搜索参数对象
 *  isSort: 表格是否有排序功能,有的话需要传递true 会在回调里增加搜索参数orders和sort
 *  immediate: 是否在onMounted 执行一次搜索, 如果传递true, 会在onMounted 执行一次搜索.
 *  fetchData: 回调函数, 会给一个交互出来的搜索条件对象(分页,搜索,排序),根据最终参数执行请求就行.
 * @returns {
 *  pagination: 分页参数
 *  sortParams: 排序参数
 *  searchParams: 搜索参数
 *  search: 触发搜索函数
 *  handlePageChange: 分页变化处理函数
 *  handleSorterChange: 排序变化处理函数
 *  searchAllParams: 搜索所有参数对象
 * }
 */

/*
   - useTableSearch 管理搜索参数的流程说明:
   - 双向绑定的对象是 搜索参数searchParams
   - 点击搜索的时候把 搜索参数(searchParams) 克隆一份, 放到searchAllParams中, 当做固化数据.
   - 在这个基础上增加分页和排序参数, 组装好交给fetchData 回调.
*/

export function useTableSearch(payload: UseTableParamsPayload) {
  // 分页参数. 用于分页组件的值.
  const pagination = ref<PaginationProps>({
    current: 1,
    pageSize: 20,
    showPageSize: true,
    showTotal: true,
    showJumper: true,
  })
  if (payload.pagination) {
    Object.assign(pagination.value, payload.pagination)
  }

  const sortParams = ref<SortParams>({
    orders: undefined,
    sort: undefined,
  })
  // 如果传递了排序参数, 并且有排序功能, 则合并排序参数.
  if (payload.sortParams && payload.isSort) {
    Object.assign(sortParams.value, payload.sortParams)
  }
  // 搜索表单的值,用于读取用户输入的搜索参数.
  const searchParams = ref<SearchParams>({})
  if (payload.searchParams) {
    searchParams.value = payload.searchParams.value
  }
  // 最终搜索参数. 是基于搜索参数克隆出来的值, 然后合并分页参数和排序参数.得到最终参数
  const searchAllParams = ref<SearchAllParams>({
    pageNo: pagination.value.current,
    pageSize: pagination.value.pageSize,
  })

  // 点击搜索时 深拷贝搜索参数, 过滤空值参数, 合并排序参数, 得到最终参数.searchAllParams
  function mergeSearchAllParams() {
    const params: any = {
      pageNo: pagination.value.current,
      pageSize: pagination.value.pageSize,
    }
    // 1. 深拷贝搜索参数
    const cloneSearchParams = cloneDeep(searchParams.value)

    // 2. 过滤空值参数, 但是保留 false 和 0,
    const nowSearchParam = Object.fromEntries(
      Object.entries(cloneSearchParams).filter(([_, value]) =>
        value || value === false || value === 0,
      ),
    )

    // 3. 如果过滤后的搜索参数有值, 则合并到最终参数.
    if (Object.keys(nowSearchParam).length > 0) {
      params.query = nowSearchParam
    }

    // 4. 合并排序参数.
    if (payload.isSort && sortParams.value.orders) {
      params.orders = sortParams.value.orders
      params.sort = sortParams.value.sort
    }
    searchAllParams.value = params
  }

  /**
   * 搜索函数, 给搜索按钮使用的. 会 固化(克隆)搜索参数,合并排序参数 分页重置为1,得到最终参数 然后调用 fetchData 回调.
   */
  function search() {
    pagination.value.current = 1
    mergeSearchAllParams()
    payload.fetchData?.(searchAllParams.value)
  }

  /**
   * 分页变化处理函数, 直接丢给表格组件即可.
   * @param current 当前页
   */
  function handlePageChange(current: number) {
    pagination.value.current = current
    Object.assign(searchAllParams.value, { pageNo: current })
    payload.fetchData?.(searchAllParams.value)
  }

  /**
   * 每页条数变化处理函数, 直接丢给表格组件即可.
   * @param pageSize 当前每页条数
   */
  function handlePageSizeChange(pageSize: number) {
    pagination.value.pageSize = pageSize
    // 重置当前页为1 ，防止 小页码数 切换大页码数时，找不到当前页
    pagination.value.current = 1
    Object.assign(searchAllParams.value, { pageNo: 1, pageSize })
    payload.fetchData?.(searchAllParams.value)
  }

  function refresh() {
    payload.fetchData?.(searchAllParams.value)
  }
  /**
   *   这个方法导出后, 被表格使用. 排序变化时调用. 升降序取值已和后端协商好, 按照arco的值传递
   */
  function handleSorterChange(dataIndex: string, order: string) {
    // 1. 如果表格没有排序功能, 直接返回.
    if (!payload.isSort) {
      return
    }
    // 2. 如果排序方式不为空, 则合并排序参数.
    if (order) {
      sortParams.value.orders = dataIndex
      sortParams.value.sort = order
      Object.assign(searchAllParams.value, sortParams.value)
    }
    else {
      // 3. 如果排序方式为空, 则清空排序参数.
      sortParams.value.orders = undefined
      sortParams.value.sort = undefined
      delete searchAllParams.value.orders
      delete searchAllParams.value.sort
    }
    payload.fetchData?.(searchAllParams.value)
  }
  /**
   * 在组件挂载时, 如果 immediate 为 true, 则执行搜索. 页面初次访问时搜索一次.
   */
  onMounted(() => {
    if (payload.immediate) {
      search()
    }
  })
  return {
    pagination,
    sortParams,
    searchParams,
    search,
    handlePageChange,
    handleSorterChange,
    searchAllParams,
    refresh,
    handlePageSizeChange,
  }
}
