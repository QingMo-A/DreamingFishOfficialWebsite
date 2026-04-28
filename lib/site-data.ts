import {
  Blocks,
  Compass,
  Hammer,
  Landmark,
  Map,
  MessageSquareText,
  Pickaxe,
  Swords
} from "lucide-react";

export const navItems = [
  { label: "首页", href: "#home" },
  { label: "服务器介绍", href: "#about" },
  { label: "玩法特色", href: "#features" },
  { label: "模组列表", href: "#mods" },
  { label: "加入服务器", href: "#join" },
  { label: "玩家作品", href: "#gallery" },
  { label: "更新日志", href: "#changelog" },
  { label: "论坛", href: "https://forum.dreamingfish.cn", external: true }
];

export const heroStats = ["Minecraft 1.20.1", "合作多模组生存", "长期周目", "社区论坛开放中"];

export const aboutCards = [
  {
    title: "长期运营",
    description: "不是开几天就结束，而是围绕玩家社区持续维护。"
  },
  {
    title: "合作导向",
    description: "鼓励玩家共同建设、互相交易、组队探索。"
  },
  {
    title: "内容沉淀",
    description: "攻略、作品、公告和反馈都会通过论坛长期保存。"
  }
];

export const features = [
  {
    title: "合作生存",
    description: "玩家共同开荒、规划资源、建设基地，而不是孤立地各玩各的。",
    icon: Pickaxe
  },
  {
    title: "多模组探索",
    description: "科技、建筑、冒险、装饰和世界生成内容共同构成更长的发展路线。",
    icon: Compass
  },
  {
    title: "城镇与公共工程",
    description: "鼓励玩家修建道路、主城、交通系统、公共机器和大型工程。",
    icon: Landmark
  },
  {
    title: "玩家经济",
    description: "支持资源交换、委托建设、玩家商店和社区协作。",
    icon: Blocks
  },
  {
    title: "活动与挑战",
    description: "定期开放限时活动、建筑赛、探索任务和特殊挑战。",
    icon: Swords
  },
  {
    title: "论坛社区",
    description: "攻略、作品展示、BUG 反馈、组队招募和更新日志都会沉淀在论坛中。",
    icon: MessageSquareText
  }
];

export const modCategories = ["全部", "科技自动化", "建筑装饰", "世界探索", "冒险战斗", "性能优化", "辅助体验"];

export const mods = [
  {
    name: "Create",
    category: "科技自动化",
    description: "使用机械动力构建传送带、工厂和自动化产线。",
    isCore: true
  },
  {
    name: "Farmer's Delight",
    category: "辅助体验",
    description: "扩展食物、烹饪和农业体验，让生存更有生活感。",
    isCore: false
  },
  {
    name: "Biomes O' Plenty",
    category: "世界探索",
    description: "增加大量新的生物群系，让探索过程更丰富。",
    isCore: true
  },
  {
    name: "Supplementaries",
    category: "建筑装饰",
    description: "提供大量实用且自然融入原版风格的装饰与功能方块。",
    isCore: false
  },
  {
    name: "JourneyMap",
    category: "辅助体验",
    description: "提供地图与路径记录，方便玩家探索和协作。",
    isCore: false
  },
  {
    name: "Better Combat",
    category: "冒险战斗",
    description: "优化战斗动作和手感，让冒险过程更流畅。",
    isCore: false
  }
];

export const joinSteps = [
  {
    title: "下载启动器",
    description: "推荐使用 PCL2 或 HMCL 启动器。"
  },
  {
    title: "导入整合包",
    description: "下载梦鱼服专用整合包，并在启动器中导入。"
  },
  {
    title: "申请白名单",
    description: "在论坛或社群中提交你的 Minecraft ID。"
  },
  {
    title: "复制服务器地址",
    description: "点击按钮复制 mc.dreamingfish.cn，并添加到多人游戏。"
  },
  {
    title: "进入服务器",
    description: "完成准备后，进入梦鱼服，与其他玩家一起开始生存。"
  }
];

export const galleryItems = [
  { title: "晨曦下的主城", author: "DreamingFish Team", image: "/images/gallery/city.webp", type: "建筑" },
  { title: "山谷工业区", author: "玩家投稿", image: "/images/gallery/factory.webp", type: "科技" },
  { title: "海边小镇", author: "玩家投稿", image: "/images/gallery/town.webp", type: "建筑" },
  { title: "远征合影", author: "玩家活动", image: "/images/gallery/group.webp", type: "活动" }
];

export const changelog = [
  {
    date: "2026.04.28",
    title: "官网展示页启动",
    description: "梦鱼服官网首页结构与视觉方向确定，论坛规划同步开始。",
    tag: "官网"
  },
  {
    date: "2026.04.25",
    title: "玩法方向调整",
    description: "服务器确定以合作多模组生存为核心，强调长期周目和社区沉淀。",
    tag: "服务器"
  },
  {
    date: "2026.04.20",
    title: "核心模组初步确定",
    description: "围绕科技、建筑、探索和辅助体验进行第一轮模组筛选。",
    tag: "模组"
  },
  {
    date: "2026.04.15",
    title: "梦鱼服项目启动",
    description: "DreamingFish 服务器项目正式开始规划。",
    tag: "项目"
  }
];

export const footerLinks = [
  { label: "加入服务器", href: "#join" },
  { label: "论坛", href: "https://forum.dreamingfish.cn" },
  { label: "更新日志", href: "#changelog" },
  { label: "玩家作品", href: "#gallery" }
];

export const sectionMotion = {
  hidden: { opacity: 0, y: 34 },
  visible: { opacity: 1, y: 0 }
};

export const cardContainerMotion = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08
    }
  }
};

export const cardMotion = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 }
};
