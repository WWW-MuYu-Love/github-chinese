import type { PageDictionary } from '../../core/types'

/** 企业与存储库机密扫描的自定义模式表单。输入中的正则表达式和示例保持原值。 */
export default {
  scoped: {
    'Dry run queued': '试运行已加入队列',
    'Update pattern': '更新模式',
    'No dry runs queued': '没有排队中的试运行',
    'Nothing to display yet. Queue a dry run to see results': '暂无内容可显示。将试运行加入队列以查看结果',
    'Delete this pattern': '删除此模式',
    'Once you delete this pattern, it will stop scanning repositories.': '删除此模式后，将停止使用它扫描存储库。',
    'Unpublish this pattern?': '取消发布此模式？',
    "A dry run unpublishes this pattern. Until you publish it again, push protection won't block its matches and secret scanning won't surface its alerts.":
      '试运行会取消发布此模式。重新发布前，推送保护不会阻止匹配项，机密扫描也不会显示相关警报。',
    'Unpublish and dry run': '取消发布并试运行',
    "Pattern saved. The dry run is in progress, you'll get an email when results are available.":
      '模式已保存。试运行正在进行，结果可用时会通过电子邮件通知你。',
    'Cancel dry run': '取消试运行',
    'Cancelling...': '正在取消...',
    'New custom pattern': '新建自定义模式',
    'Pattern name *': '模式名称 *',
    'Pattern name': '模式名称',
    'A distinctive name for the pattern': '便于识别此模式的名称',
    'This cannot be edited after saving.': '保存后无法编辑。',
    'Secret format (specified as a regular expression) *': '机密格式（使用正则表达式指定）*',
    'Secret format (specified as a regular expression)': '机密格式（使用正则表达式指定）',
    'The pattern for the secret, specified as a regular expression.': '使用正则表达式指定的机密模式。',
    'Learn more about defining custom patterns.': '详细了解如何定义自定义模式。',
    'Less options': '收起选项',
    'Before secret': '机密之前',
    'After secret': '机密之后',
    'Additional match requirements': '附加匹配要求',
    'Add extra patterns that detected secrets must or must not match, e.g. "[a-z]" would ensure any detected secrets contain at least one lowercase character.':
      '添加检测到的机密必须匹配或不得匹配的模式。例如，使用“[a-z]”可确保检测到的机密至少包含一个小写字母。',
    'Add requirement': '添加要求',
    'Test string *': '测试字符串 *',
    'Test string': '测试字符串',
    'Provide a sample test string to make sure your configuration matches the patterns you expect.':
      '提供示例测试字符串，确认配置能按预期匹配模式。',
    'Patterns must be published to be included in push protection. Enable push protection for this pattern under':
      '模式必须先发布才能用于推送保护。要为此模式启用推送保护，请前往',
    'Pattern configurations.': '模式配置。',
    'Additional secret format': '附加机密格式',
    'Generate with AI': '使用 AI 生成',
    'Generate with Al': '使用 AI 生成',
    'Generate regular expression': '生成正则表达式',
    'I want a regular expression that *': '我需要一个能实现以下功能的正则表达式 *',
    'I want a regular expression that': '我需要一个能实现以下功能的正则表达式',
    'finds a valid URL that starts with http or https and contains the word CompanyXYZ':
      '查找以 http 或 https 开头且包含单词 CompanyXYZ 的有效网址',
    'Examples of what I am looking for': '我想要匹配的示例',
    'This AI-powered feature may produce inaccurate results. Double-check the expressions generated and make any necessary adjustments.':
      '此 AI 功能可能会产生不准确的结果。请仔细检查生成的表达式，并根据需要进行调整。',
    'Generate suggestions': '生成建议',
    'Field cannot be blank': '字段不能为空',
    'No expressions were generated. Please retry with a different description.': '未生成任何表达式。请换一种描述重试。',
    'Learn more about defining custom patterns': '详细了解如何定义自定义模式',
    'Save and dry run': '保存并试运行',
    '- No matches': '－ 无匹配项',
    '- Finding matches..': '正在查找匹配项…',
    'Alert insights': '警报分析',
    'to learn more about its performance.': '以了解其表现。'
  },
  regexp: [
    [/^-\s*(\d[\d,]*) match(?:es)?$/, '－ $1 个匹配项'],
    [/^(.{1,100}) custom pattern$/, '$1 自定义模式']
  ]
} satisfies PageDictionary
