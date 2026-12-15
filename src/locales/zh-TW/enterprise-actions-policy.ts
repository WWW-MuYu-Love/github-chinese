import type { PageDictionary } from '../../core/types'
import { policyActors } from './enterprise/policies'
import { DELETE_EVENT_LABELS, EVENT_LABELS, EVENT_OPTIONS, policyEventRules } from './repo-settings/actions-policies'

// 企业新建和编辑页的选择器可单独挂载在表单外。只认原生事件选项和已选事件行，避免翻译同名参与者。
const selectedEvent = 'li:has(input[name="allowed_events[]"]), li:has(button[data-telemetry-action="repo.ruleset_form.delete_option"])'

export default {
  contextual: [
    ...policyEventRules('form[action*="/settings/policies/actions"]'),
    ['[role="listbox"] [role="option"]:is(' + EVENT_OPTIONS + ')', EVENT_LABELS],
    [':is(' + selectedEvent + ') > :is(.wb-break-word, [data-component="ActionList.Item.Label"])', EVENT_LABELS],
    [':is(' + selectedEvent + ') > button ~ [data-component="Tooltip"]', DELETE_EVENT_LABELS],
    [
      ':is([role="listbox"], [role="menu"], [data-component="AnchoredOverlay"]) :is([role="option"], [role="menuitem"], [role="menuitemcheckbox"]), ' +
        'li:has([data-telemetry-action="settings.actor_list.remove"]) :is(.wb-break-word, [data-component="ActionList.Item.Label"])',
      { ...policyActors, 'github-advanced-security[bot]': 'GitHub 進階安全性機器人' }
    ]
  ]
} satisfies PageDictionary
