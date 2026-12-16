import type { PageDictionary } from '../../../core/types'

/** 拉取请求自动加入策略。 */
const actions: Readonly<Record<string, string>> = {
  'Fix failing checks': '修正失敗的檢查',
  'Resolve merge conflicts': '解決合併衝突',
  'Respond to reviewers': '回應審查者',
  'Respond to Copilot code reviews': '回應 Copilot 程式碼審查',
  'Address security review comments': '處理安全性審查留言'
}

export default {
  regexp: [
    [/^(\d+) pull request polic(?:y|ies)$/, '$1 個拉取請求原則'],
    [/^Policy menu for (.+)$/, '$1 的原則選單'],
    [/^Initial actions ?(?:\(required\)|（必填）)$/, '初始動作（必填）'],
    [
      /^Delete (Fix failing checks|Resolve merge conflicts|Respond to reviewers|Respond to Copilot code reviews|Address security review comments)$/,
      (_, action: string) => '刪除' + actions[action]
    ]
  ],
  scoped: {
    'New pull request policy': '新增拉取請求原則',
    '/ New pull request policy': '/ 新增拉取請求原則',
    'Policy status': '原則狀態',
    'Delete policy?': '刪除原則？',
    'Are you sure you want to delete this policy? This action cannot be undone.': '確定要刪除此原則嗎？此動作無法復原。',
    'Your account does not have an eligible Copilot license. You can still manage enrollment policies for eligible pull request authors.':
      '你的帳號沒有符合資格的 Copilot 授權。仍可為符合資格的拉取請求作者管理自動加入原則。',
    'Automatically enroll pull requests in Copilot Agent Merge': '自動將拉取請求加入 Copilot 代理合併',
    'Start Agent merge with the selected actions on eligible pull requests.': '對符合資格的拉取請求啟動代理合併，執行所選動作。',
    'Include drafts': '包含草稿',
    'Enroll draft pull requests before they are marked ready for review.': '在草稿拉取請求標示為可供審查前將其加入。',
    'Initial actions': '初始動作',
    'Fix failing checks': '修正失敗的檢查',
    'Resolve merge conflicts': '解決合併衝突',
    'Respond to reviewers': '回應審查者',
    'Respond to Copilot code reviews': '回應 Copilot 程式碼審查',
    'Respond to Copilot codereviews': '回應 Copilot 程式碼審查',
    'Address security review comments': '處理安全性審查留言',
    'Address security reviewcomments': '處理安全性審查留言',
    'Apply this policy to matching pull requests': '將此原則套用至符合條件的拉取請求',
    'Do not apply this policy to pull requests': '不將此原則套用至拉取請求'
  }
} satisfies PageDictionary
