import { gql } from '@apollo/client'

/**
 * 清單用精簡欄位：不含 transferDegrees。
 * 統計數字（totalDegree 等）由後端 SQL 聚合，
 * 避免一張帳單拖入數千筆轉供度數（曾造成 API 記憶體暴衝）。
 */
export const TPC_BILL_FIELDS = gql`
  fragment tpcBillFields on TPCBill {
    id
    billNumber
    billReceivedDate
    billingDate
    billDoc
    totalDegree
    uniqueUserCount
    uniquePowerPlantCount
  }
`

/**
 * 單張帳單詳細頁用：依用戶電號與依電廠的彙總（後端 SQL 聚合）。
 * 刻意不含 transferDegrees——大帳單有數千筆明細（最大近 9,000 筆），
 * 全部抓回來再逐筆畫成表格會讓頁面卡住；畫面需要的只是幾十到一兩百列的彙總。
 */
export const TPC_BILL_DETAIL_FIELDS = gql`
  ${TPC_BILL_FIELDS}
  fragment tpcBillDetailFields on TPCBill {
    ...tpcBillFields
    userDegreeSummaries {
      electricNumber
      totalDegree
      powerPlantCount
      user {
        id
        name
      }
    }
    powerPlantDegreeSummaries {
      totalDegree
      electricNumberCount
      powerPlant {
        id
        name
        number
      }
    }
  }
`
