import type { PageDictionary } from '../../../core/types'
import { DATE_SOURCE, translateDate, formatDate } from '../helpers'

/** 组织入门、邀请和成员状态；显示名称可以包含空格，用户名和自定义名称保持原样。 */
export default {
  scoped: {
    'You can invite an existing member of your enterprise without using a seat .': '你可以邀请企业的现有成员，无需占用席位。',
    'You can invite an existing member of your enterprise without using a seat.': '你可以邀请企业的现有成员，无需占用席位。',
    'The demo repository for your task could not be created. Please try again later.': '无法创建任务的演示存储库。请稍后重试。',
    'Members can see all other members, and can be granted access to repositories.': '成员可以查看其他所有成员，并可被授予存储库访问权限。',
    'Sending invitation...': '正在发送邀请...',
    'Updating invitation...': '正在更新邀请...',
    'No verified domain email': '没有已验证域的电子邮件地址',
    'Two-factor security required': '需要双因素安全验证',
    'enterprise team.': '企业团队。',
    'is required to enable two-factor authentication for their account by': '必须为其帐户启用双因素身份验证 截止时间为',
    'their access will be restricted': '其访问权限将受限',
    'their access will be restricted.': '其访问权限将受限。',
    '2FA requirements for GitHub contributors.': 'GitHub 贡献者的双因素身份验证要求。'
  },
  regexp: [
    [
      new RegExp('^Posted to ([\\w.-]+) on (' + DATE_SOURCE + ')$'),
      (_, org: string, date: string) => translateDate(date) + '发布到 ' + org
    ],
    [
      /^There (?:are|is) (\d[\d,]*) licenses? remaining\.( You can invite an existing member of your enterprise without using a seat ?\.)?$/,
      (_, count: string, explanation?: string) =>
        '还剩 ' + count + ' 个许可证。' + (explanation ? '你可以邀请企业的现有成员，无需占用席位。' : '')
    ],
    [/^Invite ((?!(?:a|an|the|members?|people|someone|users?|collaborators?)(?: | to))[^\n]{1,100}) to ([\w.-]+)$/, '邀请 $1 加入 $2'],
    [
      /^\. As an owner, you can give ([^\n]{1,100}) a different role and pick different teams for them\.$/,
      '。作为所有者，你可以为 $1 更改角色并选择其他团队。'
    ],
    [
      /^You['’]ve invited ([^\n]{1,100}) to ([\w.-]+)! They['’]ll be receiving an email shortly\. They can also visit (https:\/\/github\.com\/[\w.-]+) to accept the invitation\.$/,
      '已邀请 $1 加入 $2！对方很快会收到电子邮件。也可以访问 $3 接受邀请。'
    ],
    [/^You['’]ve successfully updated ([^\n]{1,100})['’]s invitation\.$/, '已更新 $1 的邀请。'],
    [/^You['’]ve canceled ([^\n]{1,100})['’]s invitation to ([\w.-]+)\.$/, '已取消邀请 $1 加入 $2。'],
    [/^Membership via (\d[\d,]*) sources:$/, '成员身份来自 $1 个来源：'],
    [
      /^Once active after (\d{4}-\d{2}-\d{2}), they will have (\d+) days to enable two-factor authentication before$/,
      (_, date: string, days: string) =>
        formatDate(...(date.split('-').map(Number) as [number, number, number])) +
        '之后开始活跃时，须在 ' +
        days +
        ' 天内启用双因素身份验证，否则'
    ]
  ],
  contextual: [['.member-list-item, .table-list-item', { by: '邀请人' }]]
} satisfies PageDictionary
