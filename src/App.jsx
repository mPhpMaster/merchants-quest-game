import React, { useState, useEffect } from 'react';
import useSound from 'use-sound';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

import {
  AchievementsPanel,
  Actions,
  Businesses,
  Event,
  GameOver,
  Inventory,
  LanguageSwitcher,
  Menu,
  Notifications,
  RecentEvents,
  Stats,
  StatsPanel,
  Tooltip,
  QuestPanel,
} from './components';

import clickSound from '/click.mp3';
import moneySound from '/money.mp3';
import dayEndSound from '/day-end.mp3';
import eventSound from '/event.mp3';

const MerchantsQuest = () => {
  const [gameState, setGameState] = useState('menu');
  const [day, setDay] = useState(1);
  const [money, setMoney] = useState(1000);
  const [health, setHealth] = useState(100);
  const [reputation, setReputation] = useState(50);
  const [inventory, setInventory] = useState({});
  const [businesses, setBusinesses] = useState([]);
  const [currentEvent, setCurrentEvent] = useState(null);
  const [eventHistory, setEventHistory] = useState([]);
  const [highScore, setHighScore] = useState(0);
  const [totalProfit, setTotalProfit] = useState(0);
  const [message, setMessage] = useState(null);
  const [achievements, setAchievements] = useState([]);
  const [staff, setStaff] = useState(0);
  const [difficulty, setDifficulty] = useState('normal');
  const [marketPrices, setMarketPrices] = useState({
    wheat: 50, iron: 100, cloth: 70, spices: 150, wine: 120
  });
  const [prestige, setPrestige] = useState(0);
  const [language, setLanguage] = useState('en');
  const [debtDays, setDebtDays] = useState(0); // Track days in debt
  const [notifications, setNotifications] = useState([]);
  const [showTooltips, setShowTooltips] = useState(true);
  const [gameSpeed, setGameSpeed] = useState(1);
  const [lastAutoSave, setLastAutoSave] = useState(null);
  const [autoSave, setAutoSave] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [lastSaveTime, setLastSaveTime] = useState(null);
  const [gameMode, setGameMode] = useState('standard'); // standard, endless, speedrun
  const [currentQuest, setCurrentQuest] = useState(null);
  const [completedQuests, setCompletedQuests] = useState([]);

  const [playClick] = useSound(clickSound, { soundEnabled });
  const [playMoney] = useSound(moneySound, { soundEnabled });
  const [playDayEnd] = useSound(dayEndSound, { soundEnabled });
  const [playEvent] = useSound(eventSound, { soundEnabled });

  // Load game data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('merchantsQuestData');
    if (savedData) {
      const data = JSON.parse(savedData);
      setHighScore(data.highScore || 0);
      setPrestige(data.prestige || 0);
      setLanguage(data.language || 'en');
    }
  }, []);

  // Save high score and prestige to localStorage whenever they change
  useEffect(() => {
    const dataToSave = {
      highScore,
      prestige,
      language
    };
    localStorage.setItem('merchantsQuestData', JSON.stringify(dataToSave));
  }, [highScore, prestige, language]);

  // Auto-save game state every 5 minutes
  useEffect(() => {
    if (gameState === 'playing') {
      const autoSaveInterval = setInterval(() => {
        const gameData = {
          day, money, health, reputation, inventory, businesses,
          eventHistory, totalProfit, achievements, staff, difficulty,
          marketPrices, debtDays, gameState
        };
        localStorage.setItem('merchantsQuestAutoSave', JSON.stringify(gameData));
        setLastAutoSave(new Date());
        addNotification('💾 Auto-saved', 'info');
      }, 300000); // 5 minutes

      return () => clearInterval(autoSaveInterval);
    }
  }, [gameState, day, money, health, reputation, inventory, businesses, eventHistory, totalProfit, achievements, staff, difficulty, marketPrices, debtDays]);

  const translations = {
    en: {
      title: "⚔️ MERCHANT'S QUEST",
      subtitle: "Roguelike Business Tycoon",
      challenge: "📜 The Challenge",
      description: "Build your merchant empire in a dangerous world!",
      features: ["🏪 Build 7 Business Types - Including factories & libraries", "👥 Hire Staff - Workers boost income & health", "💹 Dynamic Markets - Prices fluctuate each day", "📊 Difficulty Modes - Easy, Normal, or Hard", "🎖️ 10 Achievements - Race to unlock them all"],
      // Events descriptions
      merchantCaravanTitle: "🚚 Merchant Caravan",
      merchantCaravanDesc: "A traveling merchant offers goods!",
      festivalDemandTitle: "🎪 Festival Demand",
      festivalDemandDesc: "High demand for goods!",
      stormWarningTitle: "⚡ Storm Warning",
      stormWarningDesc: "A storm approaches!",
      royalTaxTitle: "👑 Royal Tax Collector",
      royalTaxDesc: "Taxes are due!",
      healthCrisisTitle: "🤕 Health Crisis",
      healthCrisisDesc: "You feel unwell!",
      investmentTitle: "💡 Investment",
      investmentDesc: "Risky investment!",
      competitionTitle: "🏆 Competition",
      competitionDesc: "Business competition!",
      fireTitle: "🔥 Fire!",
      fireDesc: "Fire threatens businesses!",
      guildTitle: "🌟 Guild",
      guildDesc: "Join merchant guild!",
      marketBoomTitle: "📈 Market Boom",
      marketBoomDesc: "Economic prosperity!",
      mergerOfferTitle: "💼 Merger Offer",
      mergerOfferDesc: "A competitor wants to merge!",
      talentScoutTitle: "👥 Talent Scout",
      talentScoutDesc: "A skilled worker seeks employment!",
      floodTitle: "🌊 Flood",
      floodDesc: "Flooding damages infrastructure!",
      artifactTitle: "🎁 Rare Artifact",
      artifactDesc: "You find a valuable artifact!",
      fortuneTitle: "🔮 Fortune Teller",
      fortuneDesc: "Get a glimpse into your future!",
      sponsorshipTitle: "⭐ Noble Sponsorship",
      sponsorshipDesc: "A noble offers patronage!",
      difficulty: "Difficulty:",
      day: "Day",
      gold: "Gold",
      staff: "Staff",
      health: "Health",
      reputation: "Reputation",
      highScore: "🏆 High Score:",
      prestigeLevel: "✨ Prestige Level:",
      beginQuest: "📈 BEGIN QUEST",
      buildBusiness: "🏗️ Build Business",
      endDay: "⏭️ END DAY",
      businesses: "Businesses:",
      noBusiness: "No businesses yet. Build one!",
      inventory: "📦 Inventory",
      inventoryEmpty: "Empty",
      stats: "📊 Stats",
      totalProfit: "Total Profit:",
      score: "Score:",
      dailyNet: "Daily Net:",
      recentEvents: "📜 Recent Events",
      achievements: "Achievements:",
      achieveGoal: "Achieve milestones!",
      youDied: "💀 YOU DIED",
      bankrupt: "💸 BANKRUPT",
      healthOut: "Health ran out on day",
      outOfMoney: "Out of money on day",
      finalStats: "📊 Final Stats",
      days: "Days:",
      finalScore: "Final Score:",
      newHighScore: "🏆 NEW HIGH SCORE! 🏆",
      tryAgain: "🔄 TRY AGAIN",
      notEnoughMoney: "❌ Not enough money!",
      dayComplete: "💰 Day complete! Net:",
      built: "🏗️ Built",
      levelUp: "⬆️ Upgraded to level",
      upkeep: "-{cost}g upkeep",
      prestigeEarned: "✨ Prestige +1",
      prestigeBenefit: "Starting bonuses: +100g, +5 rep per prestige level",
      // Difficulty modes
      easy: "easy",
      normal: "normal",
      hard: "hard",
      // UI Labels
      incomePerDay: "+{income}g/day",
      upgradeButton: "⬆️ {cost}g",
      dailyIncome: "+{income}g/day",
      confirm: "Confirm",
      cancel: "Cancel",
      manage: "Manage",
      cost: "Cost:",
      level: "Level",
      sell: "Sell",
      price: "Price:",
      quantity: "Quantity:",
      market: "Market",
      // Business levels
      buildBusinessHeader: "🏗️ Build Business",
      businessesSection: "🏪 Businesses",
      inventorySection: "📦 Inventory",
      statsSection: "📊 Stats",
      achievementsSection: "🎖️ Achievements",
      // Game over states
      gameOver: "Game Over",
      // Additional labels
      upkeepLabel: "upkeep",
      dayLabel: "Day",
      sellLabel: "Sell",
      buyLabel: "Buy",
      levelSuffix: "Lv.",
      endDayButton: "END DAY {day}",
      costLabel: "Cost:",
      // Events
      merchantCaravan: "🚚 Merchant Caravan",
      buyWheat: "Buy Wheat (40g)",
      buyIron: "Buy Iron (80g)",
      pass: "Pass",
      festivalDemand: "🎪 Festival Demand",
      festivalDesc: "High demand for goods!",
      sellWheatPlus: "Sell all Wheat (+50%)",
      sellWinePlus: "Sell all Wine (+80%)",
      keepInventory: "Keep inventory",
      stormWarning: "⚡ Storm Warning",
      stormDesc: "A storm approaches!",
      protectCost: "Protect (100g)",
      riskIt: "Risk it",
      royalTax: "👑 Royal Tax Collector",
      taxDesc: "Taxes are due!",
      payTax: "Pay (20%)",
      bribe: "Bribe (150g)",
      refuse: "Refuse",
      healthCrisis: "🤕 Health Crisis",
      crisisDesc: "You feel unwell!",
      doctor: "Doctor (200g)",
      rest: "Rest",
      ignore: "Ignore",
      // More events
      investment: "💡 Investment",
      invest: "Invest (300g)",
      skip: "Skip",
      competition: "🏆 Competition",
      enter: "Enter (100g)",
      firefighters: "Firefighters (250g)",
      fight: "Fight",
      guild: "🌟 Guild",
      join: "Join (200g)",
      marketBoom: "📈 Market Boom",
      boomDesc: "Economic prosperity!",
      expand: "Expand (500g)",
      safe: "Safe",
      merger: "💼 Merger Offer",
      mergerDesc: "A competitor wants to merge!",
      accept: "Accept (gain 300g)",
      talentScout: "👨‍💼 Talent Scout",
      talentDesc: "Talented person wants to work for you!",
      rareArtifact: "✨ Rare Artifact",
      fortuneTeller: "🔮 Fortune Teller",
      payFortune: "Pay (80g)",
      nobleSponsorship: "👸 Noble Sponsorship",
      sponsorDesc: "A noble family wants to sponsor you!",
      accept2: "Accept",
      flood: "🌊 Flood",
      sandbags: "Sandbags (150g)",
      flooded: "⛈️ Flooding",
      acquiredWheat: "📦 Acquired wheat",
      acquiredIron: "📦 Acquired iron",
      protected: "✅ Protected!",
      lostBusiness: "💥 Lost a business!",
      safeMsg: "🍀 Safe!",
      // Event choices
      buyWheatChoice: "Buy Wheat (40g)",
      buyIronChoice: "Buy Iron (80g)",
      passChoice: "Pass",
      sellWheatChoice: "Sell all Wheat (+50%)",
      sellWineChoice: "Sell all Wine (+80%)",
      keepInventoryChoice: "Keep inventory",
      protectChoice: "Protect (100g)",
      riskItChoice: "Risk it",
      payTaxChoice: "Pay (20%)",
      bribeChoice: "Bribe (150g)",
      refuseChoice: "Refuse",
      doctorChoice: "Doctor (200g)",
      restChoice: "Rest",
      ignoreChoice: "Ignore",
      investChoice: "Invest (300g)",
      skipChoice: "Skip",
      enterChoice: "Enter (100g)",
      firefightersChoice: "Firefighters (250g)",
      fightChoice: "Fight",
      joinChoice: "Join (200g)",
      expandChoice: "Expand (500g)",
      safeChoice: "Safe",
      acceptChoice: "Accept (gain 300g)",
      talentHireChoice: "Hire (100g)",
      buyChoice: "Buy",
      fortunePayChoice: "Pay (80g)",
      acceptChoice2: "Accept",
      sandbagsChoice: "Sandbags (150g)",
      // Event messages
      soldWheats: "💰 Sold wheat!",
      soldWine: "💰 Sold wine!",
      safeChoiceMsg: "Safe choice",
      repPlus10: "👑 Rep +10!",
      accepted: "🤝 Accepted!",
      caught: "😠 Caught!",
      repMinus15: "📉 Rep -15!",
      healed: "💚 Healed!",
      better: "😴 Better!",
      worse: "😷 Worse!",
      plus700g: "💰 +700g!",
      lost: "💸 Lost!",
      won: "🏆 Won!",
      contained: "🚒 Contained!",
      missedIt: "Missed it!",
      merged: "📊 Merged!",
      promoted: "⬆️ Promoted!",
      wealthIncreased: "💎 Wealth increased!",
      noblesSupport: "👸 Noble support!",
      stayIndependent: "Stay independent",
      good: "Good luck!",
      needGold: "Need {cost}g",
      totalProfitLabel: "Total Profit:",
      scoreLabel: "Score:",
      costPerDay: "/day",
      // Bankruptcy prevention messages
      lowFundsWarning: "⚠️ Warning: Low funds! Expected income tomorrow: +{income}g",
      debtRecovered: "💚 Debt recovered! Back in business!",
      stillInDebt: "💸 Still in debt after {days} days. Game Over!",
      // UI Enhancements
      dismissMessage: "Dismiss",
      currentMessage: "Current Status:",
      gameEnhanced: "Enhanced Edition",
      quickActions: "Quick Actions",
      pauseGame: "⏸️ Pause",
      resumeGame: "▶️ Resume",
      // Staff system
      hireStaff: "👥 Hire Staff",
      staffBenefits: "Staff Benefits:",
      incomeBonus: "• +5% income per staff",
      healthBonus: "• Reduces health decay",
      reputationBonus: "• +1 reputation per day per staff",
      staffCost: "• Costs 150g/day per staff",
      staffHired: "👥 Hired staff member!",
      staffFired: "🚔 Fired staff member!",
      fireStaff: "🚔 Fire Staff",
      noStaff: "No staff to fire",
      staffEfficiency: "Staff Efficiency: +{bonus}% income",
      // Quests
      questPanelTitle: "📜 Current Quest",
      questComplete: "🎉 Quest Complete:",
      noMoreQuests: "No more quests!",
      noMoreQuestsDesc: "You have completed all available quests. Keep growing your empire!",
    },
    ar: {
      title: "⚔️ سؤال التجار",
      subtitle: "لعبة Roguelike Tycoon التجارية",
      challenge: "📜 التحدي",
      description: "بناء إمبراطوريتك التجارية في عالم خطير!",
      features: ["🏪 بناء 7 أنواع من الأعمال - بما في ذلك المصانع والمكتبات", "👥 توظيف الموظفين - يعزز الدخل والصحة", "💹 الأسواق الديناميكية - تتقلب الأسعار كل يوم", "📊 أوضاع الصعوبة - سهل أو عادي أو صعب", "🎖️ 10 إنجازات - تنافس لفتح الكل"],
      // Events descriptions (Arabic)
      merchantCaravanTitle: "🚚 قافلة التاجر",
      merchantCaravanDesc: "يقدم لك تاجر متنقل بضائع!",
      festivalDemandTitle: "🎪 طلب المهرجان",
      festivalDemandDesc: "هناك طلب عالي على البضائع!",
      stormWarningTitle: "⚡ تحذير العاصفة",
      stormWarningDesc: "عاصفة تقترب!",
      royalTaxTitle: "👑 مسؤول الضرائب الملكي",
      royalTaxDesc: "حان وقت الضرائب!",
      healthCrisisTitle: "🤕 أزمة صحية",
      healthCrisisDesc: "تشعر بتوعك!",
      investmentTitle: "💡 استثمار",
      investmentDesc: "استثمار محفوف بالمخاطر!",
      competitionTitle: "🏆 منافسة تجارية",
      competitionDesc: "منافسة في الأعمال!",
      fireTitle: "🔥 حريق!",
      fireDesc: "حريق يهدد الأعمال!",
      guildTitle: "🌟 الحرفة",
      guildDesc: "انضم إلى نقابة التجار!",
      marketBoomTitle: "📈 ازدهار السوق",
      marketBoomDesc: "الرخاء الاقتصادي!",
      mergerOfferTitle: "💼 عرض اندماج",
      mergerOfferDesc: "يريد منافس الاندماج معك!",
      talentScoutTitle: "👥 كشاف المواهب",
      talentScoutDesc: "شخص موهوب يريد العمل معك!",
      floodTitle: "🌊 فيضان",
      floodDesc: "فيضان يهدد المحصول!",
      artifactTitle: "🎁 قطعة أثرية نادرة",
      artifactDesc: "عثرت على قطعة أثرية!",
      fortuneTitle: "🔮 قارئة الفنجان",
      fortuneDesc: "تقول إن حظك سيتغير!",
      sponsorshipTitle: "⭐ رعاية نبيلة",
      sponsorshipDesc: "عائلة نبيلة تريد رعايتك!",
      difficulty: "مستوى الصعوبة:",
      day: "اليوم",
      gold: "الذهب",
      staff: "الموظفون",
      health: "الصحة",
      reputation: "السمعة",
      highScore: "🏆 أعلى نتيجة:",
      prestigeLevel: "✨ مستوى الهيبة:",
      beginQuest: "📈 ابدأ المهمة",
      buildBusiness: "🏗️ بناء عمل تجاري",
      endDay: "⏭️ نهاية اليوم",
      businesses: "الأعمال التجارية:",
      noBusiness: "لا توجد أعمال بعد. ابن واحدة!",
      inventory: "📦 الجرد",
      inventoryEmpty: "فارغ",
      stats: "📊 الإحصائيات",
      totalProfit: "إجمالي الربح:",
      score: "النقاط:",
      dailyNet: "الصافي اليومي:",
      recentEvents: "📜 الأحداث الأخيرة",
      achievements: "الإنجازات:",
      achieveGoal: "حقق المعالم!",
      youDied: "💀 لقد مت",
      bankrupt: "💸 إفلاس",
      healthOut: "نفدت الصحة في اليوم",
      outOfMoney: "نفد المال في اليوم",
      finalStats: "📊 الإحصائيات النهائية",
      days: "الأيام:",
      finalScore: "النقاط النهائية:",
      newHighScore: "🏆 أعلى نقاط جديدة! 🏆",
      tryAgain: "🔄 حاول مجددا",
      notEnoughMoney: "❌ أموال غير كافية!",
      dayComplete: "💰 انتهى اليوم! الصافي:",
      built: "🏗️ تم بناء",
      levelUp: "⬆️ تم الترقية إلى المستوى",
      cost: "التكلفة:",
      upkeep: "-{cost}g صيانة",
      prestigeEarned: "✨ هيبة +1",
      prestigeBenefit: "مكافآت البداية: +100g، +5 سمعة لكل مستوى هيبة",
      // Difficulty modes
      easy: "سهل",
      normal: "عادي",
      hard: "صعب",
      // UI Labels
      incomePerDay: "+{income}g/يوم",
      upgradeButton: "⬆️ {cost}g",
      dailyIncome: "+{income}g/يوم",
      confirm: "تأكيد",
      cancel: "إلغاء",
      manage: "إدارة",
      level: "المستوى",
      sell: "بيع",
      price: "السعر:",
      quantity: "الكمية:",
      market: "السوق",
      // Business levels
      buildBusinessHeader: "🏗️ بناء عمل تجاري",
      businessesSection: "🏪 الأعمال التجارية",
      inventorySection: "📦 الجرد",
      statsSection: "📊 الإحصائيات",
      achievementsSection: "🎖️ الإنجازات",
      // Game over states
      gameOver: "انتهت اللعبة",
      // Additional labels
      upkeepLabel: "صيانة",
      dayLabel: "اليوم",
      sellLabel: "بيع",
      buyLabel: "شراء",
      levelSuffix: "المستوى",
      endDayButton: "نهاية اليوم {day}",
      costLabel: "التكلفة:",
      // Events
      merchantCaravan: "🚚 قافلة التاجر",
      buyWheat: "اشتر قمح (40g)",
      buyIron: "اشتر حديد (80g)",
      pass: "تجاوز",
      festivalDemand: "🎪 طلب المهرجان",
      festivalDesc: "هناك طلب عالي على البضائع!",
      sellWheatPlus: "بيع كل القمح (+50%)",
      sellWinePlus: "بيع كل الخمر (+80%)",
      keepInventory: "احتفظ بالمخزون",
      stormWarning: "⚡ تحذير العاصفة",
      stormDesc: "عاصفة تقترب!",
      protectCost: "حماية (100g)",
      riskIt: "جرب الحظ",
      royalTax: "👑 مسؤول الضرائب الملكي",
      taxDesc: "حان وقت الضرائب!",
      payTax: "ادفع (20%)",
      bribe: "رشوة (150g)",
      refuse: "ارفض",
      healthCrisis: "🤕 أزمة صحية",
      crisisDesc: "تشعر بتوعك!",
      doctor: "طبيب (200g)",
      rest: "استرح",
      ignore: "تجاهل",
      // More events
      investment: "💡 استثمار",
      invest: "استثمر (300g)",
      skip: "تخطى",
      competition: "🏆 منافسة تجارية",
      enter: "ادخل (100g)",
      firefighters: "رجال الإطفاء (250g)",
      fight: "قاتل",
      guild: "🌟 الحرفة",
      join: "انضم (200g)",
      marketBoom: "📈 ازدهار السوق",
      boomDesc: "الرخاء الاقتصادي!",
      expand: "توسع (500g)",
      safe: "آمن",
      merger: "💼 عرض اندماج",
      mergerDesc: "يريد منافس الاندماج معك!",
      accept: "قبول (احصل على 300g)",
      talentScout: "👨‍💼 كشاف المواهب",
      talentDesc: "شخص موهوب يريد العمل معك!",
      rareArtifact: "✨ قطعة أثرية نادرة",
      fortuneTeller: "🔮 قارئة الفنجان",
      payFortune: "ادفع (80g)",
      nobleSponsorship: "👸 رعاية نبيلة",
      sponsorDesc: "عائلة نبيلة تريد رعايتك!",
      accept2: "قبول",
      flood: "🌊 فيضان",
      sandbags: "أكياس رمل (150g)",
      flooded: "⛈️ الفيضان",
      acquiredWheat: "📦 حصلت على قمح",
      acquiredIron: "📦 حصلت على حديد",
      protected: "✅ محمي!",
      lostBusiness: "💥 خسرت عمل!",
      safeMsg: "🍀 آمن!",
      // Event choices (Arabic)
      buyWheatChoice: "اشتر قمح (40g)",
      buyIronChoice: "اشتر حديد (80g)",
      passChoice: "تجاوز",
      sellWheatChoice: "بيع كل القمح (+50%)",
      sellWineChoice: "بيع كل الخمر (+80%)",
      keepInventoryChoice: "احتفظ بالمخزون",
      protectChoice: "حماية (100g)",
      riskItChoice: "جرب الحظ",
      payTaxChoice: "ادفع (20%)",
      bribeChoice: "رشوة (150g)",
      refuseChoice: "ارفض",
      doctorChoice: "طبيب (200g)",
      restChoice: "استرح",
      ignoreChoice: "تجاهل",
      investChoice: "استثمر (300g)",
      skipChoice: "تخطى",
      enterChoice: "ادخل (100g)",
      firefightersChoice: "رجال الإطفاء (250g)",
      fightChoice: "قاتل",
      joinChoice: "انضم (200g)",
      expandChoice: "توسع (500g)",
      safeChoice: "آمن",
      acceptChoice: "قبول (احصل على 300g)",
      talentHireChoice: "وظف (100g)",
      buyChoice: "اشتري",
      fortunePayChoice: "ادفع (80g)",
      acceptChoice2: "قبول",
      sandbagsChoice: "أكياس رمل (150g)",
      // Event messages (Arabic)
      safeChoiceMsg: "خيار آمن",
      soldWheats: "💰 بيع القمح!",
      soldWine: "💰 بيع الخمر!",
      repPlus10: "👑 السمعة +10!",
      accepted: "🤝 تم القبول!",
      caught: "😠 تم اكتشافك!",
      repMinus15: "📉 السمعة -15!",
      healed: "💚 تم الشفاء!",
      better: "😴 أفضل!",
      worse: "😷 أسوأ!",
      plus700g: "💰 +700g!",
      lost: "💸 خسرت!",
      won: "🏆 فزت!",
      contained: "🚒 تم احتواؤها!",
      member: "🌟 عضو!",
      plus800g: "📈 +800g!",
      missedIt: "فاتتك الفرصة",
      merged: "📊 تم الاندماج!",
      promoted: "⬆️ تمت الترقية!",
      wealthIncreased: "💎 الثروة زادت!",
      noblesSupport: "👸 دعم النبلاء!",
      stayIndependent: "ابقَ مستقلاً",
      good: "يا لها من حسنة!",
      needGold: "احتاج {cost}g",
      totalProfitLabel: "إجمالي الربح:",
      scoreLabel: "النقاط:",
      costPerDay: "/يوم",
      // New events (Arabic)
      epidemicTitle: "🦠 وباء",
      epidemicDesc: "ينتشر مرض في المدينة!",
      quarantineChoice: "الحجر الصحي (300g)",
      helpSickChoice: "ساعد المرضى (-10 صحة)",
      closeShopsChoice: "أغلق المتاجر (-50% دخل لـ3 أيام)",
      savedLives: "💚 أنقذت أرواح!",
      gotSick: "🤒 أصبت بالمرض!",
      shopsClosing: "🚪 المتاجر تغلق!",
      pirateTitle: "🏴‍☠️ قراصنة",
      pirateDesc: "القراصنة يهددون طرق التجارة!",
      payTributeChoice: "ادفع الجزية (200g)",
      fightPiratesChoice: "قاتل (-20 صحة)",
      hideCargosChoice: "اخف البضاعة",
      piratesPaid: "🏴‍☠️ القراصنة راضون!",
      piratesBeaten: "⚔️ هزمت القراصنة!",
      cargoHidden: "📦 البضاعة آمنة!",
      dragonTitle: "🐉 هجوم التنين",
      dragonDesc: "تنين يهاجم المدينة!",
      offerTreasureChoice: "اعرض الكنز (500g)",
      evacuateChoice: "أخل المواطنين",
      dragonSatisfied: "🐉 التنين راض!",
      peopleSaved: "👥 الناس نجوا!",
      revolutionTitle: "⚡ ثورة",
      revolutionDesc: "انتفاضة سياسية في المدينة!",
      supportRebelsChoice: "ادعم الثوار",
      supportKingChoice: "ادعم الملك",
      stayNeutralChoice: "ابق محايد",
      rebelVictory: "⚡ انتصار الثوار!",
      kingVictory: "👑 انتصار الملك!",
      stayedSafe: "🛡️ بقيت آمن!",
      alchemistTitle: "🧪 كيميائي",
      alchemistDesc: "كيميائي يعرض جرعة غريبة!",
      buyPotionChoice: "اشتر الجرعة (150g)",
      potionWorked: "✨ الجرعة نجحت!",
      potionFailed: "💀 الجرعة فشلت!",
      mysticTitle: "🔮 لقاء صوفي",
      mysticDesc: "صوفي يعرض حكمة قديمة!",
      seekWisdomChoice: "اطلب الحكمة (100g)",
      wisdomGained: "🧠 حصلت على الحكمة!",
      banditTitle: "🗡️ قطاع طرق",
      banditDesc: "قطاع الطرق يسدون طرق التجارة!",
      hireMercenariesChoice: "استأجر مرتزقة (400g)",
      sneakAroundChoice: "تسلل حولهم",
      banditsDefeated: "⚔️ هزمت قطاع الطرق!",
      sneakedSafely: "🤫 تسللت بأمان!",
      caughtBandits: "😠 أمسك بك قطاع الطرق!",
      // Bankruptcy prevention messages (Arabic)
      lowFundsWarning: "⚠️ تحذير: أموالك منخفضة! الدخل المتوقع غداً: +{income}g",
      debtRecovered: "💚 تم استرداد الديون! عدت للعمل!",
      stillInDebt: "💸 ما زلت مديوناً بعد {days} أيام. انتهت اللعبة!",
      // UI Enhancements (Arabic)
      dismissMessage: "إغلاق",
      currentMessage: "الحالة الحالية:",
      gameEnhanced: "الإصدار المحسن",
      quickActions: "إجراءات سريعة",
      pauseGame: "⏸️ إيقاف مؤقت",
      resumeGame: "▶️ استئناف",
      // Staff system (Arabic)
      hireStaff: "👥 توظيف موظف",
      staffBenefits: "فوائد الموظفين:",
      incomeBonus: "• +5% دخل لكل موظف",
      healthBonus: "• يقلل فقدان الصحة",
      reputationBonus: "• +1 سمعة يومياً لكل موظف",
      staffCost: "• يكلف 150g/يوم لكل موظف",
      staffHired: "👥 تم توظيف موظف!",
      staffFired: "🚔 تم فصل موظف!",
      fireStaff: "🚔 فصل موظف",
      noStaff: "لا يوجد موظفون للفصل",
      staffEfficiency: "فعالية الموظفين: +{bonus}% دخل",
      // Quests
      questPanelTitle: "📜 المهمة الحالية",
      questComplete: "🎉 اكتملت المهمة:",
      noMoreQuests: "لا مزيد من المهام!",
      noMoreQuestsDesc: "لقد أكملت جميع المهام المتاحة. استمر في تنمية إمبراطوريتك!",
    }
  };

  const t = translations[language];
  const isRTL = language === 'ar';



  const ACHIEVEMENTS = {
    millionaire: { name: language === 'ar' ? '💎 مليونير' : '💎 Millionaire', req: 'money >= 1000000' },
    tycoon: { name: language === 'ar' ? '👑 ملك' : '👑 Tycoon', req: 'businesses.length >= 10' },
    survivor: { name: language === 'ar' ? '🏆 الناجي بعد 30 يوم' : '🏆 Day 30 Survivor', req: 'day >= 30' },
    trader: { name: language === 'ar' ? '📦 تاجر ماهر' : '📦 Master Trader', req: 'inventory >= 50 items' },
    richMerchant: { name: language === 'ar' ? '💰 التاجر الغني' : '💰 Rich Merchant', req: 'money >= 100000' },
    staffmaster: { name: language === 'ar' ? '👥 معلم الموظفين' : '👥 Staff Master', req: 'staff >= 20' },
    speedrun: { name: language === 'ar' ? '⚡ سباق سريع' : '⚡ Speedrunner', req: 'millionaire before day 15' },
    perfectHealth: { name: language === 'ar' ? '❤️ الدستور الحديدي' : '❤️ Iron Constitution', req: 'reach day 50 with health > 80' },
    legendaryMerchant: { name: language === 'ar' ? '🔥 أسطوري' : '🔥 Legendary', req: 'score >= 500000' },
    noDebt: { name: language === 'ar' ? '💳 خالي من الديون' : '💳 Debt-Free', req: 'never go below 100g during game' }
  };

  const BUSINESS_TYPES = {
    bakery: { name: language === 'ar' ? '🍞 المخبز' : '🍞 Bakery', cost: 500, dailyIncome: 80, upkeep: 20, description: language === 'ar' ? 'دخل مستقر، مخاطر منخفضة' : 'Steady income, low risk' },
    smithy: { name: language === 'ar' ? '⚒️ الحدادة' : '⚒️ Smithy', cost: 800, dailyIncome: 150, upkeep: 40, description: language === 'ar' ? 'دخل عالي، مخاطر متوسطة' : 'High income, medium risk' },
    tavern: { name: language === 'ar' ? '🍺 الحانة' : '🍺 Tavern', cost: 1200, dailyIncome: 200, upkeep: 60, description: language === 'ar' ? 'دخل عالي جداً، مخاطر عالية' : 'Very high income, high risk' },
    farm: { name: language === 'ar' ? '🌾 المزرعة' : '🌾 Farm', cost: 600, dailyIncome: 100, upkeep: 25, description: language === 'ar' ? 'دخل موسمي، يعتمد على الطقس' : 'Seasonal income, weather dependent' },
    market: { name: language === 'ar' ? '🏪 كشك السوق' : '🏪 Market Stall', cost: 400, dailyIncome: 60, upkeep: 15, description: language === 'ar' ? 'دخل منخفض، مخاطر منخفضة جداً' : 'Low income, very low risk' },
    library: { name: language === 'ar' ? '📚 المكتبة' : '📚 Library', cost: 700, dailyIncome: 110, upkeep: 30, description: language === 'ar' ? 'دخل مستقر، يعزز السمعة' : 'Steady income, boosts rep' },
    factory: { name: language === 'ar' ? '🏭 المصنع' : '🏭 Factory', cost: 1500, dailyIncome: 300, upkeep: 80, description: language === 'ar' ? 'أعلى دخل، يحتاج الموظفين' : 'Highest income, needs staff' }
  };

  const QUESTS = [
    { id: 'earn_5000', title: language === 'ar' ? 'الوصول إلى 5000 ذهب' : 'Reach 5,000 Gold', description: language === 'ar' ? 'جمع ما مجموعه 5000 ذهب.' : 'Accumulate a total of 5,000 gold.', reward: { money: 1000, reputation: 10 }, condition: () => money >= 5000 },
    { id: 'build_bakery', title: language === 'ar' ? 'بناء مخبز' : 'Build a Bakery', description: language === 'ar' ? 'بناء أول مخبز لك لبدء إنتاج السلع.' : 'Build your first bakery to start producing goods.', reward: { money: 500 }, condition: () => businesses.some(b => b.name.includes(language === 'ar' ? 'المخبز' : 'Bakery')) },
    { id: 'hire_3_staff', title: language === 'ar' ? 'توظيف 3 موظفين' : 'Hire 3 Staff', description: language === 'ar' ? 'وظف 3 أعضاء لمساعدتك في إدارة إمبراطوريتك.' : 'Hire 3 staff members to help run your empire.', reward: { money: 750, reputation: 5 }, condition: () => staff >= 3 },
    { id: 'survive_10_days', title: language === 'ar' ? 'البقاء على قيد الحياة لمدة 10 أيام' : 'Survive 10 Days', description: language === 'ar' ? 'البقاء على قيد الحياة لمدة 10 أيام في العالم القاسي.' : 'Survive for 10 days in the harsh world.', reward: { money: 1500, health: 10 }, condition: () => day >= 10 },
    { id: 'own_3_businesses', title: language === 'ar' ? 'امتلاك 3 أعمال' : 'Own 3 Businesses', description: language === 'ar' ? 'توسيع مشروعك إلى 3 أعمال.' : 'Expand your enterprise to 3 businesses.', reward: { money: 2000 }, condition: () => businesses.length >= 3 },
  ];

  const GOODS = {
    wheat: { name: language === 'ar' ? '🌾 القمح' : '🌾 Wheat', buyPrice: 50, sellPrice: 80 },
    iron: { name: language === 'ar' ? '⚙️ الحديد' : '⚙️ Iron', buyPrice: 100, sellPrice: 160 },
    cloth: { name: language === 'ar' ? '🧵 القماش' : '🧵 Cloth', buyPrice: 70, sellPrice: 120 },
    spices: { name: language === 'ar' ? '🌶️ التوابل' : '🌶️ Spices', buyPrice: 150, sellPrice: 300 },
    wine: { name: language === 'ar' ? '🍷 النبيذ' : '🍷 Wine', buyPrice: 120, sellPrice: 200 }
  };

  const showMessage = (msg) => {
    setMessage(msg);
  };

  // Enhanced notification system
  const addNotification = (message, type = 'info') => {
    const id = Date.now();
    const notification = { id, message, type, timestamp: new Date() };
    setNotifications(prev => [...prev, notification].slice(-5)); // Keep only last 5
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 8000);
  };



  const clearNotifications = () => {
    setNotifications([]);
  };

  const generateQuest = () => {
    const availableQuests = QUESTS.filter(q => !completedQuests.includes(q.id));
    if (availableQuests.length > 0) {
      const quest = availableQuests[Math.floor(Math.random() * availableQuests.length)];
      setCurrentQuest(quest);
    } else {
      setCurrentQuest({ id: 'none', title: t.noMoreQuests, description: t.noMoreQuestsDesc });
    }
  };

  const checkQuestCompletion = () => {
    if (currentQuest && currentQuest.condition && currentQuest.condition()) {
      addNotification(`🎉 ${t.questComplete} ${currentQuest.title}`, 'success');
      if (currentQuest.reward.money) setMoney(m => m + currentQuest.reward.money);
      if (currentQuest.reward.reputation) setReputation(r => Math.min(100, r + currentQuest.reward.reputation));
      if (currentQuest.reward.health) setHealth(h => Math.min(100, h + currentQuest.reward.health));

      setCompletedQuests(prev => [...prev, currentQuest.id]);
      generateQuest();
    }
  };

  const generateEvent = () => {
    const events = [
      {
        type: 'trade', title: language === 'ar' ? t.merchantCaravanTitle : '🚚 Merchant Caravan', description: language === 'ar' ? t.merchantCaravanDesc : 'A traveling merchant offers goods!', choices: [
          { text: t.buyWheatChoice, cost: 40, effect: () => { setInventory(i => ({ ...i, wheat: (i.wheat || 0) + 1 })); showMessage(t.acquiredWheat); } },
          { text: t.buyIronChoice, cost: 80, effect: () => { setInventory(i => ({ ...i, iron: (i.iron || 0) + 1 })); showMessage(t.acquiredIron); } },
          { text: t.passChoice, cost: 0, effect: () => { } }
        ]
      },
      {
        type: 'trade', title: language === 'ar' ? t.festivalDemandTitle : '🎪 Festival Demand', description: language === 'ar' ? t.festivalDemandDesc : 'High demand for goods!', choices: [
          { text: t.sellWheatChoice, cost: 0, effect: () => { const a = inventory.wheat || 0; if (a > 0) { setMoney(m => m + Math.floor(80 * a * 1.5)); setInventory(i => ({ ...i, wheat: 0 })); showMessage(t.soldWheats); } } },
          { text: t.sellWineChoice, cost: 0, effect: () => { const a = inventory.wine || 0; if (a > 0) { setMoney(m => m + Math.floor(200 * a * 1.8)); setInventory(i => ({ ...i, wine: 0 })); showMessage(t.soldWine); } } },
          { text: t.keepInventoryChoice, cost: 0, effect: () => { } }
        ]
      },
      {
        type: 'event', title: language === 'ar' ? t.stormWarningTitle : '⚡ Storm Warning', description: language === 'ar' ? t.stormWarningDesc : 'A storm approaches!', choices: [
          { text: t.protectChoice, cost: 100, effect: () => showMessage(t.protected) },
          { text: t.riskItChoice, cost: 0, effect: () => { if (Math.random() < 0.4 && businesses.length > 0) { setBusinesses(b => b.slice(0, -1)); showMessage(t.lostBusiness); } else showMessage(t.safeMsg); } }
        ]
      },
      {
        type: 'event', title: language === 'ar' ? t.royalTaxTitle : '👑 Royal Tax Collector', description: language === 'ar' ? t.royalTaxDesc : 'Taxes are due!', choices: [
          { text: t.payTaxChoice, cost: Math.floor(money * 0.2), effect: () => { setReputation(r => Math.min(100, r + 10)); showMessage(t.repPlus10); } },
          { text: t.bribeChoice, cost: 150, effect: () => { if (Math.random() < 0.6) showMessage(t.accepted); else { setReputation(r => Math.max(0, r - 20)); showMessage(t.caught); } } },
          { text: t.refuseChoice, cost: 0, effect: () => { setReputation(r => Math.max(0, r - 15)); showMessage(t.repMinus15); } }
        ]
      },
      {
        type: 'event', title: language === 'ar' ? t.healthCrisisTitle : '🤕 Health Crisis', description: language === 'ar' ? t.healthCrisisDesc : 'You feel unwell!', choices: [
          { text: t.doctorChoice, cost: 200, effect: () => { setHealth(h => Math.min(100, h + 30)); showMessage(t.healed); } },
          { text: t.restChoice, cost: 0, effect: () => { setHealth(h => Math.min(100, h + 10)); showMessage(t.better); } },
          { text: t.ignoreChoice, cost: 0, effect: () => { setHealth(h => Math.max(0, h - 10)); showMessage(t.worse); } }
        ]
      },
      {
        type: 'opportunity', title: language === 'ar' ? t.investmentTitle : '💡 Investment', description: language === 'ar' ? t.investmentDesc : 'Risky investment!', choices: [
          { text: t.investChoice, cost: 300, effect: () => { if (Math.random() < 0.4) { setMoney(m => m + 700); showMessage(t.plus700g); } else showMessage(t.lost); } },
          { text: t.skipChoice, cost: 0, effect: () => showMessage(t.safeChoiceMsg) }
        ]
      },
      {
        type: 'opportunity', title: language === 'ar' ? t.competitionTitle : '🏆 Competition', description: language === 'ar' ? t.competitionDesc : 'Business competition!', choices: [
          { text: t.enterChoice, cost: 100, effect: () => { if (Math.random() < reputation / 100) { setMoney(m => m + 400); setReputation(r => Math.min(100, r + 15)); showMessage(t.won); } else showMessage(t.missedIt); } },
          { text: t.skipChoice, cost: 0, effect: () => { } }
        ]
      },
      {
        type: 'disaster', title: language === 'ar' ? t.fireTitle : '🔥 Fire!', description: language === 'ar' ? t.fireDesc : 'Fire threatens businesses!', choices: [
          { text: t.firefightersChoice, cost: 250, effect: () => showMessage(t.contained) },
          { text: t.fightChoice, cost: 0, effect: () => { setHealth(h => Math.max(0, h - 20)); if (businesses.length > 0 && Math.random() < 0.5) { setBusinesses(b => b.slice(0, -1)); showMessage(t.lostBusiness); } } }
        ]
      },
      {
        type: 'opportunity', title: language === 'ar' ? t.guildTitle : '🌟 Guild', description: language === 'ar' ? t.guildDesc : 'Join merchant guild!', choices: [
          { text: t.joinChoice, cost: 200, effect: () => { setReputation(r => Math.min(100, r + 20)); showMessage(t.member); } },
          { text: t.skipChoice, cost: 0, effect: () => { } }
        ]
      },
      {
        type: 'event', title: language === 'ar' ? t.marketBoomTitle : '📈 Market Boom', description: language === 'ar' ? t.marketBoomDesc : 'Economic prosperity!', choices: [
          { text: t.expandChoice, cost: 500, effect: () => { setMoney(m => m + 800); showMessage(t.plus800g); } },
          { text: t.safeChoice, cost: 0, effect: () => showMessage(t.missedIt) }
        ]
      },
      {
        type: 'event', title: language === 'ar' ? t.mergerOfferTitle : '💼 Merger Offer', description: language === 'ar' ? t.mergerOfferDesc : 'A competitor wants to merge!', choices: [
          { text: t.acceptChoice, cost: 0, effect: () => { setMoney(m => m + 300); if (businesses.length > 0) setBusinesses(b => b.slice(0, -1)); showMessage(t.merged); } },
          { text: t.refuseChoice, cost: 0, effect: () => { setReputation(r => Math.min(100, r + 5)); showMessage(t.stayIndependent); } }
        ]
      },
      {
        type: 'opportunity', title: language === 'ar' ? t.talentScoutTitle : '👥 Talent Scout', description: language === 'ar' ? t.talentScoutDesc : 'A skilled worker seeks employment!', choices: [
          { text: t.talentHireChoice, cost: 0, effect: () => { setStaff(s => s + 1); showMessage(t.promoted); } },
          { text: t.skipChoice, cost: 0, effect: () => { } }
        ]
      },
      {
        type: 'disaster', title: language === 'ar' ? t.floodTitle : '🌊 Flood', description: language === 'ar' ? t.floodDesc : 'Flooding damages infrastructure!', choices: [
          { text: t.sandbagsChoice, cost: 400, effect: () => { if (businesses.length > 0) { setBusinesses(b => b.slice(0, -1)); showMessage(t.protected); } } },
          { text: t.skipChoice, cost: 0, effect: () => { if (businesses.length > 0) setBusinesses(b => b.slice(0, -1)); showMessage(t.lostBusiness); } }
        ]
      },
      {
        type: 'event', title: language === 'ar' ? t.artifactTitle : '🎁 Rare Artifact', description: language === 'ar' ? t.artifactDesc : 'You find a valuable artifact!', choices: [
          { text: t.buyChoice, cost: 0, effect: () => { setMoney(m => m + 500); showMessage(t.wealthIncreased); } },
          { text: t.keepInventoryChoice, cost: 0, effect: () => { setReputation(r => Math.min(100, r + 25)); showMessage(t.promoted); } }
        ]
      },
      {
        type: 'opportunity', title: language === 'ar' ? t.fortuneTitle : '🔮 Fortune Teller', description: language === 'ar' ? t.fortuneDesc : 'Get a glimpse into your future!', choices: [
          { text: t.fortunePayChoice, cost: 50, effect: () => { if (Math.random() < 0.7) { setMoney(m => m + 200); showMessage(t.wealthIncreased); } else showMessage(t.missedIt); } },
          { text: t.skipChoice, cost: 0, effect: () => { } }
        ]
      },
      {
        type: 'event', title: language === 'ar' ? t.sponsorshipTitle : '⭐ Noble Sponsorship', description: language === 'ar' ? t.sponsorshipDesc : 'A noble offers patronage!', choices: [
          { text: t.acceptChoice2, cost: 0, effect: () => { setMoney(m => m + 600); setReputation(r => Math.min(100, r + 30)); showMessage(t.noblesSupport); } },
          { text: t.refuseChoice, cost: 0, effect: () => { } }
        ]
      },
      {
        type: 'disaster', title: language === 'ar' ? t.epidemicTitle : '🦠 Epidemic', description: language === 'ar' ? t.epidemicDesc : 'A disease spreads through the city!', choices: [
          { text: t.quarantineChoice, cost: 300, effect: () => { setReputation(r => Math.min(100, r + 20)); showMessage(t.savedLives); } },
          { text: t.helpSickChoice, cost: 0, effect: () => { setHealth(h => Math.max(0, h - 10)); setReputation(r => Math.min(100, r + 15)); showMessage(t.gotSick); } },
          { text: t.closeShopsChoice, cost: 0, effect: () => { showMessage(t.shopsClosing); } }
        ]
      },
      {
        type: 'event', title: language === 'ar' ? t.pirateTitle : '🏴‍☠️ Pirates', description: language === 'ar' ? t.pirateDesc : 'Pirates threaten trade routes!', choices: [
          { text: t.payTributeChoice, cost: 200, effect: () => { showMessage(t.piratesPaid); } },
          { text: t.fightPiratesChoice, cost: 0, effect: () => { setHealth(h => Math.max(0, h - 20)); if (Math.random() < 0.7) showMessage(t.piratesBeaten); else showMessage(t.worse); } },
          { text: t.hideCargosChoice, cost: 0, effect: () => { showMessage(t.cargoHidden); } }
        ]
      },
      {
        type: 'disaster', title: language === 'ar' ? t.dragonTitle : '🐉 Dragon Attack', description: language === 'ar' ? t.dragonDesc : 'A dragon attacks the city!', choices: [
          { text: t.offerTreasureChoice, cost: 500, effect: () => { setReputation(r => Math.min(100, r + 30)); showMessage(t.dragonSatisfied); } },
          { text: t.evacuateChoice, cost: 0, effect: () => { setReputation(r => Math.min(100, r + 25)); setHealth(h => Math.max(0, h - 15)); showMessage(t.peopleSaved); } }
        ]
      },
      {
        type: 'event', title: language === 'ar' ? t.revolutionTitle : '⚡ Revolution', description: language === 'ar' ? t.revolutionDesc : 'Political uprising in the city!', choices: [
          { text: t.supportRebelsChoice, cost: 0, effect: () => { if (Math.random() < 0.5) { setMoney(m => m + 400); showMessage(t.rebelVictory); } else { setReputation(r => Math.max(0, r - 20)); showMessage(t.kingVictory); } } },
          { text: t.supportKingChoice, cost: 0, effect: () => { if (Math.random() < 0.5) { setReputation(r => Math.min(100, r + 25)); showMessage(t.kingVictory); } else { setMoney(m => Math.max(0, m - 200)); showMessage(t.rebelVictory); } } },
          { text: t.stayNeutralChoice, cost: 0, effect: () => { showMessage(t.stayedSafe); } }
        ]
      },
      {
        type: 'opportunity', title: language === 'ar' ? t.alchemistTitle : '🧪 Alchemist', description: language === 'ar' ? t.alchemistDesc : 'An alchemist offers a strange potion!', choices: [
          { text: t.buyPotionChoice, cost: 150, effect: () => { if (Math.random() < 0.6) { setHealth(h => Math.min(100, h + 20)); showMessage(t.potionWorked); } else { setHealth(h => Math.max(0, h - 15)); showMessage(t.potionFailed); } } },
          { text: t.skipChoice, cost: 0, effect: () => { } }
        ]
      },
      {
        type: 'opportunity', title: language === 'ar' ? t.mysticTitle : '🔮 Mystic Encounter', description: language === 'ar' ? t.mysticDesc : 'A mystic offers ancient wisdom!', choices: [
          { text: t.seekWisdomChoice, cost: 100, effect: () => { setReputation(r => Math.min(100, r + 15)); showMessage(t.wisdomGained); } },
          { text: t.skipChoice, cost: 0, effect: () => { } }
        ]
      },
      {
        type: 'event', title: language === 'ar' ? t.banditTitle : '🗡️ Bandits', description: language === 'ar' ? t.banditDesc : 'Bandits block trade routes!', choices: [
          { text: t.hireMercenariesChoice, cost: 400, effect: () => { showMessage(t.banditsDefeated); } },
          {
            text: t.sneakAroundChoice, cost: 0, effect: () => { if (Math.random() < 0.7) showMessage(t.sneakedSafely); else { setMoney(m => Math.max(0, m - 100)); showMessage(t.caughtBandits); } }
          }
        ]
      }
    ];
    const event = events[Math.floor(Math.random() * events.length)];
    setCurrentEvent(event);
    playEvent();

    // Dynamic market prices
    const newPrices = {};
    Object.keys(marketPrices).forEach(good => {
      const variance = 0.8 + Math.random() * 0.4;
      newPrices[good] = Math.floor(marketPrices[good] * variance);
    });
    setMarketPrices(newPrices);
  };

  const startGame = () => {
    setGameState('playing');
    setDay(1);
    setMoney(1000 + prestige * 100);
    setHealth(100);
    setReputation(50 + prestige * 5);
    setInventory({});
    setBusinesses([]);
    setEventHistory([]);
    setTotalProfit(0);
    setAchievements([]);
    setStaff(0);
    setDebtDays(0); // Reset debt tracking
    setMessage(null); // Clear any messages when starting
    generateEvent();
    generateQuest();
  };

  const handleChoice = (choice) => {
    if (choice.cost > 0 && choice.cost > money) {
      showMessage(t.notEnoughMoney);
      return;
    }
    if (choice.cost === 0) {
      playClick();
    } else {
      playMoney();
    }
    setMoney(m => Math.max(0, m - choice.cost)); // Ensure money doesn't go below 0
    choice.effect();
    setCurrentEvent(null);
    setEventHistory(prev => [...prev, { day, event: currentEvent.title, choice: choice.text }]);
  };

  const buyBusiness = (type) => {
    const biz = BUSINESS_TYPES[type];
    if (money >= biz.cost) {
      setMoney(m => Math.max(0, m - biz.cost)); // Ensure money doesn't go below 0
      setBusinesses(prev => [...prev, { id: Date.now(), name: biz.name, income: biz.dailyIncome, upkeep: biz.upkeep, level: 1 }]);
      showMessage(`🏗️ ${t.built} ${biz.name}!`);
    } else {
      showMessage(t.notEnoughMoney);
    }
  };

  const upgradeBusiness = (id) => {
    const b = businesses.find(x => x.id === id);
    const cost = Math.floor(b.income * 1.5);
    if (money >= cost) {
      setMoney(m => Math.max(0, m - cost)); // Ensure money doesn't go below 0
      setBusinesses(prev => prev.map(x => x.id === id ? { ...x, level: x.level + 1, income: Math.floor(x.income * 1.25) } : x));
      showMessage(`⬆️ ${t.levelUp} ${b.level + 1}!`);
    } else {
      showMessage(t.needGold.replace('{cost}', cost));
    }
  };

  // Staff management functions
  const hireStaff = () => {
    const cost = 200 + staff * 50; // Cost increases with more staff
    if (money >= cost) {
      setMoney(m => Math.max(0, m - cost));
      setStaff(s => s + 1);
      showMessage(t.staffHired);
    } else {
      showMessage(t.notEnoughMoney);
    }
  };

  const fireStaff = () => {
    if (staff > 0) {
      setStaff(s => s - 1);
      showMessage(t.staffFired);
    } else {
      showMessage(t.noStaff);
    }
  };

  // Helper function to calculate potential next day income
  const calculatePotentialIncome = () => {
    let potentialIncome = 0;
    const diffMultiplier = difficulty === 'hard' ? 1.3 : difficulty === 'easy' ? 0.7 : 1;

    businesses.forEach(b => {
      const bonus = 1 + (b.level - 1) * 0.1;
      const staffBonus = 1 + (staff * 0.05);
      // Use average income (1.0 multiplier) for prediction instead of random
      potentialIncome += Math.floor(b.income * 1.0 * bonus * staffBonus);
    });

    return potentialIncome;
  };

  const endDay = () => {
    let income = 0, upkeep = 0;
    const diffMultiplier = difficulty === 'hard' ? 1.3 : difficulty === 'easy' ? 0.7 : 1;

    businesses.forEach(b => {
      const bonus = 1 + (b.level - 1) * 0.1;
      const staffBonus = 1 + (staff * 0.05);
      income += Math.floor(b.income * (0.8 + Math.random() * 0.4) * bonus * staffBonus);
      upkeep += b.upkeep * diffMultiplier;
    });
    upkeep += staff * 150;

    const net = income - upkeep;
    setMoney(m => {
      const newMoney = m + net;

      if (newMoney > m) {
        playMoney();
      }

      // Check if money would go negative
      if (newMoney < 0) {
        // Calculate potential income for next day to see if we can recover
        const potentialNextIncome = calculatePotentialIncome();
        const nextDayUpkeep = upkeep; // Assume same upkeep
        const potentialNextNet = potentialNextIncome - nextDayUpkeep;

        // If next day's income could potentially cover the deficit, allow negative balance
        // but add warning message instead of immediate bankruptcy
        if (potentialNextNet > 0 && Math.abs(newMoney) <= potentialNextIncome) {
          setDebtDays(prev => prev + 1);
          showMessage(t.lowFundsWarning.replace('{income}', potentialNextIncome));

          // If in debt for too long (3 days), force bankruptcy
          if (debtDays >= 2) { // Will be 3 after increment above
            endGame('broke');
            return 0;
          }

          return newMoney; // Allow negative balance temporarily
        } else {
          // If next day won't help, trigger immediate bankruptcy
          endGame('broke');
          return 0;
        }
      } else {
        // Money is positive, check if we recovered from debt
        if (debtDays > 0) {
          setDebtDays(0);
          showMessage(t.debtRecovered);
        }
        return newMoney;
      }
    });
    setTotalProfit(p => p + net);
    setHealth(h => {
      const nh = Math.max(0, h - (5 - staff));
      if (nh === 0) endGame('health');
      return nh;
    });
    setReputation(r => {
      const change = Math.floor(Math.random() * 10) - 5 + staff;
      return Math.max(0, Math.min(100, r + change));
    });
    setDay(d => d + 1);
    generateEvent();
    showMessage(`💰 ${t.dayComplete} ${net > 0 ? '+' : ''}${net}g`);
    playDayEnd();

    checkQuestCompletion();
    checkAchievements();
  };

  const checkAchievements = () => {
    const checks = {
      millionaire: money >= 1000000,
      tycoon: businesses.length >= 10,
      survivor: day >= 30,
      trader: Object.values(inventory).reduce((a, b) => a + b, 0) >= 50,
      richMerchant: money >= 100000,
      staffmaster: staff >= 20,
      speedrun: day <= 15 && money >= 1000000,
      perfectHealth: day >= 50 && health > 80,
      legendaryMerchant: (money + businesses.length * 500 + totalProfit) >= 500000,
      noDebt: true
    };
    Object.entries(checks).forEach(([key, cond]) => {
      if (cond && !achievements.includes(key)) {
        setAchievements(prev => [...prev, key]);
        showMessage(`🎖️ ${ACHIEVEMENTS[key].name}`);
      }
    });
  };

  const endGame = (reason) => {
    const score = money + businesses.length * 500 + totalProfit;
    if (score > highScore) {
      setHighScore(score);
      // Grant prestige for beating high score
      if (score >= 100000) {
        setPrestige(p => p + 1);
      }
    }
    setGameState(reason === 'health' ? 'death' : 'broke');
  };

  const containerStyle = {
    width: '100%',
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #78350f, #a16207, #c2410c)',
    padding: '1rem',
    overflowY: 'auto'
  };
  const innerStyle = { maxWidth: '72rem', margin: '0 auto' };
  const btnStyle = {
    border: 'none',
    borderRadius: '0.5rem',
    cursor: 'pointer',
    fontWeight: 'bold',
    padding: '0.75rem 1rem',
    transition: 'all 0.2s ease',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
  };

  // Enhanced button hover effect
  const enhancedBtnStyle = (baseColor, isDisabled = false) => ({
    ...btnStyle,
    backgroundColor: isDisabled ? '#4b5563' : baseColor,
    opacity: isDisabled ? 0.6 : 1,
    transform: isDisabled ? 'scale(0.98)' : 'scale(1)',
    ':hover': !isDisabled ? {
      backgroundColor: baseColor + 'dd',
      transform: 'scale(1.02)',
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)'
    } : {}
  });

  return (
    <div style={containerStyle}>
      <div style={innerStyle}>
        {gameState === 'menu' && (
          <Menu
            t={t}
            isRTL={isRTL}
            highScore={highScore}
            prestige={prestige}
            difficulty={difficulty}
            soundEnabled={soundEnabled}
            setSoundEnabled={setSoundEnabled}
            playClick={playClick}
            setDifficulty={setDifficulty}
            startGame={startGame}
            language={language}
            setLanguage={setLanguage}
            btnStyle={btnStyle}
          />
        )}

        {gameState === 'playing' && (
          <div style={{ color: 'white', direction: isRTL ? 'rtl' : 'ltr' }}>
            <LanguageSwitcher language={language} setLanguage={setLanguage} isRTL={isRTL} position="top-right" compact={true} />


            <Stats
              t={t}
              isRTL={isRTL}
              day={day}
              money={money}
              staff={staff}
              health={health}
              reputation={reputation}
              showTooltips={showTooltips}
              lastAutoSave={lastAutoSave}
              gameSpeed={gameSpeed}
            />

            <AnimatePresence>
              {message && (
                <motion.div
                  initial={{ opacity: 0, y: -50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -50 }}
                  style={{
                    backgroundColor: '#eab308',
                    color: 'black',
                    fontWeight: 'bold',
                    textAlign: 'center',
                    padding: '0.75rem',
                    borderRadius: '0.5rem',
                    marginBottom: '1rem',
                    position: 'relative',
                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                    border: '2px solid #f59e0b',
                    direction: isRTL ? 'rtl' : 'ltr'
                  }}
                >
                  <span>{message}</span>
                  <button
                    onClick={() => setMessage(null)}
                    style={{
                      position: 'absolute',
                      right: isRTL ? 'auto' : '0.5rem',
                      left: isRTL ? '0.5rem' : 'auto',
                      top: '0.5rem',
                      background: 'rgba(0, 0, 0, 0.2)',
                      border: 'none',
                      borderRadius: '50%',
                      width: '1.5rem',
                      height: '1.5rem',
                      cursor: 'pointer',
                      color: 'black',
                      fontSize: '0.75rem',
                      fontWeight: 'bold',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                    onMouseEnter={(e) => e.target.style.background = 'rgba(0, 0, 0, 0.3)'}
                    onMouseLeave={(e) => e.target.style.background = 'rgba(0, 0, 0, 0.2)'}
                  >
                    ×
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
              <div style={{ gridColumn: 'span 2' }}>


                <Event
                  currentEvent={currentEvent}
                  handleChoice={handleChoice}
                  money={money}
                  btnStyle={btnStyle}
                  isRTL={isRTL}
                />

                <QuestPanel
                  t={t}
                  currentQuest={currentQuest}
                  isRTL={isRTL}
                />

                <Actions
                  t={t}
                  money={money}
                  buyBusiness={buyBusiness}
                  BUSINESS_TYPES={BUSINESS_TYPES}
                  staff={staff}
                  hireStaff={hireStaff}
                  fireStaff={fireStaff}
                  endDay={endDay}
                  day={day}
                  btnStyle={btnStyle}
                  currentEvent={currentEvent}
                />



                <Businesses
                  t={t}
                  businesses={businesses}
                  upgradeBusiness={upgradeBusiness}
                  money={money}
                  btnStyle={btnStyle}
                  language={language}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>


                <Inventory
                  t={t}
                  inventory={inventory}
                  GOODS={GOODS}
                />



                <StatsPanel
                  t={t}
                  totalProfit={totalProfit}
                  money={money}
                  businesses={businesses}
                />



                <RecentEvents
                  t={t}
                  eventHistory={eventHistory}
                />



                <AchievementsPanel
                  t={t}
                  achievements={achievements}
                  ACHIEVEMENTS={ACHIEVEMENTS}
                />



                <Notifications
                  notifications={notifications}
                  setNotifications={setNotifications}
                  btnStyle={btnStyle}
                  language={language}
                />
              </div>
            </div>
          </div>
        )}



        {(gameState === 'death' || gameState === 'broke') && (
          <GameOver
            gameState={gameState}
            t={t}
            day={day}
            businesses={businesses}
            totalProfit={totalProfit}
            money={money}
            highScore={highScore}
            startGame={startGame}
            btnStyle={btnStyle}
            isRTL={isRTL}
          />
        )}
      </div>
    </div>
  );
};

export default MerchantsQuest;