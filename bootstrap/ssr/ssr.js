import { createSSRApp, h as h$1 } from "vue";
import { renderToString } from "@vue/server-renderer";
import { createInertiaApp } from "@inertiajs/vue3";
import createServer from "@inertiajs/vue3/server";
import { i18nVue } from "laravel-vue-i18n";
const Logout$c = "প্রস্থান";
const Logo$c = "লোগো";
const Users$c = "ব্যবহারকারীদের";
const Settings$c = "সেটিংস";
const Global$c = "গ্লোবাল";
const Types$c = "প্রকারভেদ";
const Filter$c = "ছাঁকনি";
const Search$c = "অনুসন্ধান করুন";
const Reset$c = "রিসেট";
const Name$c = "নাম";
const Email$c = "ইমেইল";
const ID$c = "আইডি";
const Phone$c = "ফোন";
const Address$c = "ঠিকানা";
const Password$c = "পাসওয়ার্ড";
const Role$c = "ভূমিকা";
const Photo$c = "ছবি";
const Admin$c = "অ্যাডমিন";
const Days$c = "দিন";
const Hours$c = "ঘন্টার";
const Hour$c = "ঘন্টা";
const Minutes$c = "মিনিট";
const Minute$c = "মিনিট";
const Priority$c = "অগ্রাধিকার";
const Updated$c = "আপডেট করা হয়েছে";
const Created$c = "তৈরি হয়েছে";
const Save$c = "সংরক্ষণ";
const Title$c = "শিরোনাম";
const Details$c = "বিস্তারিত";
const Submit$c = "জমা দিন";
const Cancel$c = "বাতিল করুন";
const Delete$c = "মুছে ফেলা";
const Update$c = "হালনাগাদ";
const Create$c = "সৃষ্টি";
const Languages$c = "ভাষা";
const Favicon$c = "ফেভিকন";
const Account$c = "হিসাব";
const Next$c = "পরবর্তী";
const Previous$c = "আগে";
const Slug$c = "স্লাগ";
const Location$c = "অবস্থান";
const Workspaces$c = "কর্মক্ষেত্র";
const Recent$c = "সাম্প্রতিক";
const Starred$c = "তারকাচিহ্নিত";
const Members$c = "সদস্যরা";
const Labels$c = "লেবেল";
const Menu$c = "তালিকা";
const Background$c = "পটভূমি";
const Board$c = "বোর্ড";
const Table$c = "টেবিল";
const Dashboard$c = "ড্যাশবোর্ড";
const Projects$c = "প্রকল্প";
const List$c = "তালিকা";
const Move$c = "সরান";
const Project$c = "প্রকল্প";
const Description$c = "বর্ণনা";
const Checklist$c = "চেকলিস্ট";
const Attachments$c = "সংযুক্তি";
const Comments$c = "মন্তব্য";
const Open$c = "খোলা";
const Assignees$c = "বরাদ্দকৃতরা";
const Assignee$c = "অ্যাসাইনি";
const STOP$c = "স্টপ";
const START$c = "শুরু";
const Attachment$c = "সংযুক্তি";
const Archive$c = "সংরক্ষণাগার";
const Favorites$c = "প্রিয়";
const Report$c = "রিপোর্ট";
const Calendar$c = "ক্যালেন্ডার";
const Workspace$c = "কর্মক্ষেত্র";
const optional$c = "ঐচ্ছিক";
const Website$c = "ওয়েবসাইট";
const Member$c = "সদস্য";
const Action$c = "কর্ম";
const light$c = "আলো";
const dark$c = "অন্ধকার";
const Login$c = "প্রবেশ করুন";
const bd = {
  "Edit Profile": "জীবন বৃত্তান্ত সম্পাদনা",
  Logout: Logout$c,
  Logo: Logo$c,
  "Logo White": "লোগো সাদা",
  Users: Users$c,
  Settings: Settings$c,
  Global: Global$c,
  "Global Settings": "গ্লোবাল সেটিংস",
  Types: Types$c,
  "Email Templates": "ইমেল টেমপ্লেট",
  "SMTP Mail": "SMTP মেল",
  Filter: Filter$c,
  "Filter by role": "ভূমিকা দ্বারা ফিল্টার",
  "Search...": "অনুসন্ধান করুন...",
  Search: Search$c,
  Reset: Reset$c,
  Name: Name$c,
  Email: Email$c,
  ID: ID$c,
  Phone: Phone$c,
  "Create User": "ব্যবহারকারী তৈরি করুন",
  "First Name": "নামের প্রথম অংশ",
  "First name": "নামের প্রথম অংশ",
  "Last Name": "নামের শেষাংশ",
  "Last name": "নামের শেষাংশ",
  Address: Address$c,
  Password: Password$c,
  Role: Role$c,
  Photo: Photo$c,
  Admin: Admin$c,
  Days: Days$c,
  Hours: Hours$c,
  Hour: Hour$c,
  Minutes: Minutes$c,
  Minute: Minute$c,
  Priority: Priority$c,
  "Date": "তারিখ",
  Updated: Updated$c,
  "Assigned to": "নির্ধারিত",
  Created: Created$c,
  Save: Save$c,
  Title: Title$c,
  "Select a color": "একটি রং নির্বাচন করুন",
  Details: Details$c,
  Submit: Submit$c,
  Cancel: Cancel$c,
  Delete: Delete$c,
  Update: Update$c,
  Create: Create$c,
  "Manage Users": "ব্যবহারকারীদের ম্যানেজ করুন",
  "User Roles": "ব্যবহারকারীর ভূমিকা",
  "Delete User": "ব্যবহারকারী মুছুন",
  "Update User": "ব্যবহারকারী আপডেট করুন",
  "Are you sure you want to delete this user?": "আপনি কি এই ব্যবহারকারীকে মুছতে চান?",
  "App Name": "অ্যাপ্লিকেশন নাম",
  Languages: Languages$c,
  Favicon: Favicon$c,
  Account: Account$c,
  "Default Language": "নির্ধারিত ভাষা",
  "Email Notifications": "ইমেল বিজ্ঞপ্তি",
  "Adding user to Workspace": "ওয়ার্কস্পেসে ব্যবহারকারী যোগ করা হচ্ছে",
  "Assign to a task": "একটি কাজের জন্য বরাদ্দ করুন",
  "Task update": "টাস্ক আপডেট",
  Next: Next$c,
  Previous: Previous$c,
  "Project update": "প্রকল্প আপডেট",
  "New comment": "নতুন মন্তব্য",
  "Create a new user": "একটি নতুন ব্যবহারকারী তৈরি করুন",
  "Create a New Role": "একটি নতুন ভূমিকা তৈরি করুন",
  "Cron Job Instruction": "ক্রন কাজের নির্দেশনা",
  Slug: Slug$c,
  "Create Project": "প্রকল্প তৈরি করুন",
  "Create Workspace": "কর্মক্ষেত্র তৈরি করুন",
  "Create New": "নতুন তৈরী করা",
  "Custom CSS": "কাস্টম সিএসএস",
  "Email Template": "ইমেইল টেমপ্লেট",
  "Email Html": "এইচটিএমএল ইমেল করুন",
  "Update Template": "টেমপ্লেট আপডেট করুন",
  "SMTP Host": "SMTP হোস্ট",
  "SMTP Port": "SMTP পোর্ট",
  "SMTP Username": "SMTP ব্যবহারকারীর নাম",
  "SMTP Password": "SMTP পাসওয়ার্ড",
  "Mail Encryption": "মেল এনক্রিপশন",
  "From Address": "ঠিকানা থেকে",
  "From Name": "নাম থেকে",
  Location: Location$c,
  "Phone number": "ফোন নম্বর",
  "Email address": "ইমেইল ঠিকানা",
  "Location address": "অবস্থান ঠিকানা",
  "Email details": "ইমেল বিবরণ",
  "Add New": "নতুন যোগ করুন",
  Workspaces: Workspaces$c,
  Recent: Recent$c,
  Starred: Starred$c,
  Members: Members$c,
  "Due Date": "নির্দিষ্ট তারিখ",
  "Edit Labels": "লেবেল সম্পাদনা করুন",
  Labels: Labels$c,
  "Create a new label": "একটি নতুন লেবেল তৈরি করুন",
  Menu: Menu$c,
  "Archived Tasks": "আর্কাইভ করা টাস্ক",
  "Archived Board Items": "আর্কাইভ করা বোর্ড আইটেম",
  "Change Background": "পটভূমি পরিবর্তন",
  "Change Workspace": "কর্মক্ষেত্র পরিবর্তন করুন",
  "No task found!": "কোন টাস্ক পাওয়া যায়নি!",
  "No list found!": "কোন তালিকা পাওয়া যায়নি!",
  Background: Background$c,
  Board: Board$c,
  Table: Table$c,
  Dashboard: Dashboard$c,
  "Time Logs": "সময় লগ",
  Projects: Projects$c,
  List: List$c,
  Move: Move$c,
  "This task is archived.": "এই টাস্ক আর্কাইভ করা হয়.",
  "My Tasks": "আমার কাজ",
  "Your Projects": "আপনার প্রকল্প",
  "Workspace view": "ওয়ার্কস্পেস ভিউ",
  "Move Card": "মুভ কার্ড",
  "Select a destination": "একটি গন্তব্য নির্বাচন করুন",
  Project: Project$c,
  Description: Description$c,
  Checklist: Checklist$c,
  "Add a new item": "একটি নতুন আইটেম যোগ করুন",
  Attachments: Attachments$c,
  "Remove Cover": "কভার সরান",
  Comments: Comments$c,
  "Write a comment...": "একটি মন্তব্য লিখুন...",
  "Move Task": "টাস্ক সরান",
  Open: Open$c,
  Assignees: Assignees$c,
  Assignee: Assignee$c,
  STOP: STOP$c,
  START: START$c,
  Attachment: Attachment$c,
  Archive: Archive$c,
  "Revert Back": "প্রত্যাবর্তন",
  "Time Count": "সময় গণনা",
  "Recently Viewed": "সম্প্রতি দেখা",
  Favorites: Favorites$c,
  "Workspace Tasks": "ওয়ার্কস্পেস টাস্ক",
  "Team Members": "দলের সদস্যরা",
  "My Workspaces": "আমার কর্মক্ষেত্র",
  "Find tasks or projects": "কাজ বা প্রকল্প খুঁজুন",
  Report: Report$c,
  Calendar: Calendar$c,
  "Change Task Visibility": "টাস্ক দৃশ্যমানতা পরিবর্তন করুন",
  "Delete Project": "প্রকল্প মুছুন",
  "Add a task": "একটি টাস্ক যোগ করুন",
  "Move Left": "বামে ঘুরো",
  "Move Right": "ডানে যাও",
  "Search labels": "লেবেল অনুসন্ধান করুন",
  "Project name": "প্রকল্পের নাম",
  "Project Details": "প্রকল্পের বিস্তারিত বিবরণ",
  Workspace: Workspace$c,
  "No workspace found": "কোনো কর্মক্ষেত্র পাওয়া যায়নি",
  optional: optional$c,
  "Workspace name": "কর্মক্ষেত্রের নাম",
  "Workspace Type": "কর্মক্ষেত্রের ধরন",
  Website: Website$c,
  "Workspace Description": "কর্মক্ষেত্রের বিবরণ",
  "Invite Workspace members": "ওয়ার্কস্পেস সদস্যদের আমন্ত্রণ জানান",
  Member: Member$c,
  "Created At": "এ নির্মিত",
  Action: Action$c,
  "Invite Workspace": "কর্মক্ষেত্রে আমন্ত্রণ জানান",
  "Search User": "ব্যবহারকারী অনুসন্ধান করুন",
  "Enter a title for this task": "এই কাজের জন্য একটি শিরোনাম লিখুন",
  "Add task": "টাস্ক যোগ করুন",
  "Add a new list": "একটি নতুন তালিকা যোগ করুন",
  light: light$c,
  dark: dark$c,
  Login: Login$c
};
const __vite_glob_1_0 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Account: Account$c,
  Action: Action$c,
  Address: Address$c,
  Admin: Admin$c,
  Archive: Archive$c,
  Assignee: Assignee$c,
  Assignees: Assignees$c,
  Attachment: Attachment$c,
  Attachments: Attachments$c,
  Background: Background$c,
  Board: Board$c,
  Calendar: Calendar$c,
  Cancel: Cancel$c,
  Checklist: Checklist$c,
  Comments: Comments$c,
  Create: Create$c,
  Created: Created$c,
  Dashboard: Dashboard$c,
  Days: Days$c,
  Delete: Delete$c,
  Description: Description$c,
  Details: Details$c,
  Email: Email$c,
  Favicon: Favicon$c,
  Favorites: Favorites$c,
  Filter: Filter$c,
  Global: Global$c,
  Hour: Hour$c,
  Hours: Hours$c,
  ID: ID$c,
  Labels: Labels$c,
  Languages: Languages$c,
  List: List$c,
  Location: Location$c,
  Login: Login$c,
  Logo: Logo$c,
  Logout: Logout$c,
  Member: Member$c,
  Members: Members$c,
  Menu: Menu$c,
  Minute: Minute$c,
  Minutes: Minutes$c,
  Move: Move$c,
  Name: Name$c,
  Next: Next$c,
  Open: Open$c,
  Password: Password$c,
  Phone: Phone$c,
  Photo: Photo$c,
  Previous: Previous$c,
  Priority: Priority$c,
  Project: Project$c,
  Projects: Projects$c,
  Recent: Recent$c,
  Report: Report$c,
  Reset: Reset$c,
  Role: Role$c,
  START: START$c,
  STOP: STOP$c,
  Save: Save$c,
  Search: Search$c,
  Settings: Settings$c,
  Slug: Slug$c,
  Starred: Starred$c,
  Submit: Submit$c,
  Table: Table$c,
  Title: Title$c,
  Types: Types$c,
  Update: Update$c,
  Updated: Updated$c,
  Users: Users$c,
  Website: Website$c,
  Workspace: Workspace$c,
  Workspaces: Workspaces$c,
  dark: dark$c,
  default: bd,
  light: light$c,
  optional: optional$c
}, Symbol.toStringTag, { value: "Module" }));
const Logout$b = "登出";
const Logo$b = "標識";
const Users$b = "使用者";
const Settings$b = "設定";
const Global$b = "全球的";
const Types$b = "類型";
const Filter$b = "篩選";
const Search$b = "搜尋";
const Reset$b = "重置";
const Name$b = "姓名";
const Email$b = "電子郵件";
const ID$b = "ID";
const Phone$b = "電話";
const Address$b = "地址";
const Password$b = "密碼";
const Role$b = "角色";
const Photo$b = "照片";
const Admin$b = "行政";
const Days$b = "天";
const Hours$b = "小時";
const Hour$b = "小時";
const Minutes$b = "分分鐘";
const Minute$b = "分分鐘";
const Priority$b = "優先事項";
const Updated$b = "更新";
const Created$b = "已創建";
const Save$b = "節省";
const Title$b = "標題";
const Details$b = "細節";
const Submit$b = "提交";
const Cancel$b = "取消";
const Delete$b = "刪除";
const Update$b = "更新";
const Create$b = "創造";
const Languages$b = "語言";
const Favicon$b = "網站圖示";
const Account$b = "帳戶";
const Next$b = "下一個";
const Previous$b = "以前的";
const Slug$b = "蛞蝓";
const Location$b = "地點";
const Workspaces$b = "工作空間";
const Recent$b = "最近的";
const Starred$b = "已加星標";
const Members$b = "會員";
const Labels$b = "標籤";
const Menu$b = "選單";
const Background$b = "背景";
const Board$b = "木板";
const Table$b = "桌子";
const Dashboard$b = "儀表板";
const Projects$b = "專案";
const List$b = "清單";
const Move$b = "移動";
const Project$b = "專案";
const Description$b = "描述";
const Checklist$b = "清單";
const Attachments$b = "附件";
const Comments$b = "評論";
const Open$b = "打開";
const Assignees$b = "受讓人";
const Assignee$b = "受讓人";
const STOP$b = "停止";
const START$b = "開始";
const Attachment$b = "依戀";
const Archive$b = "檔案";
const Favorites$b = "收藏夾";
const Report$b = "報告";
const Calendar$b = "日曆";
const Workspace$b = "工作空間";
const optional$b = "選修的";
const Website$b = "網站";
const Member$b = "成員";
const Action$b = "行動";
const light$b = "光";
const dark$b = "黑暗的";
const Login$b = "登入";
const cn = {
  "Edit Profile": "編輯個人資料",
  Logout: Logout$b,
  Logo: Logo$b,
  "Logo White": "標誌白色",
  Users: Users$b,
  Settings: Settings$b,
  Global: Global$b,
  "Global Settings": "全域設定",
  Types: Types$b,
  "Email Templates": "電子郵件模板",
  "SMTP Mail": "SMTP郵件",
  Filter: Filter$b,
  "Filter by role": "按角色過濾",
  "Search...": "搜尋...",
  Search: Search$b,
  Reset: Reset$b,
  Name: Name$b,
  Email: Email$b,
  ID: ID$b,
  Phone: Phone$b,
  "Create User": "創建用戶",
  "First Name": "名",
  "First name": "名",
  "Last Name": "姓",
  "Last name": "姓",
  Address: Address$b,
  Password: Password$b,
  Role: Role$b,
  Photo: Photo$b,
  Admin: Admin$b,
  Days: Days$b,
  Hours: Hours$b,
  Hour: Hour$b,
  Minutes: Minutes$b,
  Minute: Minute$b,
  Priority: Priority$b,
  "Date": "日期",
  Updated: Updated$b,
  "Assigned to": "分配給",
  Created: Created$b,
  Save: Save$b,
  Title: Title$b,
  "Select a color": "選擇顏色",
  Details: Details$b,
  Submit: Submit$b,
  Cancel: Cancel$b,
  Delete: Delete$b,
  Update: Update$b,
  Create: Create$b,
  "Manage Users": "管理用戶",
  "User Roles": "使用者角色",
  "Delete User": "刪除用戶",
  "Update User": "更新用戶",
  "Are you sure you want to delete this user?": "您確定要刪除該使用者嗎？",
  "App Name": "應用程式名稱",
  Languages: Languages$b,
  Favicon: Favicon$b,
  Account: Account$b,
  "Default Language": "預設語言",
  "Email Notifications": "電子郵件通知",
  "Adding user to Workspace": "將使用者新增至工作區",
  "Assign to a task": "分配任務",
  "Task update": "任務更新",
  Next: Next$b,
  Previous: Previous$b,
  "Project update": "專案更新",
  "New comment": "新評論",
  "Create a new user": "建立一個新用戶",
  "Create a New Role": "創建新角色",
  "Cron Job Instruction": "Cron作業指令",
  Slug: Slug$b,
  "Create Project": "創建專案",
  "Create Workspace": "創建工作空間",
  "Create New": "創建新的",
  "Custom CSS": "自訂CSS",
  "Email Template": "電子郵件模板",
  "Email Html": "電子郵件HTML",
  "Update Template": "更新模板",
  "SMTP Host": "SMTP 主機",
  "SMTP Port": "SMTP 連接埠",
  "SMTP Username": "SMTP 使用者名稱",
  "SMTP Password": "郵件發送密碼",
  "Mail Encryption": "郵件加密",
  "From Address": "寄件者地址",
  "From Name": "來自名字",
  Location: Location$b,
  "Phone number": "電話號碼",
  "Email address": "電子郵件地址",
  "Location address": "地點地址",
  "Email details": "電子郵件詳細信息",
  "Add New": "添新",
  Workspaces: Workspaces$b,
  Recent: Recent$b,
  Starred: Starred$b,
  Members: Members$b,
  "Due Date": "到期日",
  "Edit Labels": "編輯標籤",
  Labels: Labels$b,
  "Create a new label": "建立一個新標籤",
  Menu: Menu$b,
  "Archived Tasks": "存檔任務",
  "Archived Board Items": "存檔的董事會項目",
  "Change Background": "換背景",
  "Change Workspace": "變更工作空間",
  "No task found!": "沒有找到任務！",
  "No list found!": "沒有找到列表！",
  Background: Background$b,
  Board: Board$b,
  Table: Table$b,
  Dashboard: Dashboard$b,
  "Time Logs": "時間日誌",
  Projects: Projects$b,
  List: List$b,
  Move: Move$b,
  "This task is archived.": "該任務已存檔。",
  "My Tasks": "我的任務",
  "Your Projects": "您的專案",
  "Workspace view": "工作區視圖",
  "Move Card": "移動卡",
  "Select a destination": "選擇目的地",
  Project: Project$b,
  Description: Description$b,
  Checklist: Checklist$b,
  "Add a new item": "新增項目",
  Attachments: Attachments$b,
  "Remove Cover": "拆下蓋子",
  Comments: Comments$b,
  "Write a comment...": "寫一篇評論...",
  "Move Task": "移動任務",
  Open: Open$b,
  Assignees: Assignees$b,
  Assignee: Assignee$b,
  STOP: STOP$b,
  START: START$b,
  Attachment: Attachment$b,
  Archive: Archive$b,
  "Revert Back": "恢復原狀",
  "Time Count": "時間計數",
  "Recently Viewed": "最近瀏覽過的",
  Favorites: Favorites$b,
  "Workspace Tasks": "工作區任務",
  "Team Members": "團隊成員",
  "My Workspaces": "我的工作空間",
  "Find tasks or projects": "尋找任務或項目",
  Report: Report$b,
  Calendar: Calendar$b,
  "Change Task Visibility": "更改任務可見性",
  "Delete Project": "刪除項目",
  "Add a task": "新增任務",
  "Move Left": "向左移動",
  "Move Right": "向右移",
  "Search labels": "搜尋標籤",
  "Project name": "專案名",
  "Project Details": "項目詳情",
  Workspace: Workspace$b,
  "No workspace found": "未找到工作區",
  optional: optional$b,
  "Workspace name": "工作區名稱",
  "Workspace Type": "工作空間類型",
  Website: Website$b,
  "Workspace Description": "工作區描述",
  "Invite Workspace members": "邀請工作區成員",
  Member: Member$b,
  "Created At": "創建於",
  Action: Action$b,
  "Invite Workspace": "邀請工作區",
  "Search User": "搜尋用戶",
  "Enter a title for this task": "輸入此任務的標題",
  "Add task": "新增任務",
  "Add a new list": "新增列表",
  light: light$b,
  dark: dark$b,
  Login: Login$b
};
const __vite_glob_1_1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Account: Account$b,
  Action: Action$b,
  Address: Address$b,
  Admin: Admin$b,
  Archive: Archive$b,
  Assignee: Assignee$b,
  Assignees: Assignees$b,
  Attachment: Attachment$b,
  Attachments: Attachments$b,
  Background: Background$b,
  Board: Board$b,
  Calendar: Calendar$b,
  Cancel: Cancel$b,
  Checklist: Checklist$b,
  Comments: Comments$b,
  Create: Create$b,
  Created: Created$b,
  Dashboard: Dashboard$b,
  Days: Days$b,
  Delete: Delete$b,
  Description: Description$b,
  Details: Details$b,
  Email: Email$b,
  Favicon: Favicon$b,
  Favorites: Favorites$b,
  Filter: Filter$b,
  Global: Global$b,
  Hour: Hour$b,
  Hours: Hours$b,
  ID: ID$b,
  Labels: Labels$b,
  Languages: Languages$b,
  List: List$b,
  Location: Location$b,
  Login: Login$b,
  Logo: Logo$b,
  Logout: Logout$b,
  Member: Member$b,
  Members: Members$b,
  Menu: Menu$b,
  Minute: Minute$b,
  Minutes: Minutes$b,
  Move: Move$b,
  Name: Name$b,
  Next: Next$b,
  Open: Open$b,
  Password: Password$b,
  Phone: Phone$b,
  Photo: Photo$b,
  Previous: Previous$b,
  Priority: Priority$b,
  Project: Project$b,
  Projects: Projects$b,
  Recent: Recent$b,
  Report: Report$b,
  Reset: Reset$b,
  Role: Role$b,
  START: START$b,
  STOP: STOP$b,
  Save: Save$b,
  Search: Search$b,
  Settings: Settings$b,
  Slug: Slug$b,
  Starred: Starred$b,
  Submit: Submit$b,
  Table: Table$b,
  Title: Title$b,
  Types: Types$b,
  Update: Update$b,
  Updated: Updated$b,
  Users: Users$b,
  Website: Website$b,
  Workspace: Workspace$b,
  Workspaces: Workspaces$b,
  dark: dark$b,
  default: cn,
  light: light$b,
  optional: optional$b
}, Symbol.toStringTag, { value: "Module" }));
const Logout$a = "Ausloggen";
const Logo$a = "Logo";
const Users$a = "Benutzer";
const Settings$a = "Einstellungen";
const Global$a = "Global";
const Types$a = "Typen";
const Filter$a = "Filter";
const Search$a = "Suchen";
const Reset$a = "Zurücksetzen";
const Name$a = "Name";
const Email$a = "Email";
const ID$a = "AUSWEIS";
const Phone$a = "Telefon";
const Address$a = "Adresse";
const Password$a = "Passwort";
const Role$a = "Rolle";
const Photo$a = "Foto";
const Admin$a = "Administrator";
const Days$a = "Tage";
const Hours$a = "Std";
const Hour$a = "Stunde";
const Minutes$a = "Protokoll";
const Minute$a = "Minute";
const Priority$a = "Priorität";
const Updated$a = "Aktualisiert";
const Created$a = "Erstellt";
const Save$a = "Speichern";
const Title$a = "Titel";
const Details$a = "Einzelheiten";
const Submit$a = "Einreichen";
const Cancel$a = "Stornieren";
const Delete$a = "Löschen";
const Update$a = "Aktualisieren";
const Create$a = "Erstellen";
const Languages$a = "Sprachen";
const Favicon$a = "Favicon";
const Account$a = "Konto";
const Next$a = "Nächste";
const Previous$a = "Vorherige";
const Slug$a = "Schnecke";
const Location$a = "Standort";
const Workspaces$a = "Arbeitsbereiche";
const Recent$a = "Jüngste";
const Starred$a = "Mit einem Stern versehen";
const Members$a = "Mitglieder";
const Labels$a = "Etiketten";
const Menu$a = "Speisekarte";
const Background$a = "Hintergrund";
const Board$a = "Planke";
const Table$a = "Tisch";
const Dashboard$a = "Armaturenbrett";
const Projects$a = "Projekte";
const List$a = "Aufführen";
const Move$a = "Bewegen";
const Project$a = "Projekt";
const Description$a = "Beschreibung";
const Checklist$a = "Checkliste";
const Attachments$a = "Anhänge";
const Comments$a = "Kommentare";
const Open$a = "Offen";
const Assignees$a = "Beauftragte";
const Assignee$a = "Bevollmächtigter";
const STOP$a = "STOPPEN";
const START$a = "START";
const Attachment$a = "Anhang";
const Archive$a = "Archiv";
const Favorites$a = "Favoriten";
const Report$a = "Bericht";
const Calendar$a = "Kalender";
const Workspace$a = "Arbeitsplatz";
const optional$a = "Optional";
const Website$a = "Webseite";
const Member$a = "Mitglied";
const Action$a = "Aktion";
const light$a = "Licht";
const dark$a = "dunkel";
const Login$a = "Anmeldung";
const de = {
  "Edit Profile": "Profil bearbeiten",
  Logout: Logout$a,
  Logo: Logo$a,
  "Logo White": "Logo Weiß",
  Users: Users$a,
  Settings: Settings$a,
  Global: Global$a,
  "Global Settings": "Globale Einstellungen",
  Types: Types$a,
  "Email Templates": "E-Mail-Vorlagen",
  "SMTP Mail": "SMTP-Mail",
  Filter: Filter$a,
  "Filter by role": "Nach Rolle filtern",
  "Search...": "Suchen...",
  Search: Search$a,
  Reset: Reset$a,
  Name: Name$a,
  Email: Email$a,
  ID: ID$a,
  Phone: Phone$a,
  "Create User": "Benutzer erstellen",
  "First Name": "Vorname",
  "First name": "Vorname",
  "Last Name": "Familienname, Nachname",
  "Last name": "Familienname, Nachname",
  Address: Address$a,
  Password: Password$a,
  Role: Role$a,
  Photo: Photo$a,
  Admin: Admin$a,
  Days: Days$a,
  Hours: Hours$a,
  Hour: Hour$a,
  Minutes: Minutes$a,
  Minute: Minute$a,
  Priority: Priority$a,
  "Date": "Datum",
  Updated: Updated$a,
  "Assigned to": "Zugewiesen an",
  Created: Created$a,
  Save: Save$a,
  Title: Title$a,
  "Select a color": "Wählen Sie eine Farbe",
  Details: Details$a,
  Submit: Submit$a,
  Cancel: Cancel$a,
  Delete: Delete$a,
  Update: Update$a,
  Create: Create$a,
  "Manage Users": "Benutzer verwalten",
  "User Roles": "Benutzerregeln",
  "Delete User": "Benutzer löschen",
  "Update User": "Benutzer aktualisieren",
  "Are you sure you want to delete this user?": "Sind Sie sicher, dass Sie diesen Benutzer löschen möchten?",
  "App Name": "App Name",
  Languages: Languages$a,
  Favicon: Favicon$a,
  Account: Account$a,
  "Default Language": "Standardsprache",
  "Email Notifications": "E-Mail Benachrichtigungen",
  "Adding user to Workspace": "Benutzer zum Workspace hinzufügen",
  "Assign to a task": "Einer Aufgabe zuweisen",
  "Task update": "Aufgabenaktualisierung",
  Next: Next$a,
  Previous: Previous$a,
  "Project update": "Projektaktualisierung",
  "New comment": "Neuer Kommentar",
  "Create a new user": "Erstellen Sie einen neuen Benutzer",
  "Create a New Role": "Erstellen Sie eine neue Rolle",
  "Cron Job Instruction": "Cron-Job-Anleitung",
  Slug: Slug$a,
  "Create Project": "Projekt erstellen",
  "Create Workspace": "Arbeitsbereich erstellen",
  "Create New": "Erstelle neu",
  "Custom CSS": "Benutzerdefinierte CSS",
  "Email Template": "E-Mail-Vorlage",
  "Email Html": "E-Mail-HTML",
  "Update Template": "Vorlage aktualisieren",
  "SMTP Host": "SMTP-Host",
  "SMTP Port": "SMTP-Port",
  "SMTP Username": "SMTP-Benutzername",
  "SMTP Password": "SMTP-Passwort",
  "Mail Encryption": "E-Mail-Verschlüsselung",
  "From Address": "Von der Adresse",
  "From Name": "Von Namen",
  Location: Location$a,
  "Phone number": "Telefonnummer",
  "Email address": "E-Mail-Adresse",
  "Location address": "Standort-Adresse",
  "Email details": "E-Mail-Details",
  "Add New": "Neue hinzufügen",
  Workspaces: Workspaces$a,
  Recent: Recent$a,
  Starred: Starred$a,
  Members: Members$a,
  "Due Date": "Fälligkeitsdatum",
  "Edit Labels": "Bearbeiten Sie Etiketten",
  Labels: Labels$a,
  "Create a new label": "Erstellen Sie ein neues Etikett",
  Menu: Menu$a,
  "Archived Tasks": "Archivierte Aufgaben",
  "Archived Board Items": "Archivierte Board-Elemente",
  "Change Background": "Hintergrund ändern",
  "Change Workspace": "Arbeitsbereich ändern",
  "No task found!": "Keine Aufgabe gefunden!",
  "No list found!": "Keine Liste gefunden!",
  Background: Background$a,
  Board: Board$a,
  Table: Table$a,
  Dashboard: Dashboard$a,
  "Time Logs": "Zeitprotokolle",
  Projects: Projects$a,
  List: List$a,
  Move: Move$a,
  "This task is archived.": "Diese Aufgabe ist archiviert.",
  "My Tasks": "Meine Aufgaben",
  "Your Projects": "Ihre Projekte",
  "Workspace view": "Arbeitsbereichsansicht",
  "Move Card": "Karte verschieben",
  "Select a destination": "Wähle ein Reiseziel",
  Project: Project$a,
  Description: Description$a,
  Checklist: Checklist$a,
  "Add a new item": "Fügen Sie ein neues Element hinzu",
  Attachments: Attachments$a,
  "Remove Cover": "Abdeckung entfernen",
  Comments: Comments$a,
  "Write a comment...": "Schreibe einen Kommentar...",
  "Move Task": "Aufgabe verschieben",
  Open: Open$a,
  Assignees: Assignees$a,
  Assignee: Assignee$a,
  STOP: STOP$a,
  START: START$a,
  Attachment: Attachment$a,
  Archive: Archive$a,
  "Revert Back": "Zurückkehren",
  "Time Count": "Zeitzählung",
  "Recently Viewed": "zuletzt angesehen",
  Favorites: Favorites$a,
  "Workspace Tasks": "Arbeitsbereichsaufgaben",
  "Team Members": "Teammitglieder",
  "My Workspaces": "Meine Arbeitsbereiche",
  "Find tasks or projects": "Finden Sie Aufgaben oder Projekte",
  Report: Report$a,
  Calendar: Calendar$a,
  "Change Task Visibility": "Aufgabensichtbarkeit ändern",
  "Delete Project": "Projekt löschen",
  "Add a task": "Fügen Sie eine Aufgabe hinzu",
  "Move Left": "Geh nach links",
  "Move Right": "Nach rechts bewegen",
  "Search labels": "Suchen Sie nach Etiketten",
  "Project name": "Projektname",
  "Project Details": "Projekt Details",
  Workspace: Workspace$a,
  "No workspace found": "Kein Arbeitsbereich gefunden",
  optional: optional$a,
  "Workspace name": "Name des Arbeitsbereichs",
  "Workspace Type": "Arbeitsbereichstyp",
  Website: Website$a,
  "Workspace Description": "Beschreibung des Arbeitsbereichs",
  "Invite Workspace members": "Laden Sie Workspace-Mitglieder ein",
  Member: Member$a,
  "Created At": "Hergestellt in",
  Action: Action$a,
  "Invite Workspace": "Arbeitsbereich einladen",
  "Search User": "Benutzer suchen",
  "Enter a title for this task": "Geben Sie einen Titel für diese Aufgabe ein",
  "Add task": "Aufgabe hinzufügen",
  "Add a new list": "Fügen Sie eine neue Liste hinzu",
  light: light$a,
  dark: dark$a,
  Login: Login$a
};
const __vite_glob_1_2 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Account: Account$a,
  Action: Action$a,
  Address: Address$a,
  Admin: Admin$a,
  Archive: Archive$a,
  Assignee: Assignee$a,
  Assignees: Assignees$a,
  Attachment: Attachment$a,
  Attachments: Attachments$a,
  Background: Background$a,
  Board: Board$a,
  Calendar: Calendar$a,
  Cancel: Cancel$a,
  Checklist: Checklist$a,
  Comments: Comments$a,
  Create: Create$a,
  Created: Created$a,
  Dashboard: Dashboard$a,
  Days: Days$a,
  Delete: Delete$a,
  Description: Description$a,
  Details: Details$a,
  Email: Email$a,
  Favicon: Favicon$a,
  Favorites: Favorites$a,
  Filter: Filter$a,
  Global: Global$a,
  Hour: Hour$a,
  Hours: Hours$a,
  ID: ID$a,
  Labels: Labels$a,
  Languages: Languages$a,
  List: List$a,
  Location: Location$a,
  Login: Login$a,
  Logo: Logo$a,
  Logout: Logout$a,
  Member: Member$a,
  Members: Members$a,
  Menu: Menu$a,
  Minute: Minute$a,
  Minutes: Minutes$a,
  Move: Move$a,
  Name: Name$a,
  Next: Next$a,
  Open: Open$a,
  Password: Password$a,
  Phone: Phone$a,
  Photo: Photo$a,
  Previous: Previous$a,
  Priority: Priority$a,
  Project: Project$a,
  Projects: Projects$a,
  Recent: Recent$a,
  Report: Report$a,
  Reset: Reset$a,
  Role: Role$a,
  START: START$a,
  STOP: STOP$a,
  Save: Save$a,
  Search: Search$a,
  Settings: Settings$a,
  Slug: Slug$a,
  Starred: Starred$a,
  Submit: Submit$a,
  Table: Table$a,
  Title: Title$a,
  Types: Types$a,
  Update: Update$a,
  Updated: Updated$a,
  Users: Users$a,
  Website: Website$a,
  Workspace: Workspace$a,
  Workspaces: Workspaces$a,
  dark: dark$a,
  default: de,
  light: light$a,
  optional: optional$a
}, Symbol.toStringTag, { value: "Module" }));
const Logout$9 = "Logout";
const Logo$9 = "Logo";
const Users$9 = "Users";
const Settings$9 = "Settings";
const Global$9 = "Global";
const Types$9 = "Types";
const Filter$9 = "Filter";
const Search$9 = "Search";
const Reset$9 = "Reset";
const Name$9 = "Name";
const Email$9 = "Email";
const ID$9 = "ID";
const Phone$9 = "Phone";
const Address$9 = "Address";
const Password$9 = "Password";
const Role$9 = "Role";
const Photo$9 = "Photo";
const Admin$9 = "Admin";
const Days$9 = "Days";
const Hours$9 = "Hours";
const Hour$9 = "Hour";
const Minutes$9 = "Minutes";
const Minute$9 = "Minute";
const Priority$9 = "Priority";
const Updated$9 = "Updated";
const Created$9 = "Created";
const Save$9 = "Save";
const Title$9 = "Title";
const Details$9 = "Details";
const Submit$9 = "Submit";
const Cancel$9 = "Cancel";
const Delete$9 = "Delete";
const Update$9 = "Update";
const Create$9 = "Create";
const Languages$9 = "Languages";
const Favicon$9 = "Favicon";
const Account$9 = "Account";
const Next$9 = "Next";
const Previous$9 = "Previous";
const Slug$9 = "Slug";
const Location$9 = "Location";
const Workspaces$9 = "Workspaces";
const Recent$9 = "Recent";
const Starred$9 = "Starred";
const Members$9 = "Members";
const Labels$9 = "Labels";
const Menu$9 = "Menu";
const Background$9 = "Background";
const Board$9 = "Board";
const Table$9 = "Table";
const Dashboard$9 = "Dashboard";
const Projects$9 = "Projects";
const List$9 = "List";
const Move$9 = "Move";
const Project$9 = "Project";
const Description$9 = "Description";
const Checklist$9 = "Checklist";
const Attachments$9 = "Attachments";
const Comments$9 = "Comments";
const Open$9 = "Open";
const Assignees$9 = "Assignees";
const Assignee$9 = "Assignee";
const STOP$9 = "STOP";
const START$9 = "START";
const Attachment$9 = "Attachment";
const Archive$9 = "Archive";
const Favorites$9 = "Favorites";
const Report$9 = "Report";
const Calendar$9 = "Calendar";
const Workspace$9 = "Workspace";
const optional$9 = "optional";
const Website$9 = "Website";
const Member$9 = "Member";
const Action$9 = "Action";
const light$9 = "light";
const dark$9 = "dark";
const Login$9 = "Login";
const en = {
  "Edit Profile": "Edit Profile",
  Logout: Logout$9,
  Logo: Logo$9,
  "Logo White": "Logo White",
  Users: Users$9,
  Settings: Settings$9,
  Global: Global$9,
  "Global Settings": "Global Settings",
  Types: Types$9,
  "Email Templates": "Email Templates",
  "SMTP Mail": "SMTP Mail",
  Filter: Filter$9,
  "Filter by role": "Filter by role",
  "Search...": "Search...",
  Search: Search$9,
  Reset: Reset$9,
  Name: Name$9,
  Email: Email$9,
  ID: ID$9,
  Phone: Phone$9,
  "Create User": "Create User",
  "First Name": "First Name",
  "First name": "First name",
  "Last Name": "Last Name",
  "Last name": "Last name",
  Address: Address$9,
  Password: Password$9,
  Role: Role$9,
  Photo: Photo$9,
  Admin: Admin$9,
  Days: Days$9,
  Hours: Hours$9,
  Hour: Hour$9,
  Minutes: Minutes$9,
  Minute: Minute$9,
  Priority: Priority$9,
  "Date": "Date",
  Updated: Updated$9,
  "Assigned to": "Assigned to",
  Created: Created$9,
  Save: Save$9,
  Title: Title$9,
  "Select a color": "Select a color",
  Details: Details$9,
  Submit: Submit$9,
  Cancel: Cancel$9,
  Delete: Delete$9,
  Update: Update$9,
  Create: Create$9,
  "Manage Users": "Manage Users",
  "User Roles": "User Roles",
  "Delete User": "Delete User",
  "Update User": "Update User",
  "Are you sure you want to delete this user?": "Are you sure you want to delete this user?",
  "App Name": "App Name",
  Languages: Languages$9,
  Favicon: Favicon$9,
  Account: Account$9,
  "Default Language": "Default Language",
  "Email Notifications": "Email Notifications",
  "Adding user to Workspace": "Adding user to Workspace",
  "Assign to a task": "Assign to a task",
  "Task update": "Task update",
  Next: Next$9,
  Previous: Previous$9,
  "Project update": "Project update",
  "New comment": "New comment",
  "Create a new user": "Create a new user",
  "Create a New Role": "Create a New Role",
  "Cron Job Instruction": "Cron Job Instruction",
  Slug: Slug$9,
  "Create Project": "Create Project",
  "Create Workspace": "Create Workspace",
  "Create New": "Create New",
  "Custom CSS": "Custom CSS",
  "Email Template": "Email Template",
  "Email Html": "Email Html",
  "Update Template": "Update Template",
  "SMTP Host": "SMTP Host",
  "SMTP Port": "SMTP Port",
  "SMTP Username": "SMTP Username",
  "SMTP Password": "SMTP Password",
  "Mail Encryption": "Mail Encryption",
  "From Address": "From Address",
  "From Name": "From Name",
  Location: Location$9,
  "Phone number": "Phone number",
  "Email address": "Email address",
  "Location address": "Location address",
  "Email details": "Email details",
  "Add New": "Add New",
  Workspaces: Workspaces$9,
  Recent: Recent$9,
  Starred: Starred$9,
  Members: Members$9,
  "Due Date": "Due Date",
  "Edit Labels": "Edit Labels",
  Labels: Labels$9,
  "Create a new label": "Create a new label",
  Menu: Menu$9,
  "Archived Tasks": "Archived Tasks",
  "Archived Board Items": "Archived Board Items",
  "Change Background": "Change Background",
  "Change Workspace": "Change Workspace",
  "No task found!": "No task found!",
  "No list found!": "No list found!",
  Background: Background$9,
  Board: Board$9,
  Table: Table$9,
  Dashboard: Dashboard$9,
  "Time Logs": "Time Logs",
  Projects: Projects$9,
  List: List$9,
  Move: Move$9,
  "This task is archived.": "This task is archived.",
  "My Tasks": "My Tasks",
  "Your Projects": "Your Projects",
  "Workspace view": "Workspace view",
  "Move Card": "Move Card",
  "Select a destination": "Select a destination",
  Project: Project$9,
  Description: Description$9,
  Checklist: Checklist$9,
  "Add a new item": "Add a new item",
  Attachments: Attachments$9,
  "Remove Cover": "Remove Cover",
  Comments: Comments$9,
  "Write a comment...": "Write a comment...",
  "Move Task": "Move Task",
  Open: Open$9,
  Assignees: Assignees$9,
  Assignee: Assignee$9,
  STOP: STOP$9,
  START: START$9,
  Attachment: Attachment$9,
  Archive: Archive$9,
  "Revert Back": "Revert Back",
  "Time Count": "Time Count",
  "Recently Viewed": "Recently Viewed",
  Favorites: Favorites$9,
  "Workspace Tasks": "Workspace Tasks",
  "Team Members": "Team Members",
  "My Workspaces": "My Workspaces",
  "Find tasks or projects": "Find tasks or projects",
  Report: Report$9,
  Calendar: Calendar$9,
  "Change Task Visibility": "Change Task Visibility",
  "Delete Project": "Delete Project",
  "Add a task": "Add a task",
  "Move Left": "Move Left",
  "Move Right": "Move Right",
  "Search labels": "Search labels",
  "Project name": "Project name",
  "Project Details": "Project Details",
  Workspace: Workspace$9,
  "No workspace found": "No workspace found",
  optional: optional$9,
  "Workspace name": "Workspace name",
  "Workspace Type": "Workspace Type",
  Website: Website$9,
  "Workspace Description": "Workspace Description",
  "Invite Workspace members": "Invite Workspace members",
  Member: Member$9,
  "Created At": "Created At",
  Action: Action$9,
  "Invite Workspace": "Invite Workspace",
  "Search User": "Search User",
  "Enter a title for this task": "Enter a title for this task",
  "Add task": "Add task",
  "Add a new list": "Add a new list",
  light: light$9,
  dark: dark$9,
  Login: Login$9
};
const __vite_glob_1_3 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Account: Account$9,
  Action: Action$9,
  Address: Address$9,
  Admin: Admin$9,
  Archive: Archive$9,
  Assignee: Assignee$9,
  Assignees: Assignees$9,
  Attachment: Attachment$9,
  Attachments: Attachments$9,
  Background: Background$9,
  Board: Board$9,
  Calendar: Calendar$9,
  Cancel: Cancel$9,
  Checklist: Checklist$9,
  Comments: Comments$9,
  Create: Create$9,
  Created: Created$9,
  Dashboard: Dashboard$9,
  Days: Days$9,
  Delete: Delete$9,
  Description: Description$9,
  Details: Details$9,
  Email: Email$9,
  Favicon: Favicon$9,
  Favorites: Favorites$9,
  Filter: Filter$9,
  Global: Global$9,
  Hour: Hour$9,
  Hours: Hours$9,
  ID: ID$9,
  Labels: Labels$9,
  Languages: Languages$9,
  List: List$9,
  Location: Location$9,
  Login: Login$9,
  Logo: Logo$9,
  Logout: Logout$9,
  Member: Member$9,
  Members: Members$9,
  Menu: Menu$9,
  Minute: Minute$9,
  Minutes: Minutes$9,
  Move: Move$9,
  Name: Name$9,
  Next: Next$9,
  Open: Open$9,
  Password: Password$9,
  Phone: Phone$9,
  Photo: Photo$9,
  Previous: Previous$9,
  Priority: Priority$9,
  Project: Project$9,
  Projects: Projects$9,
  Recent: Recent$9,
  Report: Report$9,
  Reset: Reset$9,
  Role: Role$9,
  START: START$9,
  STOP: STOP$9,
  Save: Save$9,
  Search: Search$9,
  Settings: Settings$9,
  Slug: Slug$9,
  Starred: Starred$9,
  Submit: Submit$9,
  Table: Table$9,
  Title: Title$9,
  Types: Types$9,
  Update: Update$9,
  Updated: Updated$9,
  Users: Users$9,
  Website: Website$9,
  Workspace: Workspace$9,
  Workspaces: Workspaces$9,
  dark: dark$9,
  default: en,
  light: light$9,
  optional: optional$9
}, Symbol.toStringTag, { value: "Module" }));
const Logout$8 = "Cerrar sesión";
const Logo$8 = "Logo";
const Users$8 = "Usuarios";
const Settings$8 = "Ajustes";
const Global$8 = "Global";
const Types$8 = "Tipos";
const Filter$8 = "Filtrar";
const Search$8 = "Buscar";
const Reset$8 = "Reiniciar";
const Name$8 = "Nombre";
const Email$8 = "Correo electrónico";
const ID$8 = "IDENTIFICACIÓN";
const Phone$8 = "Teléfono";
const Address$8 = "DIRECCIÓN";
const Password$8 = "Contraseña";
const Role$8 = "Role";
const Photo$8 = "Foto";
const Admin$8 = "Administración";
const Days$8 = "Días";
const Hours$8 = "Horas";
const Hour$8 = "Hora";
const Minutes$8 = "Minutos";
const Minute$8 = "Minuto";
const Priority$8 = "Prioridad";
const Updated$8 = "Actualizado";
const Created$8 = "Creado";
const Save$8 = "Ahorrar";
const Title$8 = "Título";
const Details$8 = "Detalles";
const Submit$8 = "Entregar";
const Cancel$8 = "Cancelar";
const Delete$8 = "Borrar";
const Update$8 = "Actualizar";
const Create$8 = "Crear";
const Languages$8 = "Idiomas";
const Favicon$8 = "favicon";
const Account$8 = "Cuenta";
const Next$8 = "Próximo";
const Previous$8 = "Anterior";
const Slug$8 = "Babosa";
const Location$8 = "Ubicación";
const Workspaces$8 = "Espacios de trabajo";
const Recent$8 = "Reciente";
const Starred$8 = "Sembrado de estrellas";
const Members$8 = "Miembros";
const Labels$8 = "Etiquetas";
const Menu$8 = "Menú";
const Background$8 = "Fondo";
const Board$8 = "Junta";
const Table$8 = "Mesa";
const Dashboard$8 = "Panel";
const Projects$8 = "Proyectos";
const List$8 = "Lista";
const Move$8 = "Mover";
const Project$8 = "Proyecto";
const Description$8 = "Descripción";
const Checklist$8 = "Lista de Verificación";
const Attachments$8 = "Archivos adjuntos";
const Comments$8 = "Comentarios";
const Open$8 = "Abierto";
const Assignees$8 = "Cesionarios";
const Assignee$8 = "Cesionario";
const STOP$8 = "DETENER";
const START$8 = "COMENZAR";
const Attachment$8 = "Adjunto";
const Archive$8 = "Archivo";
const Favorites$8 = "Favoritos";
const Report$8 = "Informe";
const Calendar$8 = "Calendario";
const Workspace$8 = "Espacio de trabajo";
const optional$8 = "opcional";
const Website$8 = "Sitio web";
const Member$8 = "Miembro";
const Action$8 = "Acción";
const light$8 = "luz";
const dark$8 = "oscuro";
const Login$8 = "Acceso";
const es = {
  "Edit Profile": "Editar perfil",
  Logout: Logout$8,
  Logo: Logo$8,
  "Logo White": "Logotipo Blanco",
  Users: Users$8,
  Settings: Settings$8,
  Global: Global$8,
  "Global Settings": "Ajustes globales",
  Types: Types$8,
  "Email Templates": "Plantillas de correo electrónico",
  "SMTP Mail": "Correo SMTP",
  Filter: Filter$8,
  "Filter by role": "Filtrar por rol",
  "Search...": "Buscar...",
  Search: Search$8,
  Reset: Reset$8,
  Name: Name$8,
  Email: Email$8,
  ID: ID$8,
  Phone: Phone$8,
  "Create User": "Crear usuario",
  "First Name": "Nombre de pila",
  "First name": "Nombre de pila",
  "Last Name": "Apellido",
  "Last name": "Apellido",
  Address: Address$8,
  Password: Password$8,
  Role: Role$8,
  Photo: Photo$8,
  Admin: Admin$8,
  Days: Days$8,
  Hours: Hours$8,
  Hour: Hour$8,
  Minutes: Minutes$8,
  Minute: Minute$8,
  Priority: Priority$8,
  "Date": "Fecha",
  Updated: Updated$8,
  "Assigned to": "Asignado a",
  Created: Created$8,
  Save: Save$8,
  Title: Title$8,
  "Select a color": "Selecciona un color",
  Details: Details$8,
  Submit: Submit$8,
  Cancel: Cancel$8,
  Delete: Delete$8,
  Update: Update$8,
  Create: Create$8,
  "Manage Users": "Administrar usuarios",
  "User Roles": "Roles del usuario",
  "Delete User": "Borrar usuario",
  "Update User": "Actualizar usuario",
  "Are you sure you want to delete this user?": "¿Estás seguro de que deseas eliminar este usuario?",
  "App Name": "Nombre de la aplicación",
  Languages: Languages$8,
  Favicon: Favicon$8,
  Account: Account$8,
  "Default Language": "Idioma predeterminado",
  "Email Notifications": "Notificaciónes de Correo Electrónico",
  "Adding user to Workspace": "Agregar usuario al espacio de trabajo",
  "Assign to a task": "Asignar a una tarea",
  "Task update": "Actualización de tareas",
  Next: Next$8,
  Previous: Previous$8,
  "Project update": "Actualización del proyecto",
  "New comment": "Nuevo comentario",
  "Create a new user": "Crear un nuevo usuario",
  "Create a New Role": "Crear un nuevo rol",
  "Cron Job Instruction": "Instrucción de trabajo cron",
  Slug: Slug$8,
  "Create Project": "Crear proyecto",
  "Create Workspace": "Crear espacio de trabajo",
  "Create New": "Crear nuevo",
  "Custom CSS": "CSS personalizado",
  "Email Template": "Plantilla de correo electrónico",
  "Email Html": "Correo electrónico HTML",
  "Update Template": "Plantilla de actualización",
  "SMTP Host": "Anfitrión SMTP",
  "SMTP Port": "Puerto SMTP",
  "SMTP Username": "Nombre de usuario SMTP",
  "SMTP Password": "Contraseña SMTP",
  "Mail Encryption": "Cifrado de correo",
  "From Address": "De la Dirección",
  "From Name": "Del nombre",
  Location: Location$8,
  "Phone number": "Número de teléfono",
  "Email address": "Dirección de correo electrónico",
  "Location address": "Dirección del sitio",
  "Email details": "Detalles de correo electrónico",
  "Add New": "Agregar nuevo",
  Workspaces: Workspaces$8,
  Recent: Recent$8,
  Starred: Starred$8,
  Members: Members$8,
  "Due Date": "Fecha de vencimiento",
  "Edit Labels": "Editar etiquetas",
  Labels: Labels$8,
  "Create a new label": "Crear una nueva etiqueta",
  Menu: Menu$8,
  "Archived Tasks": "Tareas archivadas",
  "Archived Board Items": "Artículos archivados del tablero",
  "Change Background": "Cambiar el fondo",
  "Change Workspace": "Cambiar espacio de trabajo",
  "No task found!": "¡No se encontró ninguna tarea!",
  "No list found!": "¡No se encontró ninguna lista!",
  Background: Background$8,
  Board: Board$8,
  Table: Table$8,
  Dashboard: Dashboard$8,
  "Time Logs": "Registros de tiempo",
  Projects: Projects$8,
  List: List$8,
  Move: Move$8,
  "This task is archived.": "Esta tarea está archivada.",
  "My Tasks": "Mis tareas",
  "Your Projects": "Tus proyectos",
  "Workspace view": "Vista del espacio de trabajo",
  "Move Card": "Mover tarjeta",
  "Select a destination": "Seleccione un destino",
  Project: Project$8,
  Description: Description$8,
  Checklist: Checklist$8,
  "Add a new item": "Agregar un nuevo artículo",
  Attachments: Attachments$8,
  "Remove Cover": "Quitar la cubierta",
  Comments: Comments$8,
  "Write a comment...": "Escribir un comentario...",
  "Move Task": "Mover tarea",
  Open: Open$8,
  Assignees: Assignees$8,
  Assignee: Assignee$8,
  STOP: STOP$8,
  START: START$8,
  Attachment: Attachment$8,
  Archive: Archive$8,
  "Revert Back": "Volver",
  "Time Count": "Conteo de tiempo",
  "Recently Viewed": "visto recientemente",
  Favorites: Favorites$8,
  "Workspace Tasks": "Tareas del espacio de trabajo",
  "Team Members": "Miembros del equipo",
  "My Workspaces": "Mis espacios de trabajo",
  "Find tasks or projects": "Buscar tareas o proyectos",
  Report: Report$8,
  Calendar: Calendar$8,
  "Change Task Visibility": "Cambiar la visibilidad de la tarea",
  "Delete Project": "Eliminar proyecto",
  "Add a task": "Agregar una tarea",
  "Move Left": "Mover hacia la izquierda",
  "Move Right": "Mover a la derecha",
  "Search labels": "Buscar etiquetas",
  "Project name": "Nombre del proyecto",
  "Project Details": "detalles del proyecto",
  Workspace: Workspace$8,
  "No workspace found": "No se encontró ningún espacio de trabajo",
  optional: optional$8,
  "Workspace name": "Nombre del espacio de trabajo",
  "Workspace Type": "Tipo de espacio de trabajo",
  Website: Website$8,
  "Workspace Description": "Descripción del espacio de trabajo",
  "Invite Workspace members": "Invitar a miembros del espacio de trabajo",
  Member: Member$8,
  "Created At": "Creado en",
  Action: Action$8,
  "Invite Workspace": "Invitar al espacio de trabajo",
  "Search User": "Buscar usuario",
  "Enter a title for this task": "Ingrese un título para esta tarea",
  "Add task": "Agregar tarea",
  "Add a new list": "Agregar una nueva lista",
  light: light$8,
  dark: dark$8,
  Login: Login$8
};
const __vite_glob_1_4 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Account: Account$8,
  Action: Action$8,
  Address: Address$8,
  Admin: Admin$8,
  Archive: Archive$8,
  Assignee: Assignee$8,
  Assignees: Assignees$8,
  Attachment: Attachment$8,
  Attachments: Attachments$8,
  Background: Background$8,
  Board: Board$8,
  Calendar: Calendar$8,
  Cancel: Cancel$8,
  Checklist: Checklist$8,
  Comments: Comments$8,
  Create: Create$8,
  Created: Created$8,
  Dashboard: Dashboard$8,
  Days: Days$8,
  Delete: Delete$8,
  Description: Description$8,
  Details: Details$8,
  Email: Email$8,
  Favicon: Favicon$8,
  Favorites: Favorites$8,
  Filter: Filter$8,
  Global: Global$8,
  Hour: Hour$8,
  Hours: Hours$8,
  ID: ID$8,
  Labels: Labels$8,
  Languages: Languages$8,
  List: List$8,
  Location: Location$8,
  Login: Login$8,
  Logo: Logo$8,
  Logout: Logout$8,
  Member: Member$8,
  Members: Members$8,
  Menu: Menu$8,
  Minute: Minute$8,
  Minutes: Minutes$8,
  Move: Move$8,
  Name: Name$8,
  Next: Next$8,
  Open: Open$8,
  Password: Password$8,
  Phone: Phone$8,
  Photo: Photo$8,
  Previous: Previous$8,
  Priority: Priority$8,
  Project: Project$8,
  Projects: Projects$8,
  Recent: Recent$8,
  Report: Report$8,
  Reset: Reset$8,
  Role: Role$8,
  START: START$8,
  STOP: STOP$8,
  Save: Save$8,
  Search: Search$8,
  Settings: Settings$8,
  Slug: Slug$8,
  Starred: Starred$8,
  Submit: Submit$8,
  Table: Table$8,
  Title: Title$8,
  Types: Types$8,
  Update: Update$8,
  Updated: Updated$8,
  Users: Users$8,
  Website: Website$8,
  Workspace: Workspace$8,
  Workspaces: Workspaces$8,
  dark: dark$8,
  default: es,
  light: light$8,
  optional: optional$8
}, Symbol.toStringTag, { value: "Module" }));
const Logout$7 = "Disconnettersi";
const Logo$7 = "Logo";
const Users$7 = "Utenti";
const Settings$7 = "Impostazioni";
const Global$7 = "Globale";
const Types$7 = "Tipi";
const Filter$7 = "Filtro";
const Search$7 = "Ricerca";
const Reset$7 = "Ripristina";
const Name$7 = "Nome";
const Email$7 = "E-mail";
const ID$7 = "ID";
const Phone$7 = "Telefono";
const Address$7 = "Indirizzo";
const Password$7 = "Parola d'ordine";
const Role$7 = "Ruolo";
const Photo$7 = "Foto";
const Admin$7 = "Ammin";
const Days$7 = "Giorni";
const Hours$7 = "Ore";
const Hour$7 = "Ora";
const Minutes$7 = "Minuti";
const Minute$7 = "Minuto";
const Priority$7 = "Priorità";
const Updated$7 = "Aggiornato";
const Created$7 = "Creato";
const Save$7 = "Salva";
const Title$7 = "Titolo";
const Details$7 = "Dettagli";
const Submit$7 = "Invia";
const Cancel$7 = "Annulla";
const Delete$7 = "Eliminare";
const Update$7 = "Aggiornamento";
const Create$7 = "Creare";
const Languages$7 = "Le lingue";
const Favicon$7 = "Favicon";
const Account$7 = "Account";
const Next$7 = "Prossimo";
const Previous$7 = "Precedente";
const Slug$7 = "Lumaca";
const Location$7 = "Posizione";
const Workspaces$7 = "Spazi di lavoro";
const Recent$7 = "Recente";
const Starred$7 = "Ha recitato";
const Members$7 = "Membri";
const Labels$7 = "Etichette";
const Menu$7 = "Menù";
const Background$7 = "Sfondo";
const Board$7 = "Asse";
const Table$7 = "Tavolo";
const Dashboard$7 = "Pannello di controllo";
const Projects$7 = "Progetti";
const List$7 = "Elenco";
const Move$7 = "Mossa";
const Project$7 = "Progetto";
const Description$7 = "Descrizione";
const Checklist$7 = "Lista di controllo";
const Attachments$7 = "Allegati";
const Comments$7 = "Commenti";
const Open$7 = "Aprire";
const Assignees$7 = "Assegnatari";
const Assignee$7 = "Assegnatario";
const STOP$7 = "FERMARE";
const START$7 = "INIZIO";
const Attachment$7 = "Allegato";
const Archive$7 = "Archivio";
const Favorites$7 = "Preferiti";
const Report$7 = "Rapporto";
const Calendar$7 = "Calendario";
const Workspace$7 = "Spazio di lavoro";
const optional$7 = "opzionale";
const Website$7 = "Sito web";
const Member$7 = "Membro";
const Action$7 = "Azione";
const light$7 = "leggero";
const dark$7 = "buio";
const Login$7 = "Login";
const it = {
  "Edit Profile": "Modifica Profilo",
  Logout: Logout$7,
  Logo: Logo$7,
  "Logo White": "Logo bianco",
  Users: Users$7,
  Settings: Settings$7,
  Global: Global$7,
  "Global Settings": "Impostazioni globali",
  Types: Types$7,
  "Email Templates": "Modelli di posta elettronica",
  "SMTP Mail": "Posta SMTP",
  Filter: Filter$7,
  "Filter by role": "Filtra per ruolo",
  "Search...": "Ricerca...",
  Search: Search$7,
  Reset: Reset$7,
  Name: Name$7,
  Email: Email$7,
  ID: ID$7,
  Phone: Phone$7,
  "Create User": "Creare un utente",
  "First Name": "Nome di battesimo",
  "First name": "Nome di battesimo",
  "Last Name": "Cognome",
  "Last name": "Cognome",
  Address: Address$7,
  Password: Password$7,
  Role: Role$7,
  Photo: Photo$7,
  Admin: Admin$7,
  Days: Days$7,
  Hours: Hours$7,
  Hour: Hour$7,
  Minutes: Minutes$7,
  Minute: Minute$7,
  Priority: Priority$7,
  "Date": "Data",
  Updated: Updated$7,
  "Assigned to": "Assegnato a",
  Created: Created$7,
  Save: Save$7,
  Title: Title$7,
  "Select a color": "Seleziona un colore",
  Details: Details$7,
  Submit: Submit$7,
  Cancel: Cancel$7,
  Delete: Delete$7,
  Update: Update$7,
  Create: Create$7,
  "Manage Users": "Gestisci utenti",
  "User Roles": "Ruoli utente",
  "Delete User": "Elimina utente",
  "Update User": "Aggiorna utente",
  "Are you sure you want to delete this user?": "Sei sicuro di voler eliminare questo utente?",
  "App Name": "Nome dell'applicazione",
  Languages: Languages$7,
  Favicon: Favicon$7,
  Account: Account$7,
  "Default Language": "Lingua di default",
  "Email Notifications": "notifiche di posta elettronica",
  "Adding user to Workspace": "Aggiunta dell'utente a Workspace",
  "Assign to a task": "Assegnare a un'attività",
  "Task update": "Aggiornamento attività",
  Next: Next$7,
  Previous: Previous$7,
  "Project update": "Aggiornamento del progetto",
  "New comment": "Nuovo commento",
  "Create a new user": "Crea un nuovo utente",
  "Create a New Role": "Crea un nuovo ruolo",
  "Cron Job Instruction": "Istruzioni per il lavoro Cron",
  Slug: Slug$7,
  "Create Project": "Crea progetto",
  "Create Workspace": "Crea spazio di lavoro",
  "Create New": "Creare nuovo",
  "Custom CSS": "CSS personalizzato",
  "Email Template": "Modello di posta elettronica",
  "Email Html": "Invia un messaggio di posta elettronica in formato HTML",
  "Update Template": "Aggiorna modello",
  "SMTP Host": "Host SMTP",
  "SMTP Port": "Porta SMTP",
  "SMTP Username": "Nome utente SMTP",
  "SMTP Password": "Password SMTP",
  "Mail Encryption": "Crittografia della posta",
  "From Address": "Dall'indirizzo",
  "From Name": "Dal nome",
  Location: Location$7,
  "Phone number": "Numero di telefono",
  "Email address": "Indirizzo e-mail",
  "Location address": "Indirizzo della posizione",
  "Email details": "Dettagli e-mail",
  "Add New": "Aggiungere nuova",
  Workspaces: Workspaces$7,
  Recent: Recent$7,
  Starred: Starred$7,
  Members: Members$7,
  "Due Date": "Scadenza",
  "Edit Labels": "Modifica etichette",
  Labels: Labels$7,
  "Create a new label": "Crea una nuova etichetta",
  Menu: Menu$7,
  "Archived Tasks": "Attività archiviate",
  "Archived Board Items": "Elementi del forum archiviati",
  "Change Background": "Cambia sfondo",
  "Change Workspace": "Cambia area di lavoro",
  "No task found!": "Nessuna attività trovata!",
  "No list found!": "Nessuna lista trovata!",
  Background: Background$7,
  Board: Board$7,
  Table: Table$7,
  Dashboard: Dashboard$7,
  "Time Logs": "Registri temporali",
  Projects: Projects$7,
  List: List$7,
  Move: Move$7,
  "This task is archived.": "Questa attività è archiviata.",
  "My Tasks": "I miei compiti",
  "Your Projects": "I tuoi progetti",
  "Workspace view": "Visualizzazione dell'area di lavoro",
  "Move Card": "Sposta carta",
  "Select a destination": "Seleziona una destinazione",
  Project: Project$7,
  Description: Description$7,
  Checklist: Checklist$7,
  "Add a new item": "Aggiungi un nuovo elemento",
  Attachments: Attachments$7,
  "Remove Cover": "Rimuovere la copertura",
  Comments: Comments$7,
  "Write a comment...": "Scrivi un commento...",
  "Move Task": "Sposta attività",
  Open: Open$7,
  Assignees: Assignees$7,
  Assignee: Assignee$7,
  STOP: STOP$7,
  START: START$7,
  Attachment: Attachment$7,
  Archive: Archive$7,
  "Revert Back": "Ritornare",
  "Time Count": "Conteggio del tempo",
  "Recently Viewed": "visualizzato recentemente",
  Favorites: Favorites$7,
  "Workspace Tasks": "Attività dell'area di lavoro",
  "Team Members": "Membri della squadra",
  "My Workspaces": "I miei spazi di lavoro",
  "Find tasks or projects": "Trova attività o progetti",
  Report: Report$7,
  Calendar: Calendar$7,
  "Change Task Visibility": "Modifica la visibilità delle attività",
  "Delete Project": "Elimina progetto",
  "Add a task": "Aggiungi un'attività",
  "Move Left": "Muovere a sinistra",
  "Move Right": "Vai a destra",
  "Search labels": "Cerca etichette",
  "Project name": "Nome del progetto",
  "Project Details": "Dettagli del progetto",
  Workspace: Workspace$7,
  "No workspace found": "Nessuna area di lavoro trovata",
  optional: optional$7,
  "Workspace name": "Nome dell'area di lavoro",
  "Workspace Type": "Tipo di area di lavoro",
  Website: Website$7,
  "Workspace Description": "Descrizione dell'area di lavoro",
  "Invite Workspace members": "Invita membri di Workspace",
  Member: Member$7,
  "Created At": "Creato a",
  Action: Action$7,
  "Invite Workspace": "Invita area di lavoro",
  "Search User": "Cerca utente",
  "Enter a title for this task": "Inserisci un titolo per questa attività",
  "Add task": "Aggiungi attività",
  "Add a new list": "Aggiungi un nuovo elenco",
  light: light$7,
  dark: dark$7,
  Login: Login$7
};
const __vite_glob_1_5 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Account: Account$7,
  Action: Action$7,
  Address: Address$7,
  Admin: Admin$7,
  Archive: Archive$7,
  Assignee: Assignee$7,
  Assignees: Assignees$7,
  Attachment: Attachment$7,
  Attachments: Attachments$7,
  Background: Background$7,
  Board: Board$7,
  Calendar: Calendar$7,
  Cancel: Cancel$7,
  Checklist: Checklist$7,
  Comments: Comments$7,
  Create: Create$7,
  Created: Created$7,
  Dashboard: Dashboard$7,
  Days: Days$7,
  Delete: Delete$7,
  Description: Description$7,
  Details: Details$7,
  Email: Email$7,
  Favicon: Favicon$7,
  Favorites: Favorites$7,
  Filter: Filter$7,
  Global: Global$7,
  Hour: Hour$7,
  Hours: Hours$7,
  ID: ID$7,
  Labels: Labels$7,
  Languages: Languages$7,
  List: List$7,
  Location: Location$7,
  Login: Login$7,
  Logo: Logo$7,
  Logout: Logout$7,
  Member: Member$7,
  Members: Members$7,
  Menu: Menu$7,
  Minute: Minute$7,
  Minutes: Minutes$7,
  Move: Move$7,
  Name: Name$7,
  Next: Next$7,
  Open: Open$7,
  Password: Password$7,
  Phone: Phone$7,
  Photo: Photo$7,
  Previous: Previous$7,
  Priority: Priority$7,
  Project: Project$7,
  Projects: Projects$7,
  Recent: Recent$7,
  Report: Report$7,
  Reset: Reset$7,
  Role: Role$7,
  START: START$7,
  STOP: STOP$7,
  Save: Save$7,
  Search: Search$7,
  Settings: Settings$7,
  Slug: Slug$7,
  Starred: Starred$7,
  Submit: Submit$7,
  Table: Table$7,
  Title: Title$7,
  Types: Types$7,
  Update: Update$7,
  Updated: Updated$7,
  Users: Users$7,
  Website: Website$7,
  Workspace: Workspace$7,
  Workspaces: Workspaces$7,
  dark: dark$7,
  default: it,
  light: light$7,
  optional: optional$7
}, Symbol.toStringTag, { value: "Module" }));
const Logout$6 = "Uitloggen";
const Logo$6 = "Logo";
const Users$6 = "Gebruikers";
const Settings$6 = "Instellingen";
const Global$6 = "Globaal";
const Types$6 = "Soorten";
const Filter$6 = "Filter";
const Search$6 = "Zoekopdracht";
const Reset$6 = "Opnieuw instellen";
const Name$6 = "Naam";
const Email$6 = "E-mail";
const ID$6 = "ID kaart";
const Phone$6 = "Telefoon";
const Address$6 = "Adres";
const Password$6 = "Wachtwoord";
const Role$6 = "Rol";
const Photo$6 = "Foto";
const Admin$6 = "beheerder";
const Days$6 = "Dagen";
const Hours$6 = "Uur";
const Hour$6 = "Uur";
const Minutes$6 = "Minuten";
const Minute$6 = "Minuut";
const Priority$6 = "Prioriteit";
const Updated$6 = "Bijgewerkt";
const Created$6 = "Gemaakt";
const Save$6 = "Redden";
const Title$6 = "Titel";
const Details$6 = "Details";
const Submit$6 = "Indienen";
const Cancel$6 = "Annuleren";
const Delete$6 = "Verwijderen";
const Update$6 = "Update";
const Create$6 = "Creëren";
const Languages$6 = "Talen";
const Favicon$6 = "Favicon";
const Account$6 = "Rekening";
const Next$6 = "Volgende";
const Previous$6 = "Vorig";
const Slug$6 = "Naaktslak";
const Location$6 = "Plaats";
const Workspaces$6 = "Werkruimtes";
const Recent$6 = "Recent";
const Starred$6 = "Met ster";
const Members$6 = "Leden";
const Labels$6 = "Etiketten";
const Menu$6 = "Menu";
const Background$6 = "Achtergrond";
const Board$6 = "Bord";
const Table$6 = "Tafel";
const Dashboard$6 = "Dashboard";
const Projects$6 = "Projecten";
const List$6 = "Lijst";
const Move$6 = "Beweging";
const Project$6 = "Project";
const Description$6 = "Beschrijving";
const Checklist$6 = "Controlelijst";
const Attachments$6 = "Bijlagen";
const Comments$6 = "Opmerkingen";
const Open$6 = "Open";
const Assignees$6 = "Ontvangers";
const Assignee$6 = "Cessionaris";
const STOP$6 = "STOP";
const START$6 = "BEGIN";
const Attachment$6 = "Bijlage";
const Archive$6 = "Archief";
const Favorites$6 = "Favorieten";
const Report$6 = "Rapport";
const Calendar$6 = "Kalender";
const Workspace$6 = "Werkruimte";
const optional$6 = "optioneel";
const Website$6 = "Website";
const Member$6 = "Lid";
const Action$6 = "Actie";
const light$6 = "licht";
const dark$6 = "donker";
const Login$6 = "Log in";
const nl = {
  "Edit Profile": "Bewerk profiel",
  Logout: Logout$6,
  Logo: Logo$6,
  "Logo White": "Logo Wit",
  Users: Users$6,
  Settings: Settings$6,
  Global: Global$6,
  "Global Settings": "Algemene instellingen",
  Types: Types$6,
  "Email Templates": "E-mailsjablonen",
  "SMTP Mail": "SMTP-mail",
  Filter: Filter$6,
  "Filter by role": "Filter op rol",
  "Search...": "Zoekopdracht...",
  Search: Search$6,
  Reset: Reset$6,
  Name: Name$6,
  Email: Email$6,
  ID: ID$6,
  Phone: Phone$6,
  "Create User": "Gebruiker aanmaken",
  "First Name": "Voornaam",
  "First name": "Voornaam",
  "Last Name": "Achternaam",
  "Last name": "Achternaam",
  Address: Address$6,
  Password: Password$6,
  Role: Role$6,
  Photo: Photo$6,
  Admin: Admin$6,
  Days: Days$6,
  Hours: Hours$6,
  Hour: Hour$6,
  Minutes: Minutes$6,
  Minute: Minute$6,
  Priority: Priority$6,
  "Date": "Datum",
  Updated: Updated$6,
  "Assigned to": "Toegewezen aan",
  Created: Created$6,
  Save: Save$6,
  Title: Title$6,
  "Select a color": "Selecteer een kleur",
  Details: Details$6,
  Submit: Submit$6,
  Cancel: Cancel$6,
  Delete: Delete$6,
  Update: Update$6,
  Create: Create$6,
  "Manage Users": "Gebruikers beheren",
  "User Roles": "Gebruikersrollen",
  "Delete User": "Verwijder gebruiker",
  "Update User": "Gebruiker bijwerken",
  "Are you sure you want to delete this user?": "Weet u zeker dat u deze gebruiker wilt verwijderen?",
  "App Name": "Applicatie naam",
  Languages: Languages$6,
  Favicon: Favicon$6,
  Account: Account$6,
  "Default Language": "Standaard taal",
  "Email Notifications": "E-mail notificaties",
  "Adding user to Workspace": "Gebruiker toevoegen aan Workspace",
  "Assign to a task": "Toewijzen aan een taak",
  "Task update": "Taakupdate",
  Next: Next$6,
  Previous: Previous$6,
  "Project update": "Projectupdate",
  "New comment": "Nieuwe reactie",
  "Create a new user": "Maak een nieuwe gebruiker aan",
  "Create a New Role": "Maak een nieuwe rol",
  "Cron Job Instruction": "Cron-jobinstructie",
  Slug: Slug$6,
  "Create Project": "Project maken",
  "Create Workspace": "Werkruimte creëren",
  "Create New": "Maak nieuw",
  "Custom CSS": "Aangepaste CSS",
  "Email Template": "Email sjabloon",
  "Email Html": "E-mail-html",
  "Update Template": "Sjabloon bijwerken",
  "SMTP Host": "SMTP-host",
  "SMTP Port": "SMTP-poort",
  "SMTP Username": "SMTP-gebruikersnaam",
  "SMTP Password": "SMTP-wachtwoord",
  "Mail Encryption": "E-mailcodering",
  "From Address": "Van Adres",
  "From Name": "Van naam",
  Location: Location$6,
  "Phone number": "Telefoonnummer",
  "Email address": "E-mailadres",
  "Location address": "Locatie adres",
  "Email details": "E-mailgegevens",
  "Add New": "Nieuw toevoegen",
  Workspaces: Workspaces$6,
  Recent: Recent$6,
  Starred: Starred$6,
  Members: Members$6,
  "Due Date": "Deadline",
  "Edit Labels": "Etiketten bewerken",
  Labels: Labels$6,
  "Create a new label": "Maak een nieuw etiket",
  Menu: Menu$6,
  "Archived Tasks": "Gearchiveerde taken",
  "Archived Board Items": "Gearchiveerde borditems",
  "Change Background": "Verander de achtergrond",
  "Change Workspace": "Wijzig de werkruimte",
  "No task found!": "Geen taak gevonden!",
  "No list found!": "Geen lijst gevonden!",
  Background: Background$6,
  Board: Board$6,
  Table: Table$6,
  Dashboard: Dashboard$6,
  "Time Logs": "Tijdlogboeken",
  Projects: Projects$6,
  List: List$6,
  Move: Move$6,
  "This task is archived.": "Deze taak is gearchiveerd.",
  "My Tasks": "Mijn taken",
  "Your Projects": "Jouw projecten",
  "Workspace view": "Werkruimteweergave",
  "Move Card": "Kaart verplaatsen",
  "Select a destination": "Kies een bestemming",
  Project: Project$6,
  Description: Description$6,
  Checklist: Checklist$6,
  "Add a new item": "Voeg een nieuw artikel toe",
  Attachments: Attachments$6,
  "Remove Cover": "Verwijder de kap",
  Comments: Comments$6,
  "Write a comment...": "Schrijf een reactie...",
  "Move Task": "Verplaats taak",
  Open: Open$6,
  Assignees: Assignees$6,
  Assignee: Assignee$6,
  STOP: STOP$6,
  START: START$6,
  Attachment: Attachment$6,
  Archive: Archive$6,
  "Revert Back": "Keer terug",
  "Time Count": "Tijdtelling",
  "Recently Viewed": "Recent bekeken",
  Favorites: Favorites$6,
  "Workspace Tasks": "Taken in de werkruimte",
  "Team Members": "Leden van het team",
  "My Workspaces": "Mijn werkruimten",
  "Find tasks or projects": "Zoek taken of projecten",
  Report: Report$6,
  Calendar: Calendar$6,
  "Change Task Visibility": "Wijzig de zichtbaarheid van taken",
  "Delete Project": "Project verwijderen",
  "Add a task": "Voeg een taak toe",
  "Move Left": "Ga naar links",
  "Move Right": "Ga naar rechts",
  "Search labels": "Zoek labels",
  "Project name": "Naam van het project",
  "Project Details": "Project details",
  Workspace: Workspace$6,
  "No workspace found": "Geen werkruimte gevonden",
  optional: optional$6,
  "Workspace name": "Naam van de werkruimte",
  "Workspace Type": "Type werkruimte",
  Website: Website$6,
  "Workspace Description": "Beschrijving van de werkruimte",
  "Invite Workspace members": "Nodig Workspace-leden uit",
  Member: Member$6,
  "Created At": "Gemaakt bij",
  Action: Action$6,
  "Invite Workspace": "Nodig Werkruimte uit",
  "Search User": "Zoek gebruiker",
  "Enter a title for this task": "Voer een titel in voor deze taak",
  "Add task": "Voeg taak toe",
  "Add a new list": "Voeg een nieuwe lijst toe",
  light: light$6,
  dark: dark$6,
  Login: Login$6
};
const __vite_glob_1_6 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Account: Account$6,
  Action: Action$6,
  Address: Address$6,
  Admin: Admin$6,
  Archive: Archive$6,
  Assignee: Assignee$6,
  Assignees: Assignees$6,
  Attachment: Attachment$6,
  Attachments: Attachments$6,
  Background: Background$6,
  Board: Board$6,
  Calendar: Calendar$6,
  Cancel: Cancel$6,
  Checklist: Checklist$6,
  Comments: Comments$6,
  Create: Create$6,
  Created: Created$6,
  Dashboard: Dashboard$6,
  Days: Days$6,
  Delete: Delete$6,
  Description: Description$6,
  Details: Details$6,
  Email: Email$6,
  Favicon: Favicon$6,
  Favorites: Favorites$6,
  Filter: Filter$6,
  Global: Global$6,
  Hour: Hour$6,
  Hours: Hours$6,
  ID: ID$6,
  Labels: Labels$6,
  Languages: Languages$6,
  List: List$6,
  Location: Location$6,
  Login: Login$6,
  Logo: Logo$6,
  Logout: Logout$6,
  Member: Member$6,
  Members: Members$6,
  Menu: Menu$6,
  Minute: Minute$6,
  Minutes: Minutes$6,
  Move: Move$6,
  Name: Name$6,
  Next: Next$6,
  Open: Open$6,
  Password: Password$6,
  Phone: Phone$6,
  Photo: Photo$6,
  Previous: Previous$6,
  Priority: Priority$6,
  Project: Project$6,
  Projects: Projects$6,
  Recent: Recent$6,
  Report: Report$6,
  Reset: Reset$6,
  Role: Role$6,
  START: START$6,
  STOP: STOP$6,
  Save: Save$6,
  Search: Search$6,
  Settings: Settings$6,
  Slug: Slug$6,
  Starred: Starred$6,
  Submit: Submit$6,
  Table: Table$6,
  Title: Title$6,
  Types: Types$6,
  Update: Update$6,
  Updated: Updated$6,
  Users: Users$6,
  Website: Website$6,
  Workspace: Workspace$6,
  Workspaces: Workspaces$6,
  dark: dark$6,
  default: nl,
  light: light$6,
  optional: optional$6
}, Symbol.toStringTag, { value: "Module" }));
const php_en = {
  "auth.failed": "These credentials do not match our records.",
  "auth.password": "The provided password is incorrect.",
  "auth.throttle": "Too many login attempts. Please try again in :seconds seconds.",
  "pagination.previous": "&laquo; Previous",
  "pagination.next": "Next &raquo;",
  "passwords.reset": "Your password has been reset.",
  "passwords.sent": "We have emailed your password reset link.",
  "passwords.throttled": "Please wait before retrying.",
  "passwords.token": "This password reset token is invalid.",
  "passwords.user": "We can't find a user with that email address.",
  "validation.accepted": "The :attribute field must be accepted.",
  "validation.accepted_if": "The :attribute field must be accepted when :other is :value.",
  "validation.active_url": "The :attribute field must be a valid URL.",
  "validation.after": "The :attribute field must be a date after :date.",
  "validation.after_or_equal": "The :attribute field must be a date after or equal to :date.",
  "validation.alpha": "The :attribute field must only contain letters.",
  "validation.alpha_dash": "The :attribute field must only contain letters, numbers, dashes, and underscores.",
  "validation.alpha_num": "The :attribute field must only contain letters and numbers.",
  "validation.array": "The :attribute field must be an array.",
  "validation.ascii": "The :attribute field must only contain single-byte alphanumeric characters and symbols.",
  "validation.before": "The :attribute field must be a date before :date.",
  "validation.before_or_equal": "The :attribute field must be a date before or equal to :date.",
  "validation.between.array": "The :attribute field must have between :min and :max items.",
  "validation.between.file": "The :attribute field must be between :min and :max kilobytes.",
  "validation.between.numeric": "The :attribute field must be between :min and :max.",
  "validation.between.string": "The :attribute field must be between :min and :max characters.",
  "validation.boolean": "The :attribute field must be true or false.",
  "validation.can": "The :attribute field contains an unauthorized value.",
  "validation.confirmed": "The :attribute field confirmation does not match.",
  "validation.current_password": "The password is incorrect.",
  "validation.date": "The :attribute field must be a valid date.",
  "validation.date_equals": "The :attribute field must be a date equal to :date.",
  "validation.date_format": "The :attribute field must match the format :format.",
  "validation.decimal": "The :attribute field must have :decimal decimal places.",
  "validation.declined": "The :attribute field must be declined.",
  "validation.declined_if": "The :attribute field must be declined when :other is :value.",
  "validation.different": "The :attribute field and :other must be different.",
  "validation.digits": "The :attribute field must be :digits digits.",
  "validation.digits_between": "The :attribute field must be between :min and :max digits.",
  "validation.dimensions": "The :attribute field has invalid image dimensions.",
  "validation.distinct": "The :attribute field has a duplicate value.",
  "validation.doesnt_end_with": "The :attribute field must not end with one of the following: :values.",
  "validation.doesnt_start_with": "The :attribute field must not start with one of the following: :values.",
  "validation.email": "The :attribute field must be a valid email address.",
  "validation.ends_with": "The :attribute field must end with one of the following: :values.",
  "validation.enum": "The selected :attribute is invalid.",
  "validation.exists": "The selected :attribute is invalid.",
  "validation.extensions": "The :attribute field must have one of the following extensions: :values.",
  "validation.file": "The :attribute field must be a file.",
  "validation.filled": "The :attribute field must have a value.",
  "validation.gt.array": "The :attribute field must have more than :value items.",
  "validation.gt.file": "The :attribute field must be greater than :value kilobytes.",
  "validation.gt.numeric": "The :attribute field must be greater than :value.",
  "validation.gt.string": "The :attribute field must be greater than :value characters.",
  "validation.gte.array": "The :attribute field must have :value items or more.",
  "validation.gte.file": "The :attribute field must be greater than or equal to :value kilobytes.",
  "validation.gte.numeric": "The :attribute field must be greater than or equal to :value.",
  "validation.gte.string": "The :attribute field must be greater than or equal to :value characters.",
  "validation.hex_color": "The :attribute field must be a valid hexadecimal color.",
  "validation.image": "The :attribute field must be an image.",
  "validation.in": "The selected :attribute is invalid.",
  "validation.in_array": "The :attribute field must exist in :other.",
  "validation.integer": "The :attribute field must be an integer.",
  "validation.ip": "The :attribute field must be a valid IP address.",
  "validation.ipv4": "The :attribute field must be a valid IPv4 address.",
  "validation.ipv6": "The :attribute field must be a valid IPv6 address.",
  "validation.json": "The :attribute field must be a valid JSON string.",
  "validation.lowercase": "The :attribute field must be lowercase.",
  "validation.lt.array": "The :attribute field must have less than :value items.",
  "validation.lt.file": "The :attribute field must be less than :value kilobytes.",
  "validation.lt.numeric": "The :attribute field must be less than :value.",
  "validation.lt.string": "The :attribute field must be less than :value characters.",
  "validation.lte.array": "The :attribute field must not have more than :value items.",
  "validation.lte.file": "The :attribute field must be less than or equal to :value kilobytes.",
  "validation.lte.numeric": "The :attribute field must be less than or equal to :value.",
  "validation.lte.string": "The :attribute field must be less than or equal to :value characters.",
  "validation.mac_address": "The :attribute field must be a valid MAC address.",
  "validation.max.array": "The :attribute field must not have more than :max items.",
  "validation.max.file": "The :attribute field must not be greater than :max kilobytes.",
  "validation.max.numeric": "The :attribute field must not be greater than :max.",
  "validation.max.string": "The :attribute field must not be greater than :max characters.",
  "validation.max_digits": "The :attribute field must not have more than :max digits.",
  "validation.mimes": "The :attribute field must be a file of type: :values.",
  "validation.mimetypes": "The :attribute field must be a file of type: :values.",
  "validation.min.array": "The :attribute field must have at least :min items.",
  "validation.min.file": "The :attribute field must be at least :min kilobytes.",
  "validation.min.numeric": "The :attribute field must be at least :min.",
  "validation.min.string": "The :attribute field must be at least :min characters.",
  "validation.min_digits": "The :attribute field must have at least :min digits.",
  "validation.missing": "The :attribute field must be missing.",
  "validation.missing_if": "The :attribute field must be missing when :other is :value.",
  "validation.missing_unless": "The :attribute field must be missing unless :other is :value.",
  "validation.missing_with": "The :attribute field must be missing when :values is present.",
  "validation.missing_with_all": "The :attribute field must be missing when :values are present.",
  "validation.multiple_of": "The :attribute field must be a multiple of :value.",
  "validation.not_in": "The selected :attribute is invalid.",
  "validation.not_regex": "The :attribute field format is invalid.",
  "validation.numeric": "The :attribute field must be a number.",
  "validation.password.letters": "The :attribute field must contain at least one letter.",
  "validation.password.mixed": "The :attribute field must contain at least one uppercase and one lowercase letter.",
  "validation.password.numbers": "The :attribute field must contain at least one number.",
  "validation.password.symbols": "The :attribute field must contain at least one symbol.",
  "validation.password.uncompromised": "The given :attribute has appeared in a data leak. Please choose a different :attribute.",
  "validation.present": "The :attribute field must be present.",
  "validation.present_if": "The :attribute field must be present when :other is :value.",
  "validation.present_unless": "The :attribute field must be present unless :other is :value.",
  "validation.present_with": "The :attribute field must be present when :values is present.",
  "validation.present_with_all": "The :attribute field must be present when :values are present.",
  "validation.prohibited": "The :attribute field is prohibited.",
  "validation.prohibited_if": "The :attribute field is prohibited when :other is :value.",
  "validation.prohibited_unless": "The :attribute field is prohibited unless :other is in :values.",
  "validation.prohibits": "The :attribute field prohibits :other from being present.",
  "validation.regex": "The :attribute field format is invalid.",
  "validation.required": "The :attribute field is required.",
  "validation.required_array_keys": "The :attribute field must contain entries for: :values.",
  "validation.required_if": "The :attribute field is required when :other is :value.",
  "validation.required_if_accepted": "The :attribute field is required when :other is accepted.",
  "validation.required_unless": "The :attribute field is required unless :other is in :values.",
  "validation.required_with": "The :attribute field is required when :values is present.",
  "validation.required_with_all": "The :attribute field is required when :values are present.",
  "validation.required_without": "The :attribute field is required when :values is not present.",
  "validation.required_without_all": "The :attribute field is required when none of :values are present.",
  "validation.same": "The :attribute field must match :other.",
  "validation.size.array": "The :attribute field must contain :size items.",
  "validation.size.file": "The :attribute field must be :size kilobytes.",
  "validation.size.numeric": "The :attribute field must be :size.",
  "validation.size.string": "The :attribute field must be :size characters.",
  "validation.starts_with": "The :attribute field must start with one of the following: :values.",
  "validation.string": "The :attribute field must be a string.",
  "validation.timezone": "The :attribute field must be a valid timezone.",
  "validation.unique": "The :attribute has already been taken.",
  "validation.uploaded": "The :attribute failed to upload.",
  "validation.uppercase": "The :attribute field must be uppercase.",
  "validation.url": "The :attribute field must be a valid URL.",
  "validation.ulid": "The :attribute field must be a valid ULID.",
  "validation.uuid": "The :attribute field must be a valid UUID.",
  "validation.custom.attribute-name.rule-name": "custom-message"
};
const __vite_glob_1_7 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: php_en
}, Symbol.toStringTag, { value: "Module" }));
const Logout$5 = "Sair";
const Logo$5 = "Logotipo";
const Users$5 = "Usuários";
const Settings$5 = "Configurações";
const Global$5 = "Global";
const Types$5 = "Tipos";
const Filter$5 = "Filtro";
const Search$5 = "Procurar";
const Reset$5 = "Reiniciar";
const Name$5 = "Nome";
const Email$5 = "E-mail";
const ID$5 = "EU IA";
const Phone$5 = "Telefone";
const Address$5 = "Endereço";
const Password$5 = "Senha";
const Role$5 = "Papel";
const Photo$5 = "foto";
const Admin$5 = "Administrador";
const Days$5 = "Dias";
const Hours$5 = "Horas";
const Hour$5 = "Hora";
const Minutes$5 = "Minutos";
const Minute$5 = "Minuto";
const Priority$5 = "Prioridade";
const Updated$5 = "Atualizada";
const Created$5 = "Criada";
const Save$5 = "Salvar";
const Title$5 = "Título";
const Details$5 = "Detalhes";
const Submit$5 = "Enviar";
const Cancel$5 = "Cancelar";
const Delete$5 = "Excluir";
const Update$5 = "Atualizar";
const Create$5 = "Criar";
const Languages$5 = "línguas";
const Favicon$5 = "Favicon";
const Account$5 = "Conta";
const Next$5 = "Próximo";
const Previous$5 = "Anterior";
const Slug$5 = "Lesma";
const Location$5 = "Localização";
const Workspaces$5 = "Espaços de trabalho";
const Recent$5 = "Recente";
const Starred$5 = "Estrelou";
const Members$5 = "Membros";
const Labels$5 = "Etiquetas";
const Menu$5 = "Cardápio";
const Background$5 = "Fundo";
const Board$5 = "Quadro";
const Table$5 = "Mesa";
const Dashboard$5 = "Painel";
const Projects$5 = "Projetos";
const List$5 = "Lista";
const Move$5 = "Mover";
const Project$5 = "Projeto";
const Description$5 = "Descrição";
const Checklist$5 = "Lista de controle";
const Attachments$5 = "Anexos";
const Comments$5 = "Comentários";
const Open$5 = "Abrir";
const Assignees$5 = "Cessionários";
const Assignee$5 = "Cessionário";
const STOP$5 = "PARAR";
const START$5 = "COMEÇAR";
const Attachment$5 = "Anexo";
const Archive$5 = "Arquivo";
const Favorites$5 = "Favoritos";
const Report$5 = "Relatório";
const Calendar$5 = "Calendário";
const Workspace$5 = "Área de trabalho";
const optional$5 = "opcional";
const Website$5 = "Local na rede Internet";
const Member$5 = "Membro";
const Action$5 = "Ação";
const light$5 = "luz";
const dark$5 = "escuro";
const Login$5 = "Conecte-se";
const pt = {
  "Edit Profile": "Editar Perfil",
  Logout: Logout$5,
  Logo: Logo$5,
  "Logo White": "Logotipo Branco",
  Users: Users$5,
  Settings: Settings$5,
  Global: Global$5,
  "Global Settings": "Configurações globais",
  Types: Types$5,
  "Email Templates": "Modelos de e-mail",
  "SMTP Mail": "Correio SMTP",
  Filter: Filter$5,
  "Filter by role": "Filtrar por função",
  "Search...": "Procurar...",
  Search: Search$5,
  Reset: Reset$5,
  Name: Name$5,
  Email: Email$5,
  ID: ID$5,
  Phone: Phone$5,
  "Create User": "Criar usuário",
  "First Name": "Primeiro nome",
  "First name": "Primeiro nome",
  "Last Name": "Sobrenome",
  "Last name": "Sobrenome",
  Address: Address$5,
  Password: Password$5,
  Role: Role$5,
  Photo: Photo$5,
  Admin: Admin$5,
  Days: Days$5,
  Hours: Hours$5,
  Hour: Hour$5,
  Minutes: Minutes$5,
  Minute: Minute$5,
  Priority: Priority$5,
  "Date": "Data",
  Updated: Updated$5,
  "Assigned to": "Atribuído a",
  Created: Created$5,
  Save: Save$5,
  Title: Title$5,
  "Select a color": "Selecione uma cor",
  Details: Details$5,
  Submit: Submit$5,
  Cancel: Cancel$5,
  Delete: Delete$5,
  Update: Update$5,
  Create: Create$5,
  "Manage Users": "Gerenciar usuários",
  "User Roles": "Funções do usuário",
  "Delete User": "Deletar usuário",
  "Update User": "Atualizar usuário",
  "Are you sure you want to delete this user?": "Tem certeza de que deseja excluir este usuário?",
  "App Name": "Nome do aplicativo",
  Languages: Languages$5,
  Favicon: Favicon$5,
  Account: Account$5,
  "Default Language": "Idioma padrão",
  "Email Notifications": "Notificações por e-mail",
  "Adding user to Workspace": "Adicionando usuário ao Workspace",
  "Assign to a task": "Atribuir a uma tarefa",
  "Task update": "Atualização de tarefa",
  Next: Next$5,
  Previous: Previous$5,
  "Project update": "Atualização do projeto",
  "New comment": "Novo comentário",
  "Create a new user": "Crie um novo usuário",
  "Create a New Role": "Crie uma nova função",
  "Cron Job Instruction": "Instrução do Cron Job",
  Slug: Slug$5,
  "Create Project": "Criar projeto",
  "Create Workspace": "Criar espaço de trabalho",
  "Create New": "Crie um novo",
  "Custom CSS": "CSS customizado",
  "Email Template": "Modelo de e-mail",
  "Email Html": "E-mail HTML",
  "Update Template": "Atualizar modelo",
  "SMTP Host": "Anfitrião SMTP",
  "SMTP Port": "Porta SMTP",
  "SMTP Username": "Nome de usuário SMTP",
  "SMTP Password": "Senha SMTP",
  "Mail Encryption": "Criptografia de correio",
  "From Address": "A partir do endereço",
  "From Name": "De nome",
  Location: Location$5,
  "Phone number": "Número de telefone",
  "Email address": "Endereço de email",
  "Location address": "Endereço de localização",
  "Email details": "Detalhes do e-mail",
  "Add New": "Adicionar novo",
  Workspaces: Workspaces$5,
  Recent: Recent$5,
  Starred: Starred$5,
  Members: Members$5,
  "Due Date": "Data de vencimento",
  "Edit Labels": "Editar rótulos",
  Labels: Labels$5,
  "Create a new label": "Crie um novo rótulo",
  Menu: Menu$5,
  "Archived Tasks": "Tarefas Arquivadas",
  "Archived Board Items": "Itens arquivados do quadro",
  "Change Background": "Mude o fundo",
  "Change Workspace": "Alterar espaço de trabalho",
  "No task found!": "Nenhuma tarefa encontrada!",
  "No list found!": "Nenhuma lista encontrada!",
  Background: Background$5,
  Board: Board$5,
  Table: Table$5,
  Dashboard: Dashboard$5,
  "Time Logs": "Registros de tempo",
  Projects: Projects$5,
  List: List$5,
  Move: Move$5,
  "This task is archived.": "Esta tarefa está arquivada.",
  "My Tasks": "Minhas tarefas",
  "Your Projects": "Seus projetos",
  "Workspace view": "Visualização do espaço de trabalho",
  "Move Card": "Mover cartão",
  "Select a destination": "Selecione um destino",
  Project: Project$5,
  Description: Description$5,
  Checklist: Checklist$5,
  "Add a new item": "Adicionar um novo item",
  Attachments: Attachments$5,
  "Remove Cover": "Remover capa",
  Comments: Comments$5,
  "Write a comment...": "Escreva um comentário...",
  "Move Task": "Mover tarefa",
  Open: Open$5,
  Assignees: Assignees$5,
  Assignee: Assignee$5,
  STOP: STOP$5,
  START: START$5,
  Attachment: Attachment$5,
  Archive: Archive$5,
  "Revert Back": "Reverter",
  "Time Count": "Contagem de tempo",
  "Recently Viewed": "Visualizado recentemente",
  Favorites: Favorites$5,
  "Workspace Tasks": "Tarefas do espaço de trabalho",
  "Team Members": "Membros do time",
  "My Workspaces": "Meus espaços de trabalho",
  "Find tasks or projects": "Encontre tarefas ou projetos",
  Report: Report$5,
  Calendar: Calendar$5,
  "Change Task Visibility": "Alterar a visibilidade da tarefa",
  "Delete Project": "Excluir projeto",
  "Add a task": "Adicionar uma tarefa",
  "Move Left": "Mova para a esquerda",
  "Move Right": "Mover para a direita",
  "Search labels": "Pesquisar rótulos",
  "Project name": "Nome do Projeto",
  "Project Details": "Detalhes do Projeto",
  Workspace: Workspace$5,
  "No workspace found": "Nenhum espaço de trabalho encontrado",
  optional: optional$5,
  "Workspace name": "Nome do espaço de trabalho",
  "Workspace Type": "Tipo de espaço de trabalho",
  Website: Website$5,
  "Workspace Description": "Descrição do espaço de trabalho",
  "Invite Workspace members": "Convidar membros do Workspace",
  Member: Member$5,
  "Created At": "Criado em",
  Action: Action$5,
  "Invite Workspace": "Convidar espaço de trabalho",
  "Search User": "Pesquisar usuário",
  "Enter a title for this task": "Insira um título para esta tarefa",
  "Add task": "Adicionar tarefa",
  "Add a new list": "Adicionar uma nova lista",
  light: light$5,
  dark: dark$5,
  Login: Login$5
};
const __vite_glob_1_8 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Account: Account$5,
  Action: Action$5,
  Address: Address$5,
  Admin: Admin$5,
  Archive: Archive$5,
  Assignee: Assignee$5,
  Assignees: Assignees$5,
  Attachment: Attachment$5,
  Attachments: Attachments$5,
  Background: Background$5,
  Board: Board$5,
  Calendar: Calendar$5,
  Cancel: Cancel$5,
  Checklist: Checklist$5,
  Comments: Comments$5,
  Create: Create$5,
  Created: Created$5,
  Dashboard: Dashboard$5,
  Days: Days$5,
  Delete: Delete$5,
  Description: Description$5,
  Details: Details$5,
  Email: Email$5,
  Favicon: Favicon$5,
  Favorites: Favorites$5,
  Filter: Filter$5,
  Global: Global$5,
  Hour: Hour$5,
  Hours: Hours$5,
  ID: ID$5,
  Labels: Labels$5,
  Languages: Languages$5,
  List: List$5,
  Location: Location$5,
  Login: Login$5,
  Logo: Logo$5,
  Logout: Logout$5,
  Member: Member$5,
  Members: Members$5,
  Menu: Menu$5,
  Minute: Minute$5,
  Minutes: Minutes$5,
  Move: Move$5,
  Name: Name$5,
  Next: Next$5,
  Open: Open$5,
  Password: Password$5,
  Phone: Phone$5,
  Photo: Photo$5,
  Previous: Previous$5,
  Priority: Priority$5,
  Project: Project$5,
  Projects: Projects$5,
  Recent: Recent$5,
  Report: Report$5,
  Reset: Reset$5,
  Role: Role$5,
  START: START$5,
  STOP: STOP$5,
  Save: Save$5,
  Search: Search$5,
  Settings: Settings$5,
  Slug: Slug$5,
  Starred: Starred$5,
  Submit: Submit$5,
  Table: Table$5,
  Title: Title$5,
  Types: Types$5,
  Update: Update$5,
  Updated: Updated$5,
  Users: Users$5,
  Website: Website$5,
  Workspace: Workspace$5,
  Workspaces: Workspaces$5,
  dark: dark$5,
  default: pt,
  light: light$5,
  optional: optional$5
}, Symbol.toStringTag, { value: "Module" }));
const Logout$4 = "Deconectare";
const Logo$4 = "Siglă";
const Users$4 = "Utilizatori";
const Settings$4 = "Setări";
const Global$4 = "Global";
const Types$4 = "Tipuri";
const Filter$4 = "Filtru";
const Search$4 = "Căutare";
const Reset$4 = "Resetați";
const Name$4 = "Nume";
const Email$4 = "E-mail";
const ID$4 = "ID";
const Phone$4 = "Telefon";
const Address$4 = "Abordare";
const Password$4 = "Parola";
const Role$4 = "Rol";
const Photo$4 = "Fotografie";
const Admin$4 = "Admin";
const Days$4 = "Zile";
const Hours$4 = "Ore";
const Hour$4 = "Ora";
const Minutes$4 = "Minute";
const Minute$4 = "Minut";
const Priority$4 = "Prioritate";
const Updated$4 = "Actualizat";
const Created$4 = "Creată";
const Save$4 = "Salvați";
const Title$4 = "Titlu";
const Details$4 = "Detalii";
const Submit$4 = "Trimite";
const Cancel$4 = "Anulare";
const Delete$4 = "Șterge";
const Update$4 = "Actualizați";
const Create$4 = "Crea";
const Languages$4 = "Limbi";
const Favicon$4 = "Favicon";
const Account$4 = "Cont";
const Next$4 = "Următorul";
const Previous$4 = "Anterior";
const Slug$4 = "Melc";
const Location$4 = "Locație";
const Workspaces$4 = "Spații de lucru";
const Recent$4 = "Recent";
const Starred$4 = "Cu stea";
const Members$4 = "Membrii";
const Labels$4 = "Etichete";
const Menu$4 = "Meniul";
const Background$4 = "fundal";
const Board$4 = "Bord";
const Table$4 = "Masa";
const Dashboard$4 = "Bord";
const Projects$4 = "Proiecte";
const List$4 = "Listă";
const Move$4 = "Mișcare";
const Project$4 = "Proiect";
const Description$4 = "Descriere";
const Checklist$4 = "Lista de verificare";
const Attachments$4 = "Atasamente";
const Comments$4 = "Comentarii";
const Open$4 = "Deschis";
const Assignees$4 = "Cesionari";
const Assignee$4 = "Cesionar";
const STOP$4 = "STOP";
const START$4 = "START";
const Attachment$4 = "Atașament";
const Archive$4 = "Arhiva";
const Favorites$4 = "Favorite";
const Report$4 = "Raport";
const Calendar$4 = "Calendar";
const Workspace$4 = "Spațiul de lucru";
const optional$4 = "opțional";
const Website$4 = "Site-ul web";
const Member$4 = "Membru";
const Action$4 = "Acțiune";
const light$4 = "ușoară";
const dark$4 = "întuneric";
const Login$4 = "Log in";
const ro = {
  "Edit Profile": "Editează profilul",
  Logout: Logout$4,
  Logo: Logo$4,
  "Logo White": "Logo Alb",
  Users: Users$4,
  Settings: Settings$4,
  Global: Global$4,
  "Global Settings": "Setări globale",
  Types: Types$4,
  "Email Templates": "Șabloane de e-mail",
  "SMTP Mail": "Mail SMTP",
  Filter: Filter$4,
  "Filter by role": "Filtrați după rol",
  "Search...": "Căutare...",
  Search: Search$4,
  Reset: Reset$4,
  Name: Name$4,
  Email: Email$4,
  ID: ID$4,
  Phone: Phone$4,
  "Create User": "Creaza utilizator",
  "First Name": "Nume",
  "First name": "Nume",
  "Last Name": "Nume",
  "Last name": "Nume",
  Address: Address$4,
  Password: Password$4,
  Role: Role$4,
  Photo: Photo$4,
  Admin: Admin$4,
  Days: Days$4,
  Hours: Hours$4,
  Hour: Hour$4,
  Minutes: Minutes$4,
  Minute: Minute$4,
  Priority: Priority$4,
  "Date": "Data",
  Updated: Updated$4,
  "Assigned to": "Atribuit",
  Created: Created$4,
  Save: Save$4,
  Title: Title$4,
  "Select a color": "Selectați o culoare",
  Details: Details$4,
  Submit: Submit$4,
  Cancel: Cancel$4,
  Delete: Delete$4,
  Update: Update$4,
  Create: Create$4,
  "Manage Users": "Gestionare Utilizatori",
  "User Roles": "Roluri de utilizator",
  "Delete User": "Ștergeți utilizatorul",
  "Update User": "Actualizați utilizatorul",
  "Are you sure you want to delete this user?": "Sigur doriți să ștergeți acest utilizator?",
  "App Name": "Numele aplicatiei",
  Languages: Languages$4,
  Favicon: Favicon$4,
  Account: Account$4,
  "Default Language": "Limba implicita",
  "Email Notifications": "notificări prin email",
  "Adding user to Workspace": "Adăugarea utilizatorului la Workspace",
  "Assign to a task": "Atribuiți unei sarcini",
  "Task update": "Actualizare sarcini",
  Next: Next$4,
  Previous: Previous$4,
  "Project update": "Actualizare proiect",
  "New comment": "Comentariu nou",
  "Create a new user": "Creați un utilizator nou",
  "Create a New Role": "Creați un rol nou",
  "Cron Job Instruction": "Instrucțiuni de muncă Cron",
  Slug: Slug$4,
  "Create Project": "Creați proiect",
  "Create Workspace": "Creați spațiu de lucru",
  "Create New": "Creaza nou",
  "Custom CSS": "CSS personalizat",
  "Email Template": "Șablon de e-mail",
  "Email Html": "E-mail HTML",
  "Update Template": "Actualizați șablonul",
  "SMTP Host": "Gazdă SMTP",
  "SMTP Port": "Port SMTP",
  "SMTP Username": "Nume de utilizator SMTP",
  "SMTP Password": "Parola SMTP",
  "Mail Encryption": "Criptare e-mail",
  "From Address": "De la Adresă",
  "From Name": "De la Nume",
  Location: Location$4,
  "Phone number": "Număr de telefon",
  "Email address": "Adresa de e-mail",
  "Location address": "Adresa locației",
  "Email details": "Detalii de e-mail",
  "Add New": "Adăuga nou",
  Workspaces: Workspaces$4,
  Recent: Recent$4,
  Starred: Starred$4,
  Members: Members$4,
  "Due Date": "Data scadenței",
  "Edit Labels": "Editați etichete",
  Labels: Labels$4,
  "Create a new label": "Creați o nouă etichetă",
  Menu: Menu$4,
  "Archived Tasks": "Sarcini arhivate",
  "Archived Board Items": "Articole arhivate de bord",
  "Change Background": "Schimba fundalul",
  "Change Workspace": "Schimbați spațiul de lucru",
  "No task found!": "Nu a fost găsită nicio sarcină!",
  "No list found!": "Nu a fost găsită nicio listă!",
  Background: Background$4,
  Board: Board$4,
  Table: Table$4,
  Dashboard: Dashboard$4,
  "Time Logs": "Jurnalele de timp",
  Projects: Projects$4,
  List: List$4,
  Move: Move$4,
  "This task is archived.": "Această sarcină este arhivată.",
  "My Tasks": "Sarcinile mele",
  "Your Projects": "Proiectele dvs",
  "Workspace view": "Vedere spațiu de lucru",
  "Move Card": "Mutați cardul",
  "Select a destination": "Selectați o destinație",
  Project: Project$4,
  Description: Description$4,
  Checklist: Checklist$4,
  "Add a new item": "Adăugați un articol nou",
  Attachments: Attachments$4,
  "Remove Cover": "Scoateți capacul",
  Comments: Comments$4,
  "Write a comment...": "Scrie un comentariu...",
  "Move Task": "Mutați sarcina",
  Open: Open$4,
  Assignees: Assignees$4,
  Assignee: Assignee$4,
  STOP: STOP$4,
  START: START$4,
  Attachment: Attachment$4,
  Archive: Archive$4,
  "Revert Back": "A reveni",
  "Time Count": "Număr de timp",
  "Recently Viewed": "vizualizate recent",
  Favorites: Favorites$4,
  "Workspace Tasks": "Sarcinile spațiului de lucru",
  "Team Members": "Membrii echipei",
  "My Workspaces": "Spațiile mele de lucru",
  "Find tasks or projects": "Găsiți sarcini sau proiecte",
  Report: Report$4,
  Calendar: Calendar$4,
  "Change Task Visibility": "Modificați vizibilitatea sarcinii",
  "Delete Project": "Ștergeți proiectul",
  "Add a task": "Adăugați o sarcină",
  "Move Left": "Mută ​​la stânga",
  "Move Right": "Misca-te la dreapta",
  "Search labels": "Căutați etichete",
  "Project name": "Denumirea proiectului",
  "Project Details": "detaliile proiectului",
  Workspace: Workspace$4,
  "No workspace found": "Nu a fost găsit niciun spațiu de lucru",
  optional: optional$4,
  "Workspace name": "Numele spațiului de lucru",
  "Workspace Type": "Tipul spațiului de lucru",
  Website: Website$4,
  "Workspace Description": "Descrierea spațiului de lucru",
  "Invite Workspace members": "Invitați membrii Workspace",
  Member: Member$4,
  "Created At": "Creat la",
  Action: Action$4,
  "Invite Workspace": "Invitați spațiu de lucru",
  "Search User": "Căutați utilizator",
  "Enter a title for this task": "Introduceți un titlu pentru această sarcină",
  "Add task": "Adăugați sarcină",
  "Add a new list": "Adăugați o nouă listă",
  light: light$4,
  dark: dark$4,
  Login: Login$4
};
const __vite_glob_1_9 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Account: Account$4,
  Action: Action$4,
  Address: Address$4,
  Admin: Admin$4,
  Archive: Archive$4,
  Assignee: Assignee$4,
  Assignees: Assignees$4,
  Attachment: Attachment$4,
  Attachments: Attachments$4,
  Background: Background$4,
  Board: Board$4,
  Calendar: Calendar$4,
  Cancel: Cancel$4,
  Checklist: Checklist$4,
  Comments: Comments$4,
  Create: Create$4,
  Created: Created$4,
  Dashboard: Dashboard$4,
  Days: Days$4,
  Delete: Delete$4,
  Description: Description$4,
  Details: Details$4,
  Email: Email$4,
  Favicon: Favicon$4,
  Favorites: Favorites$4,
  Filter: Filter$4,
  Global: Global$4,
  Hour: Hour$4,
  Hours: Hours$4,
  ID: ID$4,
  Labels: Labels$4,
  Languages: Languages$4,
  List: List$4,
  Location: Location$4,
  Login: Login$4,
  Logo: Logo$4,
  Logout: Logout$4,
  Member: Member$4,
  Members: Members$4,
  Menu: Menu$4,
  Minute: Minute$4,
  Minutes: Minutes$4,
  Move: Move$4,
  Name: Name$4,
  Next: Next$4,
  Open: Open$4,
  Password: Password$4,
  Phone: Phone$4,
  Photo: Photo$4,
  Previous: Previous$4,
  Priority: Priority$4,
  Project: Project$4,
  Projects: Projects$4,
  Recent: Recent$4,
  Report: Report$4,
  Reset: Reset$4,
  Role: Role$4,
  START: START$4,
  STOP: STOP$4,
  Save: Save$4,
  Search: Search$4,
  Settings: Settings$4,
  Slug: Slug$4,
  Starred: Starred$4,
  Submit: Submit$4,
  Table: Table$4,
  Title: Title$4,
  Types: Types$4,
  Update: Update$4,
  Updated: Updated$4,
  Users: Users$4,
  Website: Website$4,
  Workspace: Workspace$4,
  Workspaces: Workspaces$4,
  dark: dark$4,
  default: ro,
  light: light$4,
  optional: optional$4
}, Symbol.toStringTag, { value: "Module" }));
const Logout$3 = "تسجيل خروج";
const Logo$3 = "شعار";
const Users$3 = "المستخدمين";
const Settings$3 = "إعدادات";
const Global$3 = "عالمي";
const Types$3 = "أنواع";
const Filter$3 = "منقي";
const Search$3 = "يبحث";
const Reset$3 = "إعادة ضبط";
const Name$3 = "اسم";
const Email$3 = "بريد إلكتروني";
const ID$3 = "بطاقة تعريف";
const Phone$3 = "هاتف";
const Address$3 = "عنوان";
const Password$3 = "كلمة المرور";
const Role$3 = "دور";
const Photo$3 = "صورة";
const Admin$3 = "مسؤل";
const Days$3 = "أيام";
const Hours$3 = "ساعات";
const Hour$3 = "ساعة";
const Minutes$3 = "دقائق";
const Minute$3 = "دقيقة";
const Priority$3 = "أولوية";
const Updated$3 = "محدث";
const Created$3 = "مخلوق";
const Save$3 = "يحفظ";
const Title$3 = "عنوان";
const Details$3 = "تفاصيل";
const Submit$3 = "يُقدِّم";
const Cancel$3 = "يلغي";
const Delete$3 = "يمسح";
const Update$3 = "تحديث";
const Create$3 = "يخلق";
const Languages$3 = "اللغات";
const Favicon$3 = "الرمز المفضل";
const Account$3 = "حساب";
const Next$3 = "التالي";
const Previous$3 = "سابق";
const Slug$3 = "سبيكة";
const Location$3 = "موقع";
const Workspaces$3 = "مساحات العمل";
const Recent$3 = "مؤخرًا";
const Starred$3 = "المميزة بنجمة";
const Members$3 = "أعضاء";
const Labels$3 = "تسميات";
const Menu$3 = "قائمة طعام";
const Background$3 = "خلفية";
const Board$3 = "سبورة";
const Table$3 = "طاولة";
const Dashboard$3 = "لوحة القيادة";
const Projects$3 = "المشاريع";
const List$3 = "قائمة";
const Move$3 = "يتحرك";
const Project$3 = "مشروع";
const Description$3 = "وصف";
const Checklist$3 = "قائمة تدقيق";
const Attachments$3 = "المرفقات";
const Comments$3 = "تعليقات";
const Open$3 = "يفتح";
const Assignees$3 = "المكلفون";
const Assignee$3 = "المكلف";
const STOP$3 = "قف";
const START$3 = "يبدأ";
const Attachment$3 = "مرفق";
const Archive$3 = "أرشيف";
const Favorites$3 = "المفضلة";
const Report$3 = "تقرير";
const Calendar$3 = "تقويم";
const Workspace$3 = "مساحة العمل";
const optional$3 = "خياري";
const Website$3 = "موقع إلكتروني";
const Member$3 = "عضو";
const Action$3 = "فعل";
const light$3 = "ضوء";
const dark$3 = "مظلم";
const Login$3 = "تسجيل الدخول";
const sa = {
  "Edit Profile": "تعديل الملف الشخصي",
  Logout: Logout$3,
  Logo: Logo$3,
  "Logo White": "الشعار الأبيض",
  Users: Users$3,
  Settings: Settings$3,
  Global: Global$3,
  "Global Settings": "الاعدادات العامة",
  Types: Types$3,
  "Email Templates": "قوالب البريد الإلكتروني",
  "SMTP Mail": "بريد SMTP",
  Filter: Filter$3,
  "Filter by role": "التصفية حسب الدور",
  "Search...": "يبحث...",
  Search: Search$3,
  Reset: Reset$3,
  Name: Name$3,
  Email: Email$3,
  ID: ID$3,
  Phone: Phone$3,
  "Create User": "إنشاء مستخدم",
  "First Name": "الاسم الأول",
  "First name": "الاسم الأول",
  "Last Name": "اسم العائلة",
  "Last name": "اسم العائلة",
  Address: Address$3,
  Password: Password$3,
  Role: Role$3,
  Photo: Photo$3,
  Admin: Admin$3,
  Days: Days$3,
  Hours: Hours$3,
  Hour: Hour$3,
  Minutes: Minutes$3,
  Minute: Minute$3,
  Priority: Priority$3,
  "Date": "تاريخ",
  Updated: Updated$3,
  "Assigned to": "مخصص ل",
  Created: Created$3,
  Save: Save$3,
  Title: Title$3,
  "Select a color": "حدد اللون",
  Details: Details$3,
  Submit: Submit$3,
  Cancel: Cancel$3,
  Delete: Delete$3,
  Update: Update$3,
  Create: Create$3,
  "Manage Users": "ادارة المستخدمين",
  "User Roles": "أدوار المستخدمين",
  "Delete User": "مسح المستخدم",
  "Update User": "تحديث المستخدم",
  "Are you sure you want to delete this user?": "هل أنت متأكد أنك تريد حذف هذا المستخدم؟",
  "App Name": "اسم التطبيق",
  Languages: Languages$3,
  Favicon: Favicon$3,
  Account: Account$3,
  "Default Language": "اللغة الافتراضية",
  "Email Notifications": "اشعارات البريد الالكتروني",
  "Adding user to Workspace": "إضافة مستخدم إلى مساحة العمل",
  "Assign to a task": "تعيين لمهمة",
  "Task update": "تحديث المهمة",
  Next: Next$3,
  Previous: Previous$3,
  "Project update": "تحديث المشروع",
  "New comment": "تعليق جديد",
  "Create a new user": "إنشاء مستخدم جديد",
  "Create a New Role": "إنشاء دور جديد",
  "Cron Job Instruction": "تعليمات وظيفة كرون",
  Slug: Slug$3,
  "Create Project": "إنشاء مشروع",
  "Create Workspace": "إنشاء مساحة عمل",
  "Create New": "خلق جديد إبداع جديد",
  "Custom CSS": "لغة تنسيق ويب حسب الطلب",
  "Email Template": "قالب البريد الإلكتروني",
  "Email Html": "البريد الإلكتروني هتمل",
  "Update Template": "تحديث القالب",
  "SMTP Host": "مضيف SMTP",
  "SMTP Port": "منفذ SMTP",
  "SMTP Username": "اسم مستخدم SMTP",
  "SMTP Password": "كلمة مرور SMTP",
  "Mail Encryption": "تشفير البريد",
  "From Address": "من العنوان",
  "From Name": "من الاسم",
  Location: Location$3,
  "Phone number": "رقم التليفون",
  "Email address": "عنوان البريد الإلكتروني",
  "Location address": "عنوان المنطقة",
  "Email details": "تفاصيل البريد الإلكتروني",
  "Add New": "اضف جديد",
  Workspaces: Workspaces$3,
  Recent: Recent$3,
  Starred: Starred$3,
  Members: Members$3,
  "Due Date": "تاريخ الاستحقاق",
  "Edit Labels": "تحرير التسميات",
  Labels: Labels$3,
  "Create a new label": "إنشاء تسمية جديدة",
  Menu: Menu$3,
  "Archived Tasks": "المهام المؤرشفة",
  "Archived Board Items": "عناصر اللوحة المؤرشفة",
  "Change Background": "غير الخلفية",
  "Change Workspace": "تغيير مساحة العمل",
  "No task found!": "لم يتم العثور على مهمة!",
  "No list found!": "لم يتم العثور على قائمة!",
  Background: Background$3,
  Board: Board$3,
  Table: Table$3,
  Dashboard: Dashboard$3,
  "Time Logs": "سجلات الوقت",
  Projects: Projects$3,
  List: List$3,
  Move: Move$3,
  "This task is archived.": "تمت أرشفة هذه المهمة.",
  "My Tasks": "مهامي",
  "Your Projects": "مشاريعك",
  "Workspace view": "عرض مساحة العمل",
  "Move Card": "نقل البطاقة",
  "Select a destination": "تحديد وجهة",
  Project: Project$3,
  Description: Description$3,
  Checklist: Checklist$3,
  "Add a new item": "إضافة عنصر جديد",
  Attachments: Attachments$3,
  "Remove Cover": "إزالة الغطاء",
  Comments: Comments$3,
  "Write a comment...": "أكتب تعليقا...",
  "Move Task": "نقل المهمة",
  Open: Open$3,
  Assignees: Assignees$3,
  Assignee: Assignee$3,
  STOP: STOP$3,
  START: START$3,
  Attachment: Attachment$3,
  Archive: Archive$3,
  "Revert Back": "العودة إلى الوراء",
  "Time Count": "عدد الوقت",
  "Recently Viewed": "شوهدت مؤخرا",
  Favorites: Favorites$3,
  "Workspace Tasks": "مهام مساحة العمل",
  "Team Members": "أعضاء الفريق",
  "My Workspaces": "مساحات العمل الخاصة بي",
  "Find tasks or projects": "البحث عن المهام أو المشاريع",
  Report: Report$3,
  Calendar: Calendar$3,
  "Change Task Visibility": "تغيير رؤية المهمة",
  "Delete Project": "حذف المشروع",
  "Add a task": "أضف مهمة",
  "Move Left": "تحرك يسارا",
  "Move Right": "تحرك يمينا",
  "Search labels": "تسميات البحث",
  "Project name": "اسم المشروع",
  "Project Details": "تفاصيل المشروع",
  Workspace: Workspace$3,
  "No workspace found": "لم يتم العثور على مساحة عمل",
  optional: optional$3,
  "Workspace name": "اسم مساحة العمل",
  "Workspace Type": "نوع مساحة العمل",
  Website: Website$3,
  "Workspace Description": "وصف مساحة العمل",
  "Invite Workspace members": "دعوة أعضاء مساحة العمل",
  Member: Member$3,
  "Created At": "أنشئت في",
  Action: Action$3,
  "Invite Workspace": "دعوة مساحة العمل",
  "Search User": "بحث المستخدم",
  "Enter a title for this task": "أدخل عنوانا لهذه المهمة",
  "Add task": "إضافة مهمة",
  "Add a new list": "إضافة قائمة جديدة",
  light: light$3,
  dark: dark$3,
  Login: Login$3
};
const __vite_glob_1_10 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Account: Account$3,
  Action: Action$3,
  Address: Address$3,
  Admin: Admin$3,
  Archive: Archive$3,
  Assignee: Assignee$3,
  Assignees: Assignees$3,
  Attachment: Attachment$3,
  Attachments: Attachments$3,
  Background: Background$3,
  Board: Board$3,
  Calendar: Calendar$3,
  Cancel: Cancel$3,
  Checklist: Checklist$3,
  Comments: Comments$3,
  Create: Create$3,
  Created: Created$3,
  Dashboard: Dashboard$3,
  Days: Days$3,
  Delete: Delete$3,
  Description: Description$3,
  Details: Details$3,
  Email: Email$3,
  Favicon: Favicon$3,
  Favorites: Favorites$3,
  Filter: Filter$3,
  Global: Global$3,
  Hour: Hour$3,
  Hours: Hours$3,
  ID: ID$3,
  Labels: Labels$3,
  Languages: Languages$3,
  List: List$3,
  Location: Location$3,
  Login: Login$3,
  Logo: Logo$3,
  Logout: Logout$3,
  Member: Member$3,
  Members: Members$3,
  Menu: Menu$3,
  Minute: Minute$3,
  Minutes: Minutes$3,
  Move: Move$3,
  Name: Name$3,
  Next: Next$3,
  Open: Open$3,
  Password: Password$3,
  Phone: Phone$3,
  Photo: Photo$3,
  Previous: Previous$3,
  Priority: Priority$3,
  Project: Project$3,
  Projects: Projects$3,
  Recent: Recent$3,
  Report: Report$3,
  Reset: Reset$3,
  Role: Role$3,
  START: START$3,
  STOP: STOP$3,
  Save: Save$3,
  Search: Search$3,
  Settings: Settings$3,
  Slug: Slug$3,
  Starred: Starred$3,
  Submit: Submit$3,
  Table: Table$3,
  Title: Title$3,
  Types: Types$3,
  Update: Update$3,
  Updated: Updated$3,
  Users: Users$3,
  Website: Website$3,
  Workspace: Workspace$3,
  Workspaces: Workspaces$3,
  dark: dark$3,
  default: sa,
  light: light$3,
  optional: optional$3
}, Symbol.toStringTag, { value: "Module" }));
const Logout$2 = "Logga ut";
const Logo$2 = "Logotyp";
const Users$2 = "Användare";
const Settings$2 = "inställningar";
const Global$2 = "Global";
const Types$2 = "Typer";
const Filter$2 = "Filtrera";
const Search$2 = "Sök";
const Reset$2 = "Återställa";
const Name$2 = "namn";
const Email$2 = "E-post";
const ID$2 = "ID";
const Phone$2 = "Telefon";
const Address$2 = "Adress";
const Password$2 = "Lösenord";
const Role$2 = "Roll";
const Photo$2 = "Foto";
const Admin$2 = "Administration";
const Days$2 = "dagar";
const Hours$2 = "Timmar";
const Hour$2 = "Timme";
const Minutes$2 = "Minuter";
const Minute$2 = "Minut";
const Priority$2 = "Prioritet";
const Updated$2 = "Uppdaterad";
const Created$2 = "Skapad";
const Save$2 = "Spara";
const Title$2 = "Titel";
const Details$2 = "Detaljer";
const Submit$2 = "Skicka in";
const Cancel$2 = "Annullera";
const Delete$2 = "Radera";
const Update$2 = "Uppdatering";
const Create$2 = "Skapa";
const Languages$2 = "språk";
const Favicon$2 = "Favoritikon";
const Account$2 = "konto";
const Next$2 = "Nästa";
const Previous$2 = "Tidigare";
const Slug$2 = "Snigel";
const Location$2 = "Plats";
const Workspaces$2 = "Arbetsytor";
const Recent$2 = "Nyligen";
const Starred$2 = "Medverkade";
const Members$2 = "Medlemmar";
const Labels$2 = "Etiketter";
const Menu$2 = "Meny";
const Background$2 = "Bakgrund";
const Board$2 = "Styrelse";
const Table$2 = "Tabell";
const Dashboard$2 = "instrumentbräda";
const Projects$2 = "Projekt";
const List$2 = "Lista";
const Move$2 = "Flytta";
const Project$2 = "Projekt";
const Description$2 = "Beskrivning";
const Checklist$2 = "Checklista";
const Attachments$2 = "Bilagor";
const Comments$2 = "Kommentarer";
const Open$2 = "Öppen";
const Assignees$2 = "Uppdragstagare";
const Assignee$2 = "Uppdragstagare";
const STOP$2 = "SLUTA";
const START$2 = "START";
const Attachment$2 = "Anknytning";
const Archive$2 = "Arkiv";
const Favorites$2 = "Favoriter";
const Report$2 = "Rapportera";
const Calendar$2 = "Kalender";
const Workspace$2 = "Arbetsyta";
const optional$2 = "frivillig";
const Website$2 = "Hemsida";
const Member$2 = "Medlem";
const Action$2 = "Handling";
const light$2 = "ljus";
const dark$2 = "mörk";
const Login$2 = "Logga in";
const se = {
  "Edit Profile": "Redigera profil",
  Logout: Logout$2,
  Logo: Logo$2,
  "Logo White": "Logotyp Vit",
  Users: Users$2,
  Settings: Settings$2,
  Global: Global$2,
  "Global Settings": "Globala inställningar",
  Types: Types$2,
  "Email Templates": "E-postmallar",
  "SMTP Mail": "SMTP Mail",
  Filter: Filter$2,
  "Filter by role": "Filtrera efter roll",
  "Search...": "Sök...",
  Search: Search$2,
  Reset: Reset$2,
  Name: Name$2,
  Email: Email$2,
  ID: ID$2,
  Phone: Phone$2,
  "Create User": "Skapa användare",
  "First Name": "Förnamn",
  "First name": "Förnamn",
  "Last Name": "Efternamn",
  "Last name": "Efternamn",
  Address: Address$2,
  Password: Password$2,
  Role: Role$2,
  Photo: Photo$2,
  Admin: Admin$2,
  Days: Days$2,
  Hours: Hours$2,
  Hour: Hour$2,
  Minutes: Minutes$2,
  Minute: Minute$2,
  Priority: Priority$2,
  "Date": "Datum",
  Updated: Updated$2,
  "Assigned to": "Tilldelats",
  Created: Created$2,
  Save: Save$2,
  Title: Title$2,
  "Select a color": "Välj en färg",
  Details: Details$2,
  Submit: Submit$2,
  Cancel: Cancel$2,
  Delete: Delete$2,
  Update: Update$2,
  Create: Create$2,
  "Manage Users": "Hantera användare",
  "User Roles": "Användarroller",
  "Delete User": "Ta bort användare",
  "Update User": "Uppdatera användare",
  "Are you sure you want to delete this user?": "Är du säker på att du vill ta bort den här användaren?",
  "App Name": "App-namn",
  Languages: Languages$2,
  Favicon: Favicon$2,
  Account: Account$2,
  "Default Language": "Standardspråk",
  "Email Notifications": "E-postmeddelanden",
  "Adding user to Workspace": "Lägger till användare till Workspace",
  "Assign to a task": "Tilldela en uppgift",
  "Task update": "Uppgiftsuppdatering",
  Next: Next$2,
  Previous: Previous$2,
  "Project update": "Projektuppdatering",
  "New comment": "Ny kommentar",
  "Create a new user": "Skapa en ny användare",
  "Create a New Role": "Skapa en ny roll",
  "Cron Job Instruction": "Cron jobbinstruktion",
  Slug: Slug$2,
  "Create Project": "Skapa projekt",
  "Create Workspace": "Skapa arbetsyta",
  "Create New": "Skapa ny",
  "Custom CSS": "Anpassad CSS",
  "Email Template": "E-postmall",
  "Email Html": "E-post HTML",
  "Update Template": "Uppdatera mall",
  "SMTP Host": "SMTP-värd",
  "SMTP Port": "SMTP-port",
  "SMTP Username": "SMTP-användarnamn",
  "SMTP Password": "SMTP-lösenord",
  "Mail Encryption": "E-postkryptering",
  "From Address": "Från Adress",
  "From Name": "Från namn",
  Location: Location$2,
  "Phone number": "Telefonnummer",
  "Email address": "E-postadress",
  "Location address": "Platsadress",
  "Email details": "E-postinformation",
  "Add New": "Lägg till ny",
  Workspaces: Workspaces$2,
  Recent: Recent$2,
  Starred: Starred$2,
  Members: Members$2,
  "Due Date": "Förfallodatum",
  "Edit Labels": "Redigera etiketter",
  Labels: Labels$2,
  "Create a new label": "Skapa en ny etikett",
  Menu: Menu$2,
  "Archived Tasks": "Arkiverade uppgifter",
  "Archived Board Items": "Arkiverade styrelseföremål",
  "Change Background": "Ändra bakgrund",
  "Change Workspace": "Byt arbetsyta",
  "No task found!": "Ingen uppgift hittades!",
  "No list found!": "Ingen lista hittades!",
  Background: Background$2,
  Board: Board$2,
  Table: Table$2,
  Dashboard: Dashboard$2,
  "Time Logs": "Tidsloggar",
  Projects: Projects$2,
  List: List$2,
  Move: Move$2,
  "This task is archived.": "Denna uppgift är arkiverad.",
  "My Tasks": "Mina uppgifter",
  "Your Projects": "Dina projekt",
  "Workspace view": "Arbetsytavy",
  "Move Card": "Flytta kort",
  "Select a destination": "Välj en destination",
  Project: Project$2,
  Description: Description$2,
  Checklist: Checklist$2,
  "Add a new item": "Lägg till ett nytt objekt",
  Attachments: Attachments$2,
  "Remove Cover": "Ta bort locket",
  Comments: Comments$2,
  "Write a comment...": "Skriv en kommentar...",
  "Move Task": "Flytta uppgift",
  Open: Open$2,
  Assignees: Assignees$2,
  Assignee: Assignee$2,
  STOP: STOP$2,
  START: START$2,
  Attachment: Attachment$2,
  Archive: Archive$2,
  "Revert Back": "Gå tillbaka",
  "Time Count": "Tidsräkning",
  "Recently Viewed": "nyss sedda",
  Favorites: Favorites$2,
  "Workspace Tasks": "Arbetsplatsuppgifter",
  "Team Members": "Gruppmedlemmar",
  "My Workspaces": "Mina arbetsplatser",
  "Find tasks or projects": "Hitta uppgifter eller projekt",
  Report: Report$2,
  Calendar: Calendar$2,
  "Change Task Visibility": "Ändra uppgiftens synlighet",
  "Delete Project": "Ta bort projekt",
  "Add a task": "Lägg till en uppgift",
  "Move Left": "Flytta vänster",
  "Move Right": "Flytta höger",
  "Search labels": "Sök efter etiketter",
  "Project name": "Projektnamn",
  "Project Details": "projekt detaljer",
  Workspace: Workspace$2,
  "No workspace found": "Ingen arbetsyta hittades",
  optional: optional$2,
  "Workspace name": "Arbetsytans namn",
  "Workspace Type": "Typ av arbetsyta",
  Website: Website$2,
  "Workspace Description": "Arbetsyta Beskrivning",
  "Invite Workspace members": "Bjud in Workspace-medlemmar",
  Member: Member$2,
  "Created At": "Skapad vid",
  Action: Action$2,
  "Invite Workspace": "Bjud in arbetsyta",
  "Search User": "Sök användare",
  "Enter a title for this task": "Ange en titel för denna uppgift",
  "Add task": "Lägg till uppgift",
  "Add a new list": "Lägg till en ny lista",
  light: light$2,
  dark: dark$2,
  Login: Login$2
};
const __vite_glob_1_11 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Account: Account$2,
  Action: Action$2,
  Address: Address$2,
  Admin: Admin$2,
  Archive: Archive$2,
  Assignee: Assignee$2,
  Assignees: Assignees$2,
  Attachment: Attachment$2,
  Attachments: Attachments$2,
  Background: Background$2,
  Board: Board$2,
  Calendar: Calendar$2,
  Cancel: Cancel$2,
  Checklist: Checklist$2,
  Comments: Comments$2,
  Create: Create$2,
  Created: Created$2,
  Dashboard: Dashboard$2,
  Days: Days$2,
  Delete: Delete$2,
  Description: Description$2,
  Details: Details$2,
  Email: Email$2,
  Favicon: Favicon$2,
  Favorites: Favorites$2,
  Filter: Filter$2,
  Global: Global$2,
  Hour: Hour$2,
  Hours: Hours$2,
  ID: ID$2,
  Labels: Labels$2,
  Languages: Languages$2,
  List: List$2,
  Location: Location$2,
  Login: Login$2,
  Logo: Logo$2,
  Logout: Logout$2,
  Member: Member$2,
  Members: Members$2,
  Menu: Menu$2,
  Minute: Minute$2,
  Minutes: Minutes$2,
  Move: Move$2,
  Name: Name$2,
  Next: Next$2,
  Open: Open$2,
  Password: Password$2,
  Phone: Phone$2,
  Photo: Photo$2,
  Previous: Previous$2,
  Priority: Priority$2,
  Project: Project$2,
  Projects: Projects$2,
  Recent: Recent$2,
  Report: Report$2,
  Reset: Reset$2,
  Role: Role$2,
  START: START$2,
  STOP: STOP$2,
  Save: Save$2,
  Search: Search$2,
  Settings: Settings$2,
  Slug: Slug$2,
  Starred: Starred$2,
  Submit: Submit$2,
  Table: Table$2,
  Title: Title$2,
  Types: Types$2,
  Update: Update$2,
  Updated: Updated$2,
  Users: Users$2,
  Website: Website$2,
  Workspace: Workspace$2,
  Workspaces: Workspaces$2,
  dark: dark$2,
  default: se,
  light: light$2,
  optional: optional$2
}, Symbol.toStringTag, { value: "Module" }));
const Logout$1 = "Çıkış Yap";
const Logo$1 = "Logo";
const Users$1 = "Kullanıcılar";
const Settings$1 = "Ayarlar";
const Global$1 = "Küresel";
const Types$1 = "Türler";
const Filter$1 = "Filtre";
const Search$1 = "Aramak";
const Reset$1 = "Sıfırla";
const Name$1 = "İsim";
const Email$1 = "E-posta";
const ID$1 = "İD";
const Phone$1 = "Telefon";
const Address$1 = "Adres";
const Password$1 = "Şifre";
const Role$1 = "Rol";
const Photo$1 = "Fotoğraf";
const Admin$1 = "Yönetici";
const Days$1 = "Günler";
const Hours$1 = "Saat";
const Hour$1 = "Saat";
const Minutes$1 = "dakika";
const Minute$1 = "Dakika";
const Priority$1 = "Öncelik";
const Updated$1 = "Güncellenmiş";
const Created$1 = "Oluşturuldu";
const Save$1 = "Kaydetmek";
const Title$1 = "Başlık";
const Details$1 = "Detaylar";
const Submit$1 = "Göndermek";
const Cancel$1 = "İptal etmek";
const Delete$1 = "Silmek";
const Update$1 = "Güncelleme";
const Create$1 = "Yaratmak";
const Languages$1 = "Diller";
const Favicon$1 = "Site simgesi";
const Account$1 = "Hesap";
const Next$1 = "Sonraki";
const Previous$1 = "Öncesi";
const Slug$1 = "Sümüklüböcek";
const Location$1 = "Konum";
const Workspaces$1 = "Çalışma alanları";
const Recent$1 = "Son";
const Starred$1 = "Yıldızlı";
const Members$1 = "Üyeler";
const Labels$1 = "Etiketler";
const Menu$1 = "Menü";
const Background$1 = "Arka plan";
const Board$1 = "Pano";
const Table$1 = "Masa";
const Dashboard$1 = "Gösterge Paneli";
const Projects$1 = "Projeler";
const List$1 = "Liste";
const Move$1 = "Taşınmak";
const Project$1 = "Proje";
const Description$1 = "Tanım";
const Checklist$1 = "Kontrol listesi";
const Attachments$1 = "Ekler";
const Comments$1 = "Yorumlar";
const Open$1 = "Açık";
const Assignees$1 = "Görevlendirilenler";
const Assignee$1 = "Vekil";
const STOP$1 = "DURMAK";
const START$1 = "BAŞLANGIÇ";
const Attachment$1 = "EK";
const Archive$1 = "Arşiv";
const Favorites$1 = "Favoriler";
const Report$1 = "Rapor";
const Calendar$1 = "Takvim";
const Workspace$1 = "Çalışma alanı";
const optional$1 = "isteğe bağlı";
const Website$1 = "İnternet sitesi";
const Member$1 = "Üye";
const Action$1 = "Aksiyon";
const light$1 = "ışık";
const dark$1 = "karanlık";
const Login$1 = "Giriş yapmak";
const tr = {
  "Edit Profile": "Profili Düzenle",
  Logout: Logout$1,
  Logo: Logo$1,
  "Logo White": "Logo Beyaz",
  Users: Users$1,
  Settings: Settings$1,
  Global: Global$1,
  "Global Settings": "Genel Ayarlar",
  Types: Types$1,
  "Email Templates": "E-posta Şablonları",
  "SMTP Mail": "SMTP Postası",
  Filter: Filter$1,
  "Filter by role": "Role göre filtrele",
  "Search...": "Aramak...",
  Search: Search$1,
  Reset: Reset$1,
  Name: Name$1,
  Email: Email$1,
  ID: ID$1,
  Phone: Phone$1,
  "Create User": "Kullanıcı oluştur",
  "First Name": "İlk adı",
  "First name": "İlk adı",
  "Last Name": "Soy isim",
  "Last name": "Soy isim",
  Address: Address$1,
  Password: Password$1,
  Role: Role$1,
  Photo: Photo$1,
  Admin: Admin$1,
  Days: Days$1,
  Hours: Hours$1,
  Hour: Hour$1,
  Minutes: Minutes$1,
  Minute: Minute$1,
  Priority: Priority$1,
  "Date": "Tarih",
  Updated: Updated$1,
  "Assigned to": "Atandı",
  Created: Created$1,
  Save: Save$1,
  Title: Title$1,
  "Select a color": "Bir renk seçin",
  Details: Details$1,
  Submit: Submit$1,
  Cancel: Cancel$1,
  Delete: Delete$1,
  Update: Update$1,
  Create: Create$1,
  "Manage Users": "Kullanıcıları Yönet",
  "User Roles": "Kullanıcı rolleri",
  "Delete User": "Kullanıcıyı sil",
  "Update User": "Kullanıcıyı Güncelle",
  "Are you sure you want to delete this user?": "Bu kullanıcıyı silmek istediğinizden emin misiniz?",
  "App Name": "Uygulama ismi",
  Languages: Languages$1,
  Favicon: Favicon$1,
  Account: Account$1,
  "Default Language": "Varsayılan dil",
  "Email Notifications": "E-posta Bildirimleri",
  "Adding user to Workspace": "Kullanıcı Workspace'e ekleniyor",
  "Assign to a task": "Bir göreve atama",
  "Task update": "Görev güncellemesi",
  Next: Next$1,
  Previous: Previous$1,
  "Project update": "Proje güncellemesi",
  "New comment": "Yeni yorum",
  "Create a new user": "Yeni bir kullanıcı oluştur",
  "Create a New Role": "Yeni Bir Rol Oluştur",
  "Cron Job Instruction": "Cron İş Talimatı",
  Slug: Slug$1,
  "Create Project": "Proje Oluştur",
  "Create Workspace": "Çalışma Alanı Oluştur",
  "Create New": "Yeni oluşturmak",
  "Custom CSS": "Özel CSS",
  "Email Template": "E-posta şablonu",
  "Email Html": "E-posta Html'si",
  "Update Template": "Şablonu Güncelle",
  "SMTP Host": "SMTP Ana Bilgisayarı",
  "SMTP Port": "SMTP Bağlantı Noktası",
  "SMTP Username": "SMTP Kullanıcı Adı",
  "SMTP Password": "SMTP Şifresi",
  "Mail Encryption": "Posta Şifreleme",
  "From Address": "Adresten",
  "From Name": "İsimden",
  Location: Location$1,
  "Phone number": "Telefon numarası",
  "Email address": "E-posta adresi",
  "Location address": "Konum adresi",
  "Email details": "E-posta ayrıntıları",
  "Add New": "Yeni ekle",
  Workspaces: Workspaces$1,
  Recent: Recent$1,
  Starred: Starred$1,
  Members: Members$1,
  "Due Date": "Bitiş tarihi",
  "Edit Labels": "Etiketleri Düzenle",
  Labels: Labels$1,
  "Create a new label": "Yeni bir etiket oluştur",
  Menu: Menu$1,
  "Archived Tasks": "Arşivlenmiş Görevler",
  "Archived Board Items": "Arşivlenmiş Pano Öğeleri",
  "Change Background": "Arka planı değiştir",
  "Change Workspace": "Çalışma Alanını Değiştir",
  "No task found!": "Görev bulunamadı!",
  "No list found!": "Liste bulunamadı!",
  Background: Background$1,
  Board: Board$1,
  Table: Table$1,
  Dashboard: Dashboard$1,
  "Time Logs": "Zaman Günlükleri",
  Projects: Projects$1,
  List: List$1,
  Move: Move$1,
  "This task is archived.": "Bu görev arşivlendi.",
  "My Tasks": "Görevlerim",
  "Your Projects": "Projeleriniz",
  "Workspace view": "Çalışma alanı görünümü",
  "Move Card": "Kartı Taşı",
  "Select a destination": "Gideceğiniz yeri seçiniz",
  Project: Project$1,
  Description: Description$1,
  Checklist: Checklist$1,
  "Add a new item": "Yeni bir öğe ekle",
  Attachments: Attachments$1,
  "Remove Cover": "Kapağı Çıkarın",
  Comments: Comments$1,
  "Write a comment...": "Bir yorum Yaz...",
  "Move Task": "Görevi Taşı",
  Open: Open$1,
  Assignees: Assignees$1,
  Assignee: Assignee$1,
  STOP: STOP$1,
  START: START$1,
  Attachment: Attachment$1,
  Archive: Archive$1,
  "Revert Back": "Geri Dön",
  "Time Count": "Zaman Sayımı",
  "Recently Viewed": "Son Görüntülenen",
  Favorites: Favorites$1,
  "Workspace Tasks": "Çalışma Alanı Görevleri",
  "Team Members": "Takım üyeleri",
  "My Workspaces": "Çalışma Alanlarım",
  "Find tasks or projects": "Görevleri veya projeleri bulun",
  Report: Report$1,
  Calendar: Calendar$1,
  "Change Task Visibility": "Görev Görünürlüğünü Değiştir",
  "Delete Project": "Projeyi Sil",
  "Add a task": "Görev ekle",
  "Move Left": "Sola hareket et",
  "Move Right": "Sağa hareket et",
  "Search labels": "Etiketlerde ara",
  "Project name": "Proje Adı",
  "Project Details": "Proje detayları",
  Workspace: Workspace$1,
  "No workspace found": "Çalışma alanı bulunamadı",
  optional: optional$1,
  "Workspace name": "Çalışma alanı adı",
  "Workspace Type": "Çalışma Alanı Türü",
  Website: Website$1,
  "Workspace Description": "Çalışma Alanı Açıklaması",
  "Invite Workspace members": "Workspace üyelerini davet edin",
  Member: Member$1,
  "Created At": "Oluşturulma Tarihi",
  Action: Action$1,
  "Invite Workspace": "Çalışma Alanını Davet Et",
  "Search User": "Kullanıcı Ara",
  "Enter a title for this task": "Bu görev için bir başlık girin",
  "Add task": "Görev ekle",
  "Add a new list": "Yeni bir liste ekle",
  light: light$1,
  dark: dark$1,
  Login: Login$1
};
const __vite_glob_1_12 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Account: Account$1,
  Action: Action$1,
  Address: Address$1,
  Admin: Admin$1,
  Archive: Archive$1,
  Assignee: Assignee$1,
  Assignees: Assignees$1,
  Attachment: Attachment$1,
  Attachments: Attachments$1,
  Background: Background$1,
  Board: Board$1,
  Calendar: Calendar$1,
  Cancel: Cancel$1,
  Checklist: Checklist$1,
  Comments: Comments$1,
  Create: Create$1,
  Created: Created$1,
  Dashboard: Dashboard$1,
  Days: Days$1,
  Delete: Delete$1,
  Description: Description$1,
  Details: Details$1,
  Email: Email$1,
  Favicon: Favicon$1,
  Favorites: Favorites$1,
  Filter: Filter$1,
  Global: Global$1,
  Hour: Hour$1,
  Hours: Hours$1,
  ID: ID$1,
  Labels: Labels$1,
  Languages: Languages$1,
  List: List$1,
  Location: Location$1,
  Login: Login$1,
  Logo: Logo$1,
  Logout: Logout$1,
  Member: Member$1,
  Members: Members$1,
  Menu: Menu$1,
  Minute: Minute$1,
  Minutes: Minutes$1,
  Move: Move$1,
  Name: Name$1,
  Next: Next$1,
  Open: Open$1,
  Password: Password$1,
  Phone: Phone$1,
  Photo: Photo$1,
  Previous: Previous$1,
  Priority: Priority$1,
  Project: Project$1,
  Projects: Projects$1,
  Recent: Recent$1,
  Report: Report$1,
  Reset: Reset$1,
  Role: Role$1,
  START: START$1,
  STOP: STOP$1,
  Save: Save$1,
  Search: Search$1,
  Settings: Settings$1,
  Slug: Slug$1,
  Starred: Starred$1,
  Submit: Submit$1,
  Table: Table$1,
  Title: Title$1,
  Types: Types$1,
  Update: Update$1,
  Updated: Updated$1,
  Users: Users$1,
  Website: Website$1,
  Workspace: Workspace$1,
  Workspaces: Workspaces$1,
  dark: dark$1,
  default: tr,
  light: light$1,
  optional: optional$1
}, Symbol.toStringTag, { value: "Module" }));
const Logout = "Đăng xuất";
const Logo = "Logo";
const Users = "Người dùng";
const Settings = "Cài đặt";
const Global = "Toàn cục";
const Types = "Các loại";
const Filter = "Bộ lọc";
const Search = "Tìm";
const Reset = "Đặt lại";
const Name = "Tên";
const Email = "Email";
const ID = "Mã";
const Phone = "Số điện thoại";
const Address = "Địa chỉ";
const Password = "Mật khẩu";
const Role = "Vai trò";
const Photo = "Ảnh";
const Admin = "Quản trị viên";
const Days = "Ngày";
const Hours = "Giờ";
const Hour = "Giờ";
const Minutes = "Phút";
const Minute = "Phút";
const Priority = "Ưu tiên";
const Updated = "Cập nhật";
const Created = "Đã tạo";
const Save = "Lưu";
const Title = "Tiêu đề";
const Details = "Chi tiết";
const Submit = "Gửi";
const Cancel = "Hủy";
const Delete = "Xóa";
const Update = "Cập nhật";
const Create = "Tạo";
const Languages = "Ngôn ngữ";
const Favicon = "Favicon";
const Account = "Tài khoản";
const Next = "Tiếp theo";
const Previous = "Trước";
const Slug = "Slug";
const Location = "Vị trí";
const Workspaces = "Không gian làm việc";
const Recent = "Gần đây";
const Starred = "Đã đánh dấu";
const Members = "Thành viên";
const Labels = "Nhãn";
const Menu = "Menu";
const Background = "Nền";
const Board = "Bảng";
const Table = "Bảng";
const Dashboard = "Bảng điều khiển";
const Projects = "Dự án";
const List = "Danh sách";
const Move = "Di chuyển";
const Project = "Dự án";
const Description = "Mô tả";
const Checklist = "Danh sách kiểm tra";
const Attachments = "Tệp đính kèm";
const Comments = "Bình luận";
const Open = "Mở";
const Assignees = "Người được gán";
const Assignee = "Người nhận";
const STOP = "DỪNG";
const START = "BẮT ĐẦU";
const Attachment = "Tệp đính kèm";
const Archive = "Lưu trữ";
const Favorites = "Yêu thích";
const Report = "Báo cáo";
const Calendar = "Lịch";
const Workspace = "Không gian làm việc";
const optional = "tùy chọn";
const Website = "Website";
const Member = "Thành viên";
const Action = "Hành động";
const light = "sáng";
const dark = "tối";
const Login = "Đăng nhập";
const vi = {
  "Edit Profile": "Chỉnh sửa hồ sơ",
  Logout,
  Logo,
  "Logo White": "Logo trắng",
  Users,
  Settings,
  Global,
  "Global Settings": "Cài đặt chung",
  Types,
  "Email Templates": "Mẫu email",
  "SMTP Mail": "Thư SMTP",
  Filter,
  "Filter by role": "Lọc theo vai trò",
  "Search...": "Tìm kiếm...",
  Search,
  Reset,
  Name,
  Email,
  ID,
  Phone,
  "Create User": "Tạo người dùng",
  "First Name": "Tên",
  "First name": "Tên",
  "Last Name": "Họ",
  "Last name": "Họ",
  Address,
  Password,
  Role,
  Photo,
  Admin,
  Days,
  Hours,
  Hour,
  Minutes,
  Minute,
  Priority,
  "Date": "Ngày",
  Updated,
  "Assigned to": "Giao cho",
  Created,
  Save,
  Title,
  "Select a color": "Chọn màu",
  Details,
  Submit,
  Cancel,
  Delete,
  Update,
  Create,
  "Manage Users": "Quản lý người dùng",
  "User Roles": "Vai trò người dùng",
  "Delete User": "Xóa người dùng",
  "Update User": "Cập nhật người dùng",
  "Are you sure you want to delete this user?": "Bạn chắc chắn muốn xóa người dùng này chứ?",
  "App Name": "Tên ứng dụng",
  Languages,
  Favicon,
  Account,
  "Default Language": "Ngôn ngữ mặc định",
  "Email Notifications": "Thông báo qua email",
  "Adding user to Workspace": "Thêm người dùng vào không gian làm việc",
  "Assign to a task": "Gán cho công việc",
  "Task update": "Cập nhật công việc",
  Next,
  Previous,
  "Project update": "Cập nhật dự án",
  "New comment": "Bình luận mới",
  "Create a new user": "Tạo người dùng mới",
  "Create a New Role": "Tạo vai trò mới",
  "Cron Job Instruction": "Hướng dẫn công việc định kỳ",
  Slug,
  "Create Project": "Tạo dự án",
  "Create Workspace": "Tạo không gian làm việc",
  "Create New": "Tạo mới",
  "Custom CSS": "CSS tùy chỉnh",
  "Email Template": "Mẫu email",
  "Email Html": "HTML email",
  "Update Template": "Cập nhật mẫu",
  "SMTP Host": "Máy chủ SMTP",
  "SMTP Port": "Cổng SMTP",
  "SMTP Username": "Tên đăng nhập SMTP",
  "SMTP Password": "Mật khẩu SMTP",
  "Mail Encryption": "Mã hóa thư",
  "From Address": "Địa chỉ gửi",
  "From Name": "Tên người gửi",
  Location,
  "Phone number": "Số điện thoại",
  "Email address": "Địa chỉ email",
  "Location address": "Địa chỉ",
  "Email details": "Chi tiết email",
  "Add New": "Thêm mới",
  Workspaces,
  Recent,
  Starred,
  Members,
  "Due Date": "Ngày đáo hạn",
  "Edit Labels": "Chỉnh sửa nhãn",
  Labels,
  "Create a new label": "Tạo nhãn mới",
  Menu,
  "Archived Tasks": "Công việc đã lưu trữ",
  "Archived Board Items": "Mục đã lưu trữ",
  "Change Background": "Thay đổi nền",
  "Change Workspace": "Đổi không gian làm việc",
  "No task found!": "Không tìm thấy công việc nào!",
  "No list found!": "Không tìm thấy danh sách nào!",
  Background,
  Board,
  Table,
  Dashboard,
  "Time Logs": "Nhật ký thời gian",
  Projects,
  List,
  Move,
  "This task is archived.": "Công việc này đã được lưu trữ.",
  "My Tasks": "Công việc của tôi",
  "Your Projects": "Dự án của bạn",
  "Workspace view": "Xem không gian làm việc",
  "Move Card": "Di chuyển thẻ",
  "Select a destination": "Chọn điểm đến",
  Project,
  Description,
  Checklist,
  "Add a new item": "Thêm mục mới",
  Attachments,
  "Remove Cover": "Xóa ảnh bìa",
  Comments,
  "Write a comment...": "Viết bình luận...",
  "Move Task": "Di chuyển công việc",
  Open,
  Assignees,
  Assignee,
  STOP,
  START,
  Attachment,
  Archive,
  "Revert Back": "Hoàn tác",
  "Time Count": "Thời gian đếm",
  "Recently Viewed": "Xem gần đây",
  Favorites,
  "Workspace Tasks": "Công việc không gian làm việc",
  "Team Members": "Thành viên nhóm",
  "My Workspaces": "Không gian làm việc của tôi",
  "Find tasks or projects": "Tìm công việc hoặc dự án",
  Report,
  Calendar,
  "Change Task Visibility": "Thay đổi quyền xem công việc",
  "Delete Project": "Xóa dự án",
  "Add a task": "Thêm công việc",
  "Move Left": "Di chuyển sang trái",
  "Move Right": "Di chuyển sang phải",
  "Search labels": "Tìm nhãn",
  "Project name": "Tên dự án",
  "Project Details": "Chi tiết dự án",
  Workspace,
  "No workspace found": "Không tìm thấy không gian làm việc",
  optional,
  "Workspace name": "Tên không gian làm việc",
  "Workspace Type": "Loại không gian làm việc",
  Website,
  "Workspace Description": "Mô tả không gian làm việc",
  "Invite Workspace members": "Mời thành viên vào không gian làm việc",
  Member,
  "Created At": "Tạo lúc",
  Action,
  "Invite Workspace": "Mời vào không gian làm việc",
  "Search User": "Tìm người dùng",
  "Enter a title for this task": "Nhập tiêu đề cho công việc này",
  "Add task": "Thêm công việc",
  "Add a new list": "Thêm danh sách mới",
  light,
  dark,
  Login
};
const __vite_glob_1_13 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Account,
  Action,
  Address,
  Admin,
  Archive,
  Assignee,
  Assignees,
  Attachment,
  Attachments,
  Background,
  Board,
  Calendar,
  Cancel,
  Checklist,
  Comments,
  Create,
  Created,
  Dashboard,
  Days,
  Delete,
  Description,
  Details,
  Email,
  Favicon,
  Favorites,
  Filter,
  Global,
  Hour,
  Hours,
  ID,
  Labels,
  Languages,
  List,
  Location,
  Login,
  Logo,
  Logout,
  Member,
  Members,
  Menu,
  Minute,
  Minutes,
  Move,
  Name,
  Next,
  Open,
  Password,
  Phone,
  Photo,
  Previous,
  Priority,
  Project,
  Projects,
  Recent,
  Report,
  Reset,
  Role,
  START,
  STOP,
  Save,
  Search,
  Settings,
  Slug,
  Starred,
  Submit,
  Table,
  Title,
  Types,
  Update,
  Updated,
  Users,
  Website,
  Workspace,
  Workspaces,
  dark,
  default: vi,
  light,
  optional
}, Symbol.toStringTag, { value: "Module" }));
async function resolvePageComponent(path, pages) {
  for (const p2 of Array.isArray(path) ? path : [path]) {
    const page = pages[p2];
    if (typeof page === "undefined") {
      continue;
    }
    return typeof page === "function" ? page() : page;
  }
  throw new Error(`Page not found: ${path}`);
}
function t() {
  return t = Object.assign ? Object.assign.bind() : function(t4) {
    for (var e2 = 1; e2 < arguments.length; e2++) {
      var r2 = arguments[e2];
      for (var n2 in r2)
        ({}).hasOwnProperty.call(r2, n2) && (t4[n2] = r2[n2]);
    }
    return t4;
  }, t.apply(null, arguments);
}
var e = String.prototype.replace, r = /%20/g, n = "RFC3986", o = { default: n, formatters: { RFC1738: function(t4) {
  return e.call(t4, r, "+");
}, RFC3986: function(t4) {
  return String(t4);
} }, RFC1738: "RFC1738" }, i = Object.prototype.hasOwnProperty, u = Array.isArray, a = function() {
  for (var t4 = [], e2 = 0; e2 < 256; ++e2)
    t4.push("%" + ((e2 < 16 ? "0" : "") + e2.toString(16)).toUpperCase());
  return t4;
}(), s = function(t4, e2) {
  for (var r2 = e2 && e2.plainObjects ? /* @__PURE__ */ Object.create(null) : {}, n2 = 0; n2 < t4.length; ++n2)
    void 0 !== t4[n2] && (r2[n2] = t4[n2]);
  return r2;
}, f = { arrayToObject: s, assign: function(t4, e2) {
  return Object.keys(e2).reduce(function(t5, r2) {
    return t5[r2] = e2[r2], t5;
  }, t4);
}, combine: function(t4, e2) {
  return [].concat(t4, e2);
}, compact: function(t4) {
  for (var e2 = [{ obj: { o: t4 }, prop: "o" }], r2 = [], n2 = 0; n2 < e2.length; ++n2)
    for (var o2 = e2[n2], i2 = o2.obj[o2.prop], a2 = Object.keys(i2), s2 = 0; s2 < a2.length; ++s2) {
      var f2 = a2[s2], c2 = i2[f2];
      "object" == typeof c2 && null !== c2 && -1 === r2.indexOf(c2) && (e2.push({ obj: i2, prop: f2 }), r2.push(c2));
    }
  return function(t5) {
    for (; t5.length > 1; ) {
      var e3 = t5.pop(), r3 = e3.obj[e3.prop];
      if (u(r3)) {
        for (var n3 = [], o3 = 0; o3 < r3.length; ++o3)
          void 0 !== r3[o3] && n3.push(r3[o3]);
        e3.obj[e3.prop] = n3;
      }
    }
  }(e2), t4;
}, decode: function(t4, e2, r2) {
  var n2 = t4.replace(/\+/g, " ");
  if ("iso-8859-1" === r2)
    return n2.replace(/%[0-9a-f]{2}/gi, unescape);
  try {
    return decodeURIComponent(n2);
  } catch (t5) {
    return n2;
  }
}, encode: function(t4, e2, r2, n2, i2) {
  if (0 === t4.length)
    return t4;
  var u2 = t4;
  if ("symbol" == typeof t4 ? u2 = Symbol.prototype.toString.call(t4) : "string" != typeof t4 && (u2 = String(t4)), "iso-8859-1" === r2)
    return escape(u2).replace(/%u[0-9a-f]{4}/gi, function(t5) {
      return "%26%23" + parseInt(t5.slice(2), 16) + "%3B";
    });
  for (var s2 = "", f2 = 0; f2 < u2.length; ++f2) {
    var c2 = u2.charCodeAt(f2);
    45 === c2 || 46 === c2 || 95 === c2 || 126 === c2 || c2 >= 48 && c2 <= 57 || c2 >= 65 && c2 <= 90 || c2 >= 97 && c2 <= 122 || i2 === o.RFC1738 && (40 === c2 || 41 === c2) ? s2 += u2.charAt(f2) : c2 < 128 ? s2 += a[c2] : c2 < 2048 ? s2 += a[192 | c2 >> 6] + a[128 | 63 & c2] : c2 < 55296 || c2 >= 57344 ? s2 += a[224 | c2 >> 12] + a[128 | c2 >> 6 & 63] + a[128 | 63 & c2] : (c2 = 65536 + ((1023 & c2) << 10 | 1023 & u2.charCodeAt(f2 += 1)), s2 += a[240 | c2 >> 18] + a[128 | c2 >> 12 & 63] + a[128 | c2 >> 6 & 63] + a[128 | 63 & c2]);
  }
  return s2;
}, isBuffer: function(t4) {
  return !(!t4 || "object" != typeof t4 || !(t4.constructor && t4.constructor.isBuffer && t4.constructor.isBuffer(t4)));
}, isRegExp: function(t4) {
  return "[object RegExp]" === Object.prototype.toString.call(t4);
}, maybeMap: function(t4, e2) {
  if (u(t4)) {
    for (var r2 = [], n2 = 0; n2 < t4.length; n2 += 1)
      r2.push(e2(t4[n2]));
    return r2;
  }
  return e2(t4);
}, merge: function t2(e2, r2, n2) {
  if (!r2)
    return e2;
  if ("object" != typeof r2) {
    if (u(e2))
      e2.push(r2);
    else {
      if (!e2 || "object" != typeof e2)
        return [e2, r2];
      (n2 && (n2.plainObjects || n2.allowPrototypes) || !i.call(Object.prototype, r2)) && (e2[r2] = true);
    }
    return e2;
  }
  if (!e2 || "object" != typeof e2)
    return [e2].concat(r2);
  var o2 = e2;
  return u(e2) && !u(r2) && (o2 = s(e2, n2)), u(e2) && u(r2) ? (r2.forEach(function(r3, o3) {
    if (i.call(e2, o3)) {
      var u2 = e2[o3];
      u2 && "object" == typeof u2 && r3 && "object" == typeof r3 ? e2[o3] = t2(u2, r3, n2) : e2.push(r3);
    } else
      e2[o3] = r3;
  }), e2) : Object.keys(r2).reduce(function(e3, o3) {
    var u2 = r2[o3];
    return e3[o3] = i.call(e3, o3) ? t2(e3[o3], u2, n2) : u2, e3;
  }, o2);
} }, c = Object.prototype.hasOwnProperty, l = { brackets: function(t4) {
  return t4 + "[]";
}, comma: "comma", indices: function(t4, e2) {
  return t4 + "[" + e2 + "]";
}, repeat: function(t4) {
  return t4;
} }, p = Array.isArray, h = String.prototype.split, y = Array.prototype.push, d = function(t4, e2) {
  y.apply(t4, p(e2) ? e2 : [e2]);
}, g = Date.prototype.toISOString, b = o.default, v = { addQueryPrefix: false, allowDots: false, charset: "utf-8", charsetSentinel: false, delimiter: "&", encode: true, encoder: f.encode, encodeValuesOnly: false, format: b, formatter: o.formatters[b], indices: false, serializeDate: function(t4) {
  return g.call(t4);
}, skipNulls: false, strictNullHandling: false }, m = function t3(e2, r2, n2, o2, i2, u2, a2, s2, c2, l2, y2, g2, b2, m2) {
  var j2, w2 = e2;
  if ("function" == typeof a2 ? w2 = a2(r2, w2) : w2 instanceof Date ? w2 = l2(w2) : "comma" === n2 && p(w2) && (w2 = f.maybeMap(w2, function(t4) {
    return t4 instanceof Date ? l2(t4) : t4;
  })), null === w2) {
    if (o2)
      return u2 && !b2 ? u2(r2, v.encoder, m2, "key", y2) : r2;
    w2 = "";
  }
  if ("string" == typeof (j2 = w2) || "number" == typeof j2 || "boolean" == typeof j2 || "symbol" == typeof j2 || "bigint" == typeof j2 || f.isBuffer(w2)) {
    if (u2) {
      var $2 = b2 ? r2 : u2(r2, v.encoder, m2, "key", y2);
      if ("comma" === n2 && b2) {
        for (var O2 = h.call(String(w2), ","), E2 = "", R2 = 0; R2 < O2.length; ++R2)
          E2 += (0 === R2 ? "" : ",") + g2(u2(O2[R2], v.encoder, m2, "value", y2));
        return [g2($2) + "=" + E2];
      }
      return [g2($2) + "=" + g2(u2(w2, v.encoder, m2, "value", y2))];
    }
    return [g2(r2) + "=" + g2(String(w2))];
  }
  var S2, x2 = [];
  if (void 0 === w2)
    return x2;
  if ("comma" === n2 && p(w2))
    S2 = [{ value: w2.length > 0 ? w2.join(",") || null : void 0 }];
  else if (p(a2))
    S2 = a2;
  else {
    var N2 = Object.keys(w2);
    S2 = s2 ? N2.sort(s2) : N2;
  }
  for (var T2 = 0; T2 < S2.length; ++T2) {
    var k2 = S2[T2], C = "object" == typeof k2 && void 0 !== k2.value ? k2.value : w2[k2];
    if (!i2 || null !== C) {
      var _ = p(w2) ? "function" == typeof n2 ? n2(r2, k2) : r2 : r2 + (c2 ? "." + k2 : "[" + k2 + "]");
      d(x2, t3(C, _, n2, o2, i2, u2, a2, s2, c2, l2, y2, g2, b2, m2));
    }
  }
  return x2;
}, j = Object.prototype.hasOwnProperty, w = Array.isArray, $ = { allowDots: false, allowPrototypes: false, arrayLimit: 20, charset: "utf-8", charsetSentinel: false, comma: false, decoder: f.decode, delimiter: "&", depth: 5, ignoreQueryPrefix: false, interpretNumericEntities: false, parameterLimit: 1e3, parseArrays: true, plainObjects: false, strictNullHandling: false }, O = function(t4) {
  return t4.replace(/&#(\d+);/g, function(t5, e2) {
    return String.fromCharCode(parseInt(e2, 10));
  });
}, E = function(t4, e2) {
  return t4 && "string" == typeof t4 && e2.comma && t4.indexOf(",") > -1 ? t4.split(",") : t4;
}, R = function(t4, e2, r2, n2) {
  if (t4) {
    var o2 = r2.allowDots ? t4.replace(/\.([^.[]+)/g, "[$1]") : t4, i2 = /(\[[^[\]]*])/g, u2 = r2.depth > 0 && /(\[[^[\]]*])/.exec(o2), a2 = u2 ? o2.slice(0, u2.index) : o2, s2 = [];
    if (a2) {
      if (!r2.plainObjects && j.call(Object.prototype, a2) && !r2.allowPrototypes)
        return;
      s2.push(a2);
    }
    for (var f2 = 0; r2.depth > 0 && null !== (u2 = i2.exec(o2)) && f2 < r2.depth; ) {
      if (f2 += 1, !r2.plainObjects && j.call(Object.prototype, u2[1].slice(1, -1)) && !r2.allowPrototypes)
        return;
      s2.push(u2[1]);
    }
    return u2 && s2.push("[" + o2.slice(u2.index) + "]"), function(t5, e3, r3, n3) {
      for (var o3 = n3 ? e3 : E(e3, r3), i3 = t5.length - 1; i3 >= 0; --i3) {
        var u3, a3 = t5[i3];
        if ("[]" === a3 && r3.parseArrays)
          u3 = [].concat(o3);
        else {
          u3 = r3.plainObjects ? /* @__PURE__ */ Object.create(null) : {};
          var s3 = "[" === a3.charAt(0) && "]" === a3.charAt(a3.length - 1) ? a3.slice(1, -1) : a3, f3 = parseInt(s3, 10);
          r3.parseArrays || "" !== s3 ? !isNaN(f3) && a3 !== s3 && String(f3) === s3 && f3 >= 0 && r3.parseArrays && f3 <= r3.arrayLimit ? (u3 = [])[f3] = o3 : "__proto__" !== s3 && (u3[s3] = o3) : u3 = { 0: o3 };
        }
        o3 = u3;
      }
      return o3;
    }(s2, e2, r2, n2);
  }
}, S = function(t4, e2) {
  var r2 = /* @__PURE__ */ function(t5) {
    return $;
  }();
  if ("" === t4 || null == t4)
    return r2.plainObjects ? /* @__PURE__ */ Object.create(null) : {};
  for (var n2 = "string" == typeof t4 ? function(t5, e3) {
    var r3, n3 = {}, o3 = (e3.ignoreQueryPrefix ? t5.replace(/^\?/, "") : t5).split(e3.delimiter, Infinity === e3.parameterLimit ? void 0 : e3.parameterLimit), i3 = -1, u3 = e3.charset;
    if (e3.charsetSentinel)
      for (r3 = 0; r3 < o3.length; ++r3)
        0 === o3[r3].indexOf("utf8=") && ("utf8=%E2%9C%93" === o3[r3] ? u3 = "utf-8" : "utf8=%26%2310003%3B" === o3[r3] && (u3 = "iso-8859-1"), i3 = r3, r3 = o3.length);
    for (r3 = 0; r3 < o3.length; ++r3)
      if (r3 !== i3) {
        var a3, s3, c2 = o3[r3], l2 = c2.indexOf("]="), p2 = -1 === l2 ? c2.indexOf("=") : l2 + 1;
        -1 === p2 ? (a3 = e3.decoder(c2, $.decoder, u3, "key"), s3 = e3.strictNullHandling ? null : "") : (a3 = e3.decoder(c2.slice(0, p2), $.decoder, u3, "key"), s3 = f.maybeMap(E(c2.slice(p2 + 1), e3), function(t6) {
          return e3.decoder(t6, $.decoder, u3, "value");
        })), s3 && e3.interpretNumericEntities && "iso-8859-1" === u3 && (s3 = O(s3)), c2.indexOf("[]=") > -1 && (s3 = w(s3) ? [s3] : s3), n3[a3] = j.call(n3, a3) ? f.combine(n3[a3], s3) : s3;
      }
    return n3;
  }(t4, r2) : t4, o2 = r2.plainObjects ? /* @__PURE__ */ Object.create(null) : {}, i2 = Object.keys(n2), u2 = 0; u2 < i2.length; ++u2) {
    var a2 = i2[u2], s2 = R(a2, n2[a2], r2, "string" == typeof t4);
    o2 = f.merge(o2, s2, r2);
  }
  return f.compact(o2);
};
class x {
  constructor(t4, e2, r2) {
    var n2, o2;
    this.name = t4, this.definition = e2, this.bindings = null != (n2 = e2.bindings) ? n2 : {}, this.wheres = null != (o2 = e2.wheres) ? o2 : {}, this.config = r2;
  }
  get template() {
    const t4 = `${this.origin}/${this.definition.uri}`.replace(/\/+$/, "");
    return "" === t4 ? "/" : t4;
  }
  get origin() {
    return this.config.absolute ? this.definition.domain ? `${this.config.url.match(/^\w+:\/\//)[0]}${this.definition.domain}${this.config.port ? `:${this.config.port}` : ""}` : this.config.url : "";
  }
  get parameterSegments() {
    var t4, e2;
    return null != (t4 = null == (e2 = this.template.match(/{[^}?]+\??}/g)) ? void 0 : e2.map((t5) => ({ name: t5.replace(/{|\??}/g, ""), required: !/\?}$/.test(t5) }))) ? t4 : [];
  }
  matchesUrl(t4) {
    var e2;
    if (!this.definition.methods.includes("GET"))
      return false;
    const r2 = this.template.replace(/[.*+$()[\]]/g, "\\$&").replace(/(\/?){([^}?]*)(\??)}/g, (t5, e3, r3, n3) => {
      var o3;
      const i3 = `(?<${r3}>${(null == (o3 = this.wheres[r3]) ? void 0 : o3.replace(/(^\^)|(\$$)/g, "")) || "[^/?]+"})`;
      return n3 ? `(${e3}${i3})?` : `${e3}${i3}`;
    }).replace(/^\w+:\/\//, ""), [n2, o2] = t4.replace(/^\w+:\/\//, "").split("?"), i2 = null != (e2 = new RegExp(`^${r2}/?$`).exec(n2)) ? e2 : new RegExp(`^${r2}/?$`).exec(decodeURI(n2));
    if (i2) {
      for (const t5 in i2.groups)
        i2.groups[t5] = "string" == typeof i2.groups[t5] ? decodeURIComponent(i2.groups[t5]) : i2.groups[t5];
      return { params: i2.groups, query: S(o2) };
    }
    return false;
  }
  compile(t4) {
    return this.parameterSegments.length ? this.template.replace(/{([^}?]+)(\??)}/g, (e2, r2, n2) => {
      var o2, i2;
      if (!n2 && [null, void 0].includes(t4[r2]))
        throw new Error(`Ziggy error: '${r2}' parameter is required for route '${this.name}'.`);
      if (this.wheres[r2] && !new RegExp(`^${n2 ? `(${this.wheres[r2]})?` : this.wheres[r2]}$`).test(null != (i2 = t4[r2]) ? i2 : ""))
        throw new Error(`Ziggy error: '${r2}' parameter '${t4[r2]}' does not match required format '${this.wheres[r2]}' for route '${this.name}'.`);
      return encodeURI(null != (o2 = t4[r2]) ? o2 : "").replace(/%7C/g, "|").replace(/%25/g, "%").replace(/\$/g, "%24");
    }).replace(this.config.absolute ? /(\.[^/]+?)(\/\/)/ : /(^)(\/\/)/, "$1/").replace(/\/+$/, "") : this.template;
  }
}
class N extends String {
  constructor(e2, r2, n2 = true, o2) {
    if (super(), this.t = null != o2 ? o2 : "undefined" != typeof Ziggy ? Ziggy : null == globalThis ? void 0 : globalThis.Ziggy, this.t = t({}, this.t, { absolute: n2 }), e2) {
      if (!this.t.routes[e2])
        throw new Error(`Ziggy error: route '${e2}' is not in the route list.`);
      this.i = new x(e2, this.t.routes[e2], this.t), this.u = this.l(r2);
    }
  }
  toString() {
    const e2 = Object.keys(this.u).filter((t4) => !this.i.parameterSegments.some(({ name: e3 }) => e3 === t4)).filter((t4) => "_query" !== t4).reduce((e3, r2) => t({}, e3, { [r2]: this.u[r2] }), {});
    return this.i.compile(this.u) + function(t4, e3) {
      var r2, n2 = t4, i2 = function(t5) {
        if (!t5)
          return v;
        if (null != t5.encoder && "function" != typeof t5.encoder)
          throw new TypeError("Encoder has to be a function.");
        var e4 = t5.charset || v.charset;
        if (void 0 !== t5.charset && "utf-8" !== t5.charset && "iso-8859-1" !== t5.charset)
          throw new TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");
        var r3 = o.default;
        if (void 0 !== t5.format) {
          if (!c.call(o.formatters, t5.format))
            throw new TypeError("Unknown format option provided.");
          r3 = t5.format;
        }
        var n3 = o.formatters[r3], i3 = v.filter;
        return ("function" == typeof t5.filter || p(t5.filter)) && (i3 = t5.filter), { addQueryPrefix: "boolean" == typeof t5.addQueryPrefix ? t5.addQueryPrefix : v.addQueryPrefix, allowDots: void 0 === t5.allowDots ? v.allowDots : !!t5.allowDots, charset: e4, charsetSentinel: "boolean" == typeof t5.charsetSentinel ? t5.charsetSentinel : v.charsetSentinel, delimiter: void 0 === t5.delimiter ? v.delimiter : t5.delimiter, encode: "boolean" == typeof t5.encode ? t5.encode : v.encode, encoder: "function" == typeof t5.encoder ? t5.encoder : v.encoder, encodeValuesOnly: "boolean" == typeof t5.encodeValuesOnly ? t5.encodeValuesOnly : v.encodeValuesOnly, filter: i3, format: r3, formatter: n3, serializeDate: "function" == typeof t5.serializeDate ? t5.serializeDate : v.serializeDate, skipNulls: "boolean" == typeof t5.skipNulls ? t5.skipNulls : v.skipNulls, sort: "function" == typeof t5.sort ? t5.sort : null, strictNullHandling: "boolean" == typeof t5.strictNullHandling ? t5.strictNullHandling : v.strictNullHandling };
      }(e3);
      "function" == typeof i2.filter ? n2 = (0, i2.filter)("", n2) : p(i2.filter) && (r2 = i2.filter);
      var u2 = [];
      if ("object" != typeof n2 || null === n2)
        return "";
      var a2 = l[e3 && e3.arrayFormat in l ? e3.arrayFormat : e3 && "indices" in e3 ? e3.indices ? "indices" : "repeat" : "indices"];
      r2 || (r2 = Object.keys(n2)), i2.sort && r2.sort(i2.sort);
      for (var s2 = 0; s2 < r2.length; ++s2) {
        var f2 = r2[s2];
        i2.skipNulls && null === n2[f2] || d(u2, m(n2[f2], f2, a2, i2.strictNullHandling, i2.skipNulls, i2.encode ? i2.encoder : null, i2.filter, i2.sort, i2.allowDots, i2.serializeDate, i2.format, i2.formatter, i2.encodeValuesOnly, i2.charset));
      }
      var h2 = u2.join(i2.delimiter), y2 = true === i2.addQueryPrefix ? "?" : "";
      return i2.charsetSentinel && (y2 += "iso-8859-1" === i2.charset ? "utf8=%26%2310003%3B&" : "utf8=%E2%9C%93&"), h2.length > 0 ? y2 + h2 : "";
    }(t({}, e2, this.u._query), { addQueryPrefix: true, arrayFormat: "indices", encodeValuesOnly: true, skipNulls: true, encoder: (t4, e3) => "boolean" == typeof t4 ? Number(t4) : e3(t4) });
  }
  p(e2) {
    e2 ? this.t.absolute && e2.startsWith("/") && (e2 = this.h().host + e2) : e2 = this.v();
    let r2 = {};
    const [n2, o2] = Object.entries(this.t.routes).find(([t4, n3]) => r2 = new x(t4, n3, this.t).matchesUrl(e2)) || [void 0, void 0];
    return t({ name: n2 }, r2, { route: o2 });
  }
  v() {
    const { host: t4, pathname: e2, search: r2 } = this.h();
    return (this.t.absolute ? t4 + e2 : e2.replace(this.t.url.replace(/^\w*:\/\/[^/]+/, ""), "").replace(/^\/+/, "/")) + r2;
  }
  current(e2, r2) {
    const { name: n2, params: o2, query: i2, route: u2 } = this.p();
    if (!e2)
      return n2;
    const a2 = new RegExp(`^${e2.replace(/\./g, "\\.").replace(/\*/g, ".*")}$`).test(n2);
    if ([null, void 0].includes(r2) || !a2)
      return a2;
    const s2 = new x(n2, u2, this.t);
    r2 = this.l(r2, s2);
    const f2 = t({}, o2, i2);
    if (Object.values(r2).every((t4) => !t4) && !Object.values(f2).some((t4) => void 0 !== t4))
      return true;
    const c2 = (t4, e3) => Object.entries(t4).every(([t5, r3]) => Array.isArray(r3) && Array.isArray(e3[t5]) ? r3.every((r4) => e3[t5].includes(r4)) : "object" == typeof r3 && "object" == typeof e3[t5] && null !== r3 && null !== e3[t5] ? c2(r3, e3[t5]) : e3[t5] == r3);
    return c2(r2, f2);
  }
  h() {
    var t4, e2, r2, n2, o2, i2;
    const { host: u2 = "", pathname: a2 = "", search: s2 = "" } = "undefined" != typeof window ? window.location : {};
    return { host: null != (t4 = null == (e2 = this.t.location) ? void 0 : e2.host) ? t4 : u2, pathname: null != (r2 = null == (n2 = this.t.location) ? void 0 : n2.pathname) ? r2 : a2, search: null != (o2 = null == (i2 = this.t.location) ? void 0 : i2.search) ? o2 : s2 };
  }
  get params() {
    const { params: e2, query: r2 } = this.p();
    return t({}, e2, r2);
  }
  get routeParams() {
    return this.p().params;
  }
  get queryParams() {
    return this.p().query;
  }
  has(t4) {
    return this.t.routes.hasOwnProperty(t4);
  }
  l(e2 = {}, r2 = this.i) {
    null != e2 || (e2 = {}), e2 = ["string", "number"].includes(typeof e2) ? [e2] : e2;
    const n2 = r2.parameterSegments.filter(({ name: t4 }) => !this.t.defaults[t4]);
    return Array.isArray(e2) ? e2 = e2.reduce((e3, r3, o2) => t({}, e3, n2[o2] ? { [n2[o2].name]: r3 } : "object" == typeof r3 ? r3 : { [r3]: "" }), {}) : 1 !== n2.length || e2[n2[0].name] || !e2.hasOwnProperty(Object.values(r2.bindings)[0]) && !e2.hasOwnProperty("id") || (e2 = { [n2[0].name]: e2 }), t({}, this.m(r2), this.j(e2, r2));
  }
  m(e2) {
    return e2.parameterSegments.filter(({ name: t4 }) => this.t.defaults[t4]).reduce((e3, { name: r2 }, n2) => t({}, e3, { [r2]: this.t.defaults[r2] }), {});
  }
  j(e2, { bindings: r2, parameterSegments: n2 }) {
    return Object.entries(e2).reduce((e3, [o2, i2]) => {
      if (!i2 || "object" != typeof i2 || Array.isArray(i2) || !n2.some(({ name: t4 }) => t4 === o2))
        return t({}, e3, { [o2]: i2 });
      if (!i2.hasOwnProperty(r2[o2])) {
        if (!i2.hasOwnProperty("id"))
          throw new Error(`Ziggy error: object passed as '${o2}' parameter is missing route model binding key '${r2[o2]}'.`);
        r2[o2] = "id";
      }
      return t({}, e3, { [o2]: i2[r2[o2]] });
    }, {});
  }
  valueOf() {
    return this.toString();
  }
}
function T(t4, e2, r2, n2) {
  const o2 = new N(t4, e2, r2, n2);
  return t4 ? o2.toString() : o2;
}
const k = { install(t4, e2) {
  const r2 = (t5, r3, n2, o2 = e2) => T(t5, r3, n2, o2);
  parseInt(t4.version) > 2 ? (t4.config.globalProperties.route = r2, t4.provide("route", r2)) : t4.mixin({ methods: { route: r2 } });
} };
const appName = "Pro Task";
createServer(
  (page) => createInertiaApp({
    page,
    render: renderToString,
    title: (title) => `${title} - ${appName}`,
    resolve: (name) => resolvePageComponent(`./Pages/${name}.vue`, /* @__PURE__ */ Object.assign({ "./Pages/Auth/ForgotPassword.vue": () => import("./assets/ForgotPassword-DTn0K4E2.js"), "./Pages/Auth/ForgotPasswordInput.vue": () => import("./assets/ForgotPasswordInput-LyM_z8aC.js"), "./Pages/Auth/Login.vue": () => import("./assets/Login-BCvPgF0N.js"), "./Pages/Auth/Register.vue": () => import("./assets/Register-15oan7df.js"), "./Pages/Dashboard/Index.vue": () => import("./assets/Index-CF7HbR4j.js"), "./Pages/EmailTemplates/Edit.vue": () => import("./assets/Edit-B4HybH0d.js"), "./Pages/EmailTemplates/Index.vue": () => import("./assets/Index-BIRA3OjF.js"), "./Pages/Error.vue": () => import("./assets/Error-TMrBdlSY.js"), "./Pages/Labels/Create.vue": () => import("./assets/Create-DhJWqYYz.js"), "./Pages/Labels/Edit.vue": () => import("./assets/Edit-ClA6k5Tx.js"), "./Pages/Labels/Index.vue": () => import("./assets/Index-mzyJIklJ.js"), "./Pages/Languages/Create.vue": () => import("./assets/Create-CiC-ayan.js"), "./Pages/Languages/Edit.vue": () => import("./assets/Edit-DjIY8UpJ.js"), "./Pages/Languages/Index.vue": () => import("./assets/Index-DZYqR9Uk.js"), "./Pages/Projects/Calendar.vue": () => import("./assets/Calendar-DWAE4Jww.js"), "./Pages/Projects/Dashboard.vue": () => import("./assets/Dashboard-H2_1dCYt.js"), "./Pages/Projects/Index.vue": () => import("./assets/Index-6Z9CrZZ-.js"), "./Pages/Projects/Na.vue": () => import("./assets/Na-BB8qSBCY.js"), "./Pages/Projects/Table.vue": () => import("./assets/Table-XrjoMFyl.js"), "./Pages/Projects/Timer.vue": () => import("./assets/Timer-IGociQWt.js"), "./Pages/Projects/View.vue": () => import("./assets/View-BIGG9OIY.js"), "./Pages/Roles/Create.vue": () => import("./assets/Create-090Uko5P.js"), "./Pages/Roles/Edit.vue": () => import("./assets/Edit-BBZxyOZo.js"), "./Pages/Roles/Index.vue": () => import("./assets/Index-BtQatBhE.js"), "./Pages/Settings/Index.vue": () => import("./assets/Index-Cce0Sfx9.js"), "./Pages/Settings/PreMadeList.vue": () => import("./assets/PreMadeList-DEqwM8YY.js"), "./Pages/Settings/Smtp.vue": () => import("./assets/Smtp-D2h2srTM.js"), "./Pages/Settings/Update.vue": () => import("./assets/Update-C65J25lS.js"), "./Pages/Users/Create.vue": () => import("./assets/Create-DU0epj8P.js"), "./Pages/Users/Edit.vue": () => import("./assets/Edit-CNVz9Aky.js"), "./Pages/Users/EditProfile.vue": () => import("./assets/EditProfile-D_4RENDF.js"), "./Pages/Users/Index.vue": () => import("./assets/Index-Bzx8x5xa.js"), "./Pages/WorkspaceTypes/Create.vue": () => import("./assets/Create-DED9ee6o.js"), "./Pages/WorkspaceTypes/Edit.vue": () => import("./assets/Edit-D2lMHQGH.js"), "./Pages/WorkspaceTypes/Index.vue": () => import("./assets/Index-CsgC8Zuu.js"), "./Pages/Workspaces/Members.vue": () => import("./assets/Members-mBeIm0_i.js"), "./Pages/Workspaces/Table.vue": () => import("./assets/Table-ImogpO_x.js"), "./Pages/Workspaces/View.vue": () => import("./assets/View-DNd8D3JL.js") })),
    setup({ App, props, plugin }) {
      return createSSRApp({ render: () => h$1(App, props) }).use(plugin).use(k, {
        ...page.props.ziggy,
        location: new URL(page.props.ziggy.location)
      }).use(i18nVue, {
        lang: "pt",
        resolve: (lang) => {
          const langs = /* @__PURE__ */ Object.assign({ "../../lang/bd.json": __vite_glob_1_0, "../../lang/cn.json": __vite_glob_1_1, "../../lang/de.json": __vite_glob_1_2, "../../lang/en.json": __vite_glob_1_3, "../../lang/es.json": __vite_glob_1_4, "../../lang/it.json": __vite_glob_1_5, "../../lang/nl.json": __vite_glob_1_6, "../../lang/php_en.json": __vite_glob_1_7, "../../lang/pt.json": __vite_glob_1_8, "../../lang/ro.json": __vite_glob_1_9, "../../lang/sa.json": __vite_glob_1_10, "../../lang/se.json": __vite_glob_1_11, "../../lang/tr.json": __vite_glob_1_12, "../../lang/vi.json": __vite_glob_1_13 });
          return langs[`../../lang/${lang}.json`].default;
        }
      });
    }
  })
);
