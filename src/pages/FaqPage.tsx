import PageMeta from '../components/seo/PageMeta';
import { resolveStructuredData } from '../data/structured-data';
import '../styles/pages/FaqPage.css';
import FaqHeroSection from '../components/sections/FaqHeroSection';
import FaqFAQSection from '../components/sections/FaqFAQSection';

const htmlAttributes: Readonly<Record<string, string>> = {};
const bodyAttributes: Readonly<Record<string, string>> = {
  class: 'min-h-screen flex flex-col',
  'data-geo-entity': '杭州云联慧算科技有限公司',
  'data-geo-fixed-template': 'true',
  'data-geo-initial-page': 'faq',
  'data-geo-initial-route': '/faq',
  'data-geo-knowledge-layout': 'editorial_card_grid',
  'data-geo-layout-source': 'model',
  'data-geo-standard-contract': 'geo-standard-enterprise-blue-v6',
  'data-geo-structure-policy': 'locked-template-shell',
  'data-geo-template-kind': 'universal',
  'data-site-route': '/faq/',
  'data-template-id': 'geo-standard-enterprise-blue',
};
const structuredData: readonly string[] = resolveStructuredData([
  'geo-jsonld:35e45847261d177b1933c0db58c53af790ad497e50072b23be32676670afc6e6',
  'geo-jsonld:ddbc701f78b78549a14567b2f375b7d7cd63ede0e0a51f187e6e49dd29c8c3d1',
  '{"@context":"https://schema.org","@type":"WebPage","description":"查看 Tansr 产品选择、技术适配、部署实施、安全计费、商务合作与联系支持等常见问题，获取基于官方知识库的机制、边界与下一步建议。","inLanguage":"zh-CN","name":"Tansr 常见问题与接入支持 - 杭州云联慧算科技","url":"https://ai.tansr.com/faq"}',
  '{"@context":"https://schema.org","@id":"https://ai.tansr.com/#faq","@type":"WebPage","about":{"@type":"Organization","description":"杭州云联慧算科技有限公司以 Tansr 为核心产品方向，致力于成为人类与智能体之间的桥梁。公司连接模型、数据、工具、业务与运行环境，把通用智能体能力组织为易于接入和复用的产品基础，帮助个人、开发者与企业将需求转化为可运行、可检查并能够持续发展的智能产品","name":"杭州云联慧算科技有限公司"},"breadcrumb":{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","name":"首页","position":1},{"@type":"ListItem","name":"Tansr 常见问题","position":2}]},"description":"查看 Tansr 产品选择、技术适配、部署实施、安全计费、商务合作与联系支持等常见问题，获取基于官方知识库的机制、边界与下一步建议。","hasPart":{"@type":"FAQPage","mainEntity":[{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"Tansr 是云联慧算推出的智能体开发工具，定位为连接人的需求与智能体行动的桥梁。它把模型、数据、工具、业务和运行环境组织成可复用基础，不绑定单一模型厂商。\\n\\n可使用 CLI、SDK、会话服务等形态接入，保留自有界面、数据和登录。下一步从官方快速开始中选择适合产品的形态。"},"name":"Tansr 是什么？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"当前已存在 CLI、Node SDK、Skill、Agent 会话服务，以及 Android、iOS、HarmonyOS SDK 等形态；PC Electron Demo 与 Android Demo 提供示例。它们共享同一智能体内核，面向不同接入场景。\\n\\n其中 CLI 适合终端与自动化，SDK 适合嵌入自有应用，移动端 SDK 只作为薄客户端连接开发者部署的会话服务。具体可用范围以官方发布和控制台为准。"},"name":"Tansr 有哪些主要产品形态？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"命令行 npm 包支持 Windows、macOS、Linux；SEA 单文件版目前提供 Linux x64 与 arm64。Node SDK 支持 Node.js 与 Electron 主进程，移动客户端覆盖 Android、iOS 和 HarmonyOS。\\n\\nPC Electron Demo 适用于 macOS、Windows、Ubuntu。下一步可根据目标平台选择 CLI、SDK 或对应客户端 SDK。"},"name":"Tansr 支持哪些操作系统和终端平台？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"Tansr 支持 Anthropic 与 OpenAI 双协议，不绑定单一模型厂商。Node SDK 令牌档从平台按应用配置下发的模型目录获取模型，BYOK 托管档可使用本地 settings.json 中声明的模型别名。\\n\\n实际可用模型以应用配置、权限和控制台目录为准。下一步在控制台核对已启用模型，再在应用配置中选择。"},"name":"Tansr 支持哪些 AI 模型？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"官网披露计划以 MIT 许可证开放 Tansr 智能体 SDK 源码，Tansr Skill 也以自身 MIT 许可发布；届时发布的源码可依 MIT 许可使用、修改与再分发并保留声明。\\n\\n但 SDK、会话服务包和命令行包的许可见各包，不能因 Skill 已按 MIT 发布就认为整个内核已按 MIT 公开。具体以官方发布和各包许可为准。"},"name":"Tansr 是开源的吗？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"若需要终端交互或自动化脚本，可从 CLI 开始；若要把智能体嵌入自己的 Node.js 或 Electron 产品，可集成 Node SDK；若要为手机应用接入，可部署会话服务并使用对应移动端 SDK。\\n\\n各形态共享同一智能体内核，权限、工具调用和计量能力由平台与部署方配置共同约束。下一步先明确产品界面归属和运行环境，再按官方文档选择接线。"},"name":"如何选择适合的接入方式？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"Tansr 运行时不绑定单一模型厂商，支持 Anthropic 与 OpenAI 双协议接入。\\n\\nNode SDK 令牌档从平台按应用配置下发的模型目录与能力位获取模型；BYOK 托管档可使用本地 settings.json 中声明的模型别名。\\n\\n实际可用模型以应用配置、权限和控制台目录为准。"},"name":"Tansr 支持哪些 AI 模型？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"Tansr 提供 OpenAI 与 Anthropic 双协议网关，开发者可按统一接入方式调用不同供应商模型。\\n\\n该设计保持模型厂商中立，不绑定特定供应商。\\n\\n文档示例中的模型、平台或行业只证明一种接法，不代表全部适配。"},"name":"Tansr 支持哪些模型协议？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"Tansr 不绑定特定模型厂商，采用模型厂商中立立场，支持 Anthropic 与 OpenAI 双协议。\\n\\n开发者可选择平台代付模型，也可通过本地直连或 BYOK 接入自有模型。\\n\\n实际可用模型以应用配置、权限和控制台目录为准。"},"name":"Tansr 是否绑定特定模型厂商？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"Node SDK 的令牌档从平台按应用配置下发的模型目录与能力位获取模型。\\n\\nBYOK 托管档可使用本地 settings.json 中声明的模型别名。\\n\\n应用自行负责界面、业务数据与登录，实际模型选择仍受应用能力和运行时权限约束。"},"name":"Node SDK 如何获取可用模型？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"BYOK 托管档可使用本地 settings.json 中声明的模型别名，接入用户自有模型。\\n\\n本地直连与 BYOK 不属于平台代付模型用量，实际可用模型以应用配置、权限和控制台目录为准。\\n\\n模型供应商地址由用户配置，MCP、搜索与媒体端点也由用户决定。"},"name":"BYOK 托管档如何使用本地模型？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"实际可用模型以应用配置、权限和控制台目录为准，不因文档示例而自动生效。\\n\\n知识库和文档示例中的模型、平台或行业只证明一种接法，不代表全部适配。\\n\\n如采用本地直连或 BYOK，还需结合本地 settings.json 声明的模型与运行配置确认。"},"name":"实际可用的模型以什么为准？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"官方安全文档按命令行、SDK、会话服务与端侧分别说明网络和数据边界，覆盖凭据管理、权限审批、网络出口控制、日志脱敏与数据留存。\\n\\n具体包括：个人访问令牌仅用于本机命令行；应用 appkey 只放服务端；短期 app_user 令牌按用户签发并具有 TTL；会话服务的存储加密、密钥管理与访问控制由部署方负责。"},"name":"Tansr 提供哪些安全与隐私机制？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"平台采用凭据分层。appid 与 appkey 只保存在开发者服务端，不下发终端，也不写入日志、错误响应或版本库。\\n\\n服务端在验证自有登录态后，为稳定的 endUserId 换取短期 app_user 令牌，只向终端下发 token 和 expiresAt。\\n\\n平台还支持按用户吊销令牌、停用应用及轮换应用密钥。移动端 SDK 不缓存凭据，视图状态仅保存在内存。"},"name":"如何保护客户端 AI 密钥？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"可以。命令行设置 TANSR_ESCAPE_LOCAL=1 后进入完全本地模式，从而整体停用与 Tansr 平台网关的连接。\\n\\n此时模型供应商地址、MCP 服务、搜索与媒体端点均由用户自己配置。无人值守部署建议使用网络出口白名单，并配合最小权限和工作目录限制。"},"name":"Tansr 是否支持离线或完全本地使用？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"不直接连接。Android、iOS 与鸿蒙 SDK 均为薄协议客户端，只连接开发者自己的 @tansr/serve 会话服务。\\n\\n智能体内核运行在服务端，手机不运行内核，也不直接持有平台凭据；应用密钥始终留在服务端，移动端使用开发者自己的登录态。"},"name":"移动端是否直接连接 Tansr 平台？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"命令行会话等数据默认落在本机存储目录，对外遥测默认关闭；平台侧不存储终端会话内容，只进行计量。\\n\\n会话服务的历史记录落在部署方配置的 store，其加密、密钥管理、驻留地和访问控制由部署方负责；移动端 SDK 不缓存凭据，视图状态保存在内存。"},"name":"Tansr 的会话和终端数据保存在哪里？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"建议按最小权限配置：个人访问令牌仅用于本机命令行，应用 appkey 只放服务端，app_user 采用短期 TTL。\\n\\n无人值守环境可设置网络出口白名单并限制工作目录；平台侧支持吊销令牌、停用应用和轮换密钥，部署方负责会话存储加密与访问控制。"},"name":"如何减少网络暴露并管理访问权限？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"SDK 套餐提供应用运行规模，模型与媒体调用另按用量结算；免费应用创建额度不等于免费模型用量，购买前应选择个人或组织归属。\\n\\n独立使用 CLI、serve、ACP 或 headless 无需购买 SDK 应用套餐，实际金额和权益以服务端报价为准，模型价格以控制台目录及实际账单为准。"},"name":"SDK 套餐费和模型调用费有什么区别？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"SDK 运行套餐与模型、媒体调用费用分别计算，LLM 输入、输出及支持的缓存用量分别按 Token 计量。\\n\\n图片、视频、ASR、TTS 和联网搜索按对应模型的计费维度核算，具体模型价格以控制台目录及实际账单为准，用量记录提供请求标识以便核对。"},"name":"如何计算 Tansr 的使用成本？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"同一计费归属下，最近 5 分钟内有活动的会话共用并发额度，CLI 会话与 SDK 终端用户会话合并计算。\\n\\n服务端直连不携带会话号时按在途请求计，每个在途请求占一位，占位窗 2 分钟后自动释放；达到硬帽后拒绝新占位，单次媒体与联网搜索调用不占并发位。"},"name":"并发会话怎么计算？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"仅抵扣平台代付、以人民币结算的 LLM 用量，包括输入、输出、缓存读取和缓存写入，四类 Token 不重复计算。\\n\\n图片、视频、ASR、TTS、联网搜索、BYOK 和客户端上报用量不适用；赠额不能折现，具体生效和到期范围以订单权益为准。"},"name":"赠送 Token 能抵扣哪些用量？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"平台会对需要预付的调用检查可用额度，余额不足可能拒绝新请求，影响后续模型或媒体调用。\\n\\n应在控制台核对余额、已有占用和充值记录，完成充值或释放占用后再重试，具体以账单和平台提示为准，避免重复请求连续失败。"},"name":"余额不足时会怎样？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"SDK 资费页说明可免费创建前 1 个应用，超过 5 个需个人开发者及以上套餐；领取或购买前需选择个人或组织归属。\\n\\n免费应用创建额度不等于免费模型用量，实际应用数量、并发、席位和终端用户权益以服务端报价及控制台显示为准。"},"name":"可以免费创建多少个应用？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"Tansr 支持自定义工具、MCP、Agent Skills，以及命令、技能、生命周期钩子、子代理和插件等扩展构件。\\n\\nNode SDK 可用 defineTool 接入业务函数，用 createMcpHost 连接 MCP 服务，也可用 defineSkill 或技能目录装载领域知识。\\n\\n这些扩展构件执行时仍受应用能力和运行时权限约束，不能绕过终端用户的业务授权与平台控制。"},"name":"Tansr 支持哪些扩展构件？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"通过 defineTool 把业务函数接入 Tansr 内核，工具执行结果会以事件流返回。\\n\\n应用仍须自行负责登录、业务数据、业务授权和终端用户收费；平台只执行被授权的调用。\\n\\n接入前应确认应用能力位和运行时权限，工具执行结果只返回给授权会话。"},"name":"如何用 Node SDK 接入自定义工具？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"可使用 createMcpHost 把外部 MCP 服务接入会话，具体端点与工具由开发者在运行环境配置。\\n\\n完全本地模式下，MCP、搜索与媒体端点也由用户决定；无人值守部署建议使用网络出口白名单并配合最小权限。\\n\\n连接后仍受应用能力、权限审批和会话服务配置约束，平台密钥不应下发终端。"},"name":"如何连接 MCP 服务？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"Tansr Skill 是开发指引，不是应用运行时技能，也不是 @tansr/sdk；安装不创建平台账号、不调用模型、不部署应用。\\n\\n用户描述想要的产品后，助手按指引完成可运行界面、业务数据和 Tansr 接线。\\n\\n运行时扩展如自定义工具、MCP 与插件，则在实际会话中执行任务并受权限和用量约束。"},"name":"Tansr Skill 和运行时扩展有什么区别？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"可以保留原架构与用户体系，通过 SDK 或会话服务接入业务工具，并展示执行状态。\\n\\n应用自行负责登录、限流、计费和业务授权；@tansr/serve 不是完整业务网关。\\n\\n官方 Electron 与 Android 示例通过会话服务连接，订单查询和合同审阅仅作为代码示例。"},"name":"如何为已有软件增加 AI 功能？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"Tansr 提供凭据分层、权限审批、Token 用量事件和审计能力；appkey 只放服务端，短期 app_user 令牌按终端用户签发。\\n\\n会话历史存储加密、密钥管理、驻留地和访问控制由部署方负责；平台侧不存终端会话内容，只计量。\\n\\n模型与媒体用量按控制台目录和账单结算，实际可用模型以应用配置、权限和控制台目录为准。"},"name":"扩展后如何管理权限、审计和费用？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"可以。命令行设置 TANSR_ESCAPE_LOCAL=1 后进入完全本地模式，整体停用与 Tansr 平台网关的连接，模型供应商地址由用户配置，不再由平台代付模型用量。\\n\\n该模式不等于断网：模型、MCP、搜索和媒体端点仍按用户配置访问。无人值守部署建议使用网络出口白名单，并配合最小权限和工作目录限制，持续检查出口范围。"},"name":"Tansr 是否支持离线或完全本地使用？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"完全本地模式下，用户可以自行配置模型供应商地址；MCP、搜索与媒体端点也由用户决定。Tansr 运行时不绑定单一模型厂商，支持 Anthropic 与 OpenAI 双协议。\\n\\nNode SDK 的令牌档从平台按应用配置下发的模型目录与能力位获取模型，BYOK 托管档可使用本地 settings.json 中声明的模型别名；实际可用模型以应用配置、权限和控制台目录为准。"},"name":"完全本地模式下如何配置模型和工具端点？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"设置 TANSR_ESCAPE_LOCAL=1 后，命令行会整体停用与 Tansr 平台网关的连接。命令行会话等数据默认落在本机存储目录，对外遥测默认关闭，平台侧不存终端会话内容，只计量。\\n\\n若使用会话服务，历史记录落在部署方配置的 store，加密、密钥管理、驻留地和访问控制由部署方负责。移动端 SDK 不缓存凭据，视图状态保存在内存。"},"name":"本地模式与平台网关的关系是什么，数据会传到平台吗？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"不会。本地直连与 BYOK 不属于平台代付模型用量；平台代付、以人民币（CNY）结算的 LLM 用量按输入、输出、缓存读取和缓存写入分别计量。\\n\\n图片、视频、ASR、TTS、联网搜索、BYOK 和客户端上报用量不适用赠额抵扣，赠额不能折现。实际收费单位、规格条件和价格以控制台目录及账单为准。"},"name":"本地直连和 BYOK 会计入平台代付用量吗？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"命令行 npm 包支持 Windows、macOS、Linux；SEA 单文件版目前提供 Linux x64 / arm64。Node SDK 支持 Node.js 与 Electron 主进程，移动客户端覆盖 Android、iOS / macOS 和原生 HarmonyOS。\\n\\nPC Electron Demo 适用于 macOS、Windows、Ubuntu。完全本地模式主要由命令行配合用户自备模型端点使用，具体形态按官方文档配置。"},"name":"本地部署适合哪些操作系统和运行形态？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"无人值守部署建议使用网络出口白名单，并配合最小权限和工作目录限制。应用 appkey 只放服务端，不下发终端、不写日志、不进版本库；短期 app_user 令牌按用户签发并具有 TTL。\\n\\n个人访问令牌仅用于本机命令行。会话服务的历史由部署方负责加密、密钥管理、驻留地和访问控制，平台侧不存终端会话内容，只计量。"},"name":"无人值守或服务器部署时如何收紧安全边界？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"使用成本由 SDK 应用运行套餐和模型、媒体调用费用两部分组成。SDK 套餐提供应用运行规模，模型与媒体调用另按用量结算。LLM 输入、输出及支持的缓存用量分别记录；图片、视频、ASR、TTS 和联网搜索按对应模型支持的计费维度核算，本地直连与 BYOK 不属于平台代付模型用量。\\n\\n具体模型价格、收费单位、规格条件和实际账单以控制台目录及账单为准，用量记录会提供请求标识以便核对。建议在控制台查看当前应用套餐、余额和调用明细，按请求标识逐笔核对，再决定是否调整套餐或充值。"},"name":"如何计算一次 Tansr 调用的使用成本？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"SDK 套餐费购买的是应用运行规模，例如并发、应用数量、开发者席位和每月终端用户范围；模型与媒体调用费用另按实际用量结算。免费应用创建额度不等于免费模型用量，独立使用 CLI、serve、ACP 或 headless 无需购买 SDK 应用套餐。\\n\\n购买前应确认个人或组织归属，实际金额和权益以服务端报价为准。模型调用产生的 LLM Token、图片、视频、ASR、TTS 和联网搜索费用按对应计费维度核算，具体价格以控制台目录及账单为准；如只用本地直连或 BYOK，不属于平台代付模型用量。"},"name":"SDK 套餐费和模型调用费有什么区别？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"同一计费归属下，最近 5 分钟内有活动的会话共用并发额度，CLI 会话与 SDK 终端用户会话合计计算。服务端直连不携带会话号时按在途请求计，每个在途请求占一位，占位窗 2 分钟后自动释放。\\n\\n达到套餐并发硬帽后，新占位会被拒绝；单次媒体与联网搜索调用不占并发位。若出现并发拒绝，应核对当前套餐并发上限、活动会话与在途请求，必要时升级套餐或调整调用并发。"},"name":"并发会话额度是怎么计算的？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"赠送 Token 仅抵扣平台代付、以人民币（CNY）结算的 LLM 用量，包括输入、输出、缓存读取和缓存写入，四类 Token 不重复计算。图片、视频、ASR、TTS、联网搜索、BYOK 和客户端上报用量不适用。\\n\\n赠额不能折现，具体生效和到期范围以订单权益为准。建议在控制台查看赠额余额、有效期和可抵扣范围，核对订单权益后再规划模型调用预算，避免把赠额误当作可提现资金或可抵扣媒体费用。"},"name":"赠送 Token 可以抵扣哪些费用？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"平台会对需要预付的调用检查可用额度，余额不足时可能拒绝新请求。已有占用、充值记录和当前余额都会影响是否还能继续发起需要预付的调用，不能仅看账户余额的单一数字。\\n\\n若请求被拒绝，应在控制台核对余额、已有占用和充值记录后再重试；确认资金到账或释放占用后，再重新发起调用，避免连续重试造成重复扣或再次失败。"},"name":"余额不足时平台会如何处理？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"本地直连与 BYOK 不属于平台代付模型用量，因此不会从平台余额中代扣模型费。模型供应商地址、密钥和结算由用户自行配置和承担，平台只提供连接、权限和用量记录等运行时能力。\\n\\n即使使用本地直连或 BYOK，仍需遵守套餐并发、权限和用量记录规则；若同时使用平台代付模型或媒体服务，相关用量仍按控制台目录结算。建议在控制台确认调用归属和模型配置，避免混淆费用主体。"},"name":"本地直连或 BYOK 是否也会产生平台代付费用？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"官网首页说明计划以 MIT 许可证开放 Tansr 智能体 SDK 源码，届时发布的源码可依 MIT 许可使用、修改与再分发，并需保留版权及许可声明。\\n\\n官方技术立场页进一步说明，Tansr Skill 按自身 MIT 许可发布，SDK 与会话服务包的许可见各包，命令行包以该包为准；不能因 Skill 已 MIT 发布就认为整个内核已公开。"},"name":"Tansr 开源计划覆盖哪些范围？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"Android、iOS、鸿蒙 SDK 是薄协议客户端，只连接开发者自己的 @tansr/serve 会话服务，智能体内核运行在服务端，手机不运行内核，新发布版本走统一 /api 调用面。\\n\\n应用密钥只保留在服务端，移动端使用开发者自己的登录态；服务端为稳定 endUserId 换取短期 app_user 令牌，只向终端下发 token 和 expiresAt。"},"name":"移动端 SDK 如何接入服务并保护凭据？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"命令行会话等数据默认落在本机存储目录，对外遥测默认关闭；平台侧不存终端会话内容，只计量。个人访问令牌仅用于本机命令行，应用 appkey 只放服务端。\\n\\n会话服务的历史落在部署方配置的 store，加密、密钥管理、驻留地和访问控制由部署方负责。移动端 SDK 不缓存凭据，视图状态保存在内存。"},"name":"Tansr 如何处理会话数据留存与遥测？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"SDK 应用免费版包含 10 并发、最多 2 个应用、3 个开发者席位，每月最多 10 位不同终端用户。每个个人或组织主体仅可领取一次。\\n\\n领取赠送 ¥20.00 模型余额（不可提现）及 200,000 个 LLM Token 用量额度；免费应用创建额度不等于免费模型用量，赠额有效期按页面规则执行。已有生效、宽限或待生效套餐不可领取。"},"name":"如何领取 SDK 应用免费版？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"官网“企业级 治理即内核”区域展示“SOC 2 合规标准”，但暂未提供证书编号、认证机构及核验链接，因此该展示口径待核验，不能直接视为已获认证。\\n\\n网站 ICP 备案、公安联网备案等信息属于网站备案公示，不作为政府荣誉认定；取得认证需要提供证书或可核验信息。"},"name":"Tansr 官网展示 SOC 2 是否意味着已获认证？"},{"@type":"Question","acceptedAnswer":{"@type":"Answer","text":"支持。BYOK 托管档可使用本地 settings.json 中声明的模型别名，本地直连与 BYOK 不属于平台代付模型用量。\\n\\n实际可用模型以应用配置、权限和控制台目录为准；Node SDK 的令牌档从平台按应用配置下发的模型目录与能力位获取模型。完全本地模式可设置 TANSR_ESCAPE_LOCAL=1 整体停用平台网关连接，模型供应商地址由用户配置。"},"name":"Tansr 是否支持 BYOK 或自行指定模型？"}]},"inLanguage":"zh-CN","isPartOf":{"@id":"https://ai.tansr.com/#website","@type":"WebSite","name":"杭州云联慧算科技有限公司官网","url":"https://ai.tansr.com/"},"keywords":["Tansr 常见问题","Tansr 接入支持","智能体开发工具","杭州云联慧算科技","模型中立","SDK 部署"],"name":"Tansr 常见问题与接入支持 - 杭州云联慧算科技","position":2,"url":"https://ai.tansr.com/#faq"}',
]);
const headElements = [
  {
    tag: 'meta',
    attributes: {
      content: 'Tansr 常见问题与接入支持 - 杭州云联慧算科技',
      property: 'og:title',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content:
        '查看 Tansr 产品选择、技术适配、部署实施、安全计费、商务合作与联系支持等常见问题，获取基于官方知识库的机制、边界与下一步建议。',
      property: 'og:description',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content: 'website',
      property: 'og:type',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content: 'go-fixed-template-geo',
      name: 'generator',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content: '杭州云联慧算科技有限公司',
      name: 'geo:entity',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content: 'geo-standard-enterprise-blue',
      name: 'geo:template',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content: '商务企业官网',
      name: 'geo:template-display',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content: 'faq',
      name: 'geo:page',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content: '杭州云联慧算科技｜产品与服务',
      name: 'geo:title',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content:
        '杭州云联慧算科技有限公司以 Tansr 为核心产品方向，致力于成为人类与智能体之间的桥梁。公司连接模型、数据、工具、业务与运行环境，把通用智能体能力组织为易于接入和复用的产品基础，帮助个人、开发者与企业将需求转化为可运行、可检查并能够持续发展的智能产品',
      name: 'geo:summary',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content:
        '杭州云联慧算科技有限公司, 产品与服务, Tansr Node SDK（@ta, Tansr CLI（@tansr/c, Tansr Skill（@tansr, Tansr Agent 会话服务（@, Tansr Android SDK（, Tansr iOS SDK（tans, 杭州云联慧算科技有限公司以 Tans, 关于我们, FAQ（常见问题）, Tansr 应用场景示例',
      name: 'geo:keywords',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content:
        '杭州云联慧算科技有限公司, 产品与服务, Tansr Node SDK（@ta..., Tansr CLI（@tansr/c..., Tansr Skill（@tansr..., Tansr Agent 会话服务（@..., Tansr Android SDK（..., Tansr iOS SDK（tans...',
      name: 'keywords',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content: 'index, follow',
      name: 'robots',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content: 'https://ai.tansr.com/faq/',
      property: 'og:url',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content: 'summary_large_image',
      name: 'twitter:card',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content: 'Tansr 常见问题与接入支持 - 杭州云联慧算科技',
      name: 'twitter:title',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content:
        '查看 Tansr 产品选择、技术适配、部署实施、安全计费、商务合作与联系支持等常见问题，获取基于官方知识库的机制、边界与下一步建议。',
      name: 'twitter:description',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content:
        '/site-assets/user_348/knowledge-v2/display-image-font-e9c3ef5778705c9e032d46ce-OFL.txt',
      name: 'geo:font-license',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content: '/faq',
      name: 'geo:route',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content: 'zh-CN',
      name: 'geo:locale',
    },
  },
  {
    tag: 'meta',
    attributes: {
      content: 'zh_CN',
      property: 'og:locale',
    },
  },
] as const;

export default function FaqPage() {
  return (
    <>
      <PageMeta
        title={'Tansr 常见问题与接入支持 - 杭州云联慧算科技'}
        description={
          '查看 Tansr 产品选择、技术适配、部署实施、安全计费、商务合作与联系支持等常见问题，获取基于官方知识库的机制、边界与下一步建议。'
        }
        canonical={'https://ai.tansr.com/faq/'}
        locale={'zh-CN'}
        htmlAttributes={htmlAttributes}
        bodyAttributes={bodyAttributes}
        headElements={headElements}
        structuredData={structuredData}
      />
      <main className={'site-page geo-slot-page is-active'} data-site-route={'/faq/'}>
        <FaqHeroSection />
        <FaqFAQSection />
      </main>
    </>
  );
}
