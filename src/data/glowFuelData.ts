export type MealCategory = 'morning' | 'protein' | 'light' | 'quick';

export interface RecipeIngredient {
  id: string;
  name: string;
  baseQty: number;
  unit: string;
}

export interface RecipeStep {
  code: string;
  title: string;
  description: string;
}

export interface MealItem {
  id: string;
  title: string;
  slotLabel: string;
  goalTagLabel: string;
  mealPeriodLabel: string;
  categories: MealCategory[];
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  minutes: number;
  keywords: string;
  shortDescription: string;
  detailDescription: string;
  imageUrl: string;
  idolNote: string;
  ingredients: RecipeIngredient[];
  steps: RecipeStep[];
}

export interface DayMealSlot {
  slotId: string;
  periodLabel: string;
  mealId: string;
  title: string;
  kcal: number;
  protein: number;
}

export interface ChallengeDayConfig {
  day: number;
  shortLabel: string;
  title: string;
  slots: DayMealSlot[];
}

export type BodyGoalId = 'slim' | 'tone' | 'maintain';

export interface BodyGoalOption {
  id: BodyGoalId;
  title: string;
  subtitle: string;
  recommendedKcal: number;
  recommendedProtein: number;
}

export interface PreferenceOption {
  id: string;
  label: string;
}

export interface ReminderOption {
  id: 'morning' | 'afternoon' | 'bedtime';
  title: string;
  subtitle: string;
}

export const IDOL_PORTRAIT_WELCOME =
  'https://lh3.googleusercontent.com/aida/ALJJyrBDQ6Ojrc-l1bQ16MQlA_p_JzVvnPINN8iUhrjR_LHvejw6cGxg6G5UZO7f_JYMbV49Nr6-yMuKdqnTozzgtfSjbGmuIfUNxYYeL-aOpH4AC5dt3uK1F7oXw_BKvI5FfWZplHNehf6w8TDiNivibhRBwvtV5zdKDQWMXDYlbPNgtxlZ5p0Kw7s_FlXpoxzGAF4YGy3BL4RqEvGtpzVrNBPn9Nqk-EoO2-chyO9CUe7I6VoqJgQ';

export const IDOL_PORTRAIT_HERO =
  'https://lh3.googleusercontent.com/aida/ALJJyrBFhY-K3j8u4Jy0obxdJyKRPvuhPudrUgXa_4QlfN-eAjlYnO8W7oOFFP9IArWAJe6hAniwmaKdRBhOb7B5CwvxF1zjmrJcR-tZPlW4Q-Uo4Qmm1LXd6bRvaZioIpiNkbeQBMlP_MCIjK0rsJ7vaPi242uwBypUcreHinlypwvv5ex5OkRlCYdQNl3CmQnvziOJD9wSfYhp0JPFVTqZ5to43HGj8VydG1BHWKelEgd7-i8s0wXKNfw9I-M';

export const MEALS_DATA: MealItem[] = [
  {
    id: 'yogurt-bowl',
    title: '希臘優格莓果燕麥碗',
    slotLabel: 'BREAKFAST · 08:00',
    goalTagLabel: '輕盈控卡 · 10 分鐘',
    mealPeriodLabel: '早餐',
    categories: ['morning', 'light', 'quick'],
    kcal: 340,
    protein: 24,
    carbs: 36,
    fat: 8,
    minutes: 10,
    keywords: '希臘優格 莓果 燕麥 藍莓 早餐 奇亞籽 輕盈',
    shortDescription: '無糖希臘優格搭新鮮藍莓與奇亞籽，早晨零負擔補充益生菌與膳食纖維。',
    detailDescription: '以高蛋白無糖希臘優格為基底，搭配低 GI 傳統燕麥片與抗氧化莓果，早晨 10 分鐘喚醒清爽代謝。',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCU1d3HZ3G4xw8Bau7BApOePmyBacInQeo84FWgV9KqIW9bd2ziCTFR1Ktxa7bkJumpjpLU7b3KEip2n7fW5tCrwHG87mgeBw5LXdFpmuC_786e2UjAI4ZUbqzoTnxUcH7FAq5vZYEDDeLWTYZiqljSegA7l3-sZFdv5lEhSMq39QTwkuePNXLMdUK2ubvASvU5ZvB3XWoSmUDU8RSvEjIUJsZCK32NUrcvwG5xcfCWGGUYySt0TJwhEA9hdvg3vJrvSHfv',
    idolNote: '「早上行程比較滿的時候，我會把燕麥先泡好，配藍莓跟無糖優格吃，清爽又很有精神。」',
    ingredients: [
      { id: 'yogurt', name: '無糖希臘優格', baseQty: 180, unit: 'g' },
      { id: 'oats', name: '即食傳統大燕麥片', baseQty: 35, unit: 'g' },
      { id: 'blueberry', name: '新鮮藍莓與覆盆莓', baseQty: 60, unit: 'g' },
      { id: 'chia', name: '奇亞籽', baseQty: 10, unit: 'g' },
      { id: 'almond', name: '無調味烤杏仁片', baseQty: 12, unit: 'g' },
    ],
    steps: [
      {
        code: 'STEP 01',
        title: '溫潤燕麥打底',
        description: '將大燕麥片加入 50 ml 溫水或無糖豆漿拌勻靜置 2 分鐘，讓穀物吸收水分呈現柔滑口感。',
      },
      {
        code: 'STEP 02',
        title: '鋪上希臘優格',
        description: '在碗中鋪入冰涼厚實的無糖希臘優格，用湯匙背輕輕抹平表面形成雙層基底。',
      },
      {
        code: 'STEP 03',
        title: '點綴鮮果與種子',
        description: '洗淨藍莓與覆盆莓擦乾後均勻擺放，撒上奇亞籽增加膳食纖維與飽足感。',
      },
      {
        code: 'STEP 04',
        title: '增添堅果香氣',
        description: '最後撒上無調味烤杏仁片增加酥脆層次，不需額外淋糖漿即可直接享用。',
      },
    ],
  },
  {
    id: 'salmon-poke',
    title: '香煎鮭魚酪梨藜麥碗',
    slotLabel: 'LUNCH · 12:30',
    goalTagLabel: '高蛋白增肌 · 15 分鐘',
    mealPeriodLabel: '午餐',
    categories: ['protein'],
    kcal: 490,
    protein: 36,
    carbs: 42,
    fat: 18,
    minutes: 15,
    keywords: '鮭魚 酪梨 藜麥 毛豆 午餐 高蛋白 海鮮',
    shortDescription: '富含 Omega-3 的香煎鮭魚排搭配三色藜麥與酪梨，練後修復首選。',
    detailDescription: '富含 Omega-3 的香煎鮭魚排搭配三色藜麥與酪梨，練舞與運動後的黃金修復餐。',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCMfOZTVaoZW--Pr7HJKQfzVoKpz-QMg4e79h1eWSb4LosvW7b7lwXXKK8IZbtq8cqw8guqK6rRyqjqkcXJcQvRFD-o2EPp9dxiAxKQMhyDqVXQ29UsCvI7mwcvSXANo1OoZH2w4Mja4CkTrSgP54D4v_c9qMnL4wypuUEJvbU099MmOS0zYqPXCo9emO3Me65a1Rd4aiDbt__ZiDs8If92QVQw3rGjZQrlEbDRPLIKNyO5hlWzUbLiOI2QAufHgVc',
    idolNote: '「乾鍋直接煎鮭魚就夠香了，擠一點新鮮檸檬汁更清爽！」',
    ingredients: [
      { id: 'salmon', name: '鮭魚菲力（去刺）', baseQty: 150, unit: 'g' },
      { id: 'quinoa', name: '熟三色藜麥', baseQty: 120, unit: 'g' },
      { id: 'avocado', name: '新鮮酪梨', baseQty: 0.5, unit: '顆' },
      { id: 'edamame', name: '水煮毛豆仁', baseQty: 40, unit: 'g' },
      { id: 'greens', name: '綜合嫩葉生菜與櫻桃蘿蔔', baseQty: 60, unit: 'g' },
    ],
    steps: [
      {
        code: 'STEP 01',
        title: '備料調味',
        description: '鮭魚菲力擦乾水分，兩面均勻撒上海鹽與現磨黑胡椒靜置 3 分鐘；酪梨切薄片、櫻桃蘿蔔切片備用。',
      },
      {
        code: 'STEP 02',
        title: '乾煎鮭魚',
        description: '不沾鍋中小火熱鍋（不需額外加油），魚皮朝下煎 4 分鐘至金黃酥脆，翻面再煎 3 分鐘即可起鍋。',
      },
      {
        code: 'STEP 03',
        title: '組合能量碗',
        description: '碗底鋪上溫熱的三色藜麥與綜合嫩葉，依序擺上鮭魚、酪梨片、毛豆仁與櫻桃蘿蔔。',
      },
      {
        code: 'STEP 04',
        title: '清爽提味',
        description: '淋上 1 大匙新鮮檸檬汁與少許特級初榨橄欖油，拌勻後即可享用！',
      },
    ],
  },
  {
    id: 'shrimp-bowl',
    title: '嫩煎蒜香鮮蝦毛豆碗',
    slotLabel: 'POWER BOWL · 12 分鐘',
    goalTagLabel: '高蛋白增肌 · 12 分鐘',
    mealPeriodLabel: '主餐',
    categories: ['protein'],
    kcal: 410,
    protein: 32,
    carbs: 44,
    fat: 10,
    minutes: 12,
    keywords: '鮮蝦 蝦仁 毛豆 地瓜 藜麥 能量碗 海鮮 高蛋白',
    shortDescription: '低脂鮮蝦配烤地瓜丁與毛豆仁，清爽高蛋白同時兼顧優質複合碳水。',
    detailDescription: '去腸泥白蝦以少許蒜末快炒鎖住鮮甜，搭配蒸烤台農 57 號地瓜與雙色藜麥，提供持久穩定的訓練能量。',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBam4CZig-VtQP_bsuBO7eJfnT9Ktn81xVeLHa3yAFNz5JfcjGI5jiMOi0PTcmwh5UzuWjJfgGUC5xFGqp_BENL-cM47X8ogYy2IsWRa190wEzHVvChShzlxmf5bvz5YHUNvK5Vz1o-u7Yt6ZMPRMEVkZem2dxo9tQRxRRPttmOxt3IiswHOGjx__0JILPooH2P3xYT6zwTGn2SC-PIZC6xMvRaqSprQwWbcVdX0YQizq3RzggT2CRoHtXrdAHWQi5u',
    idolNote: '「地瓜的天然甜味搭配蒜香鮮蝦特別滿足，而且不會有油膩負擔。」',
    ingredients: [
      { id: 'shrimp', name: '鮮甜去殼白蝦仁', baseQty: 140, unit: 'g' },
      { id: 'sweet-potato', name: '蒸烤金黃地瓜丁', baseQty: 110, unit: 'g' },
      { id: 'edamame-2', name: '去莢毛豆仁', baseQty: 50, unit: 'g' },
      { id: 'quinoa-2', name: '熟白藜麥', baseQty: 80, unit: 'g' },
      { id: 'garlic', name: '蒜末與義式香料', baseQty: 8, unit: 'g' },
    ],
    steps: [
      {
        code: 'STEP 01',
        title: '處理食材',
        description: '白蝦仁開背去腸泥後以紙巾壓乾，撒上少許海鹽與白胡椒抓醃；地瓜切 1.5 公分小丁備用。',
      },
      {
        code: 'STEP 02',
        title: '烘烤地瓜丁',
        description: '地瓜丁噴極少許橄欖油，氣炸或烤箱 180°C 烘烤 10 分鐘至邊緣微焦香甜。',
      },
      {
        code: 'STEP 03',
        title: '快炒蒜香蝦仁',
        description: '平底鍋噴 1 茶匙油爆香蒜末，放入蝦仁中大火雙面煎約 2 分半鐘至捲曲變紅。',
      },
      {
        code: 'STEP 04',
        title: '分區擺盤完成',
        description: '取深碗鋪入藜麥與生菜，整齊排入鮮蝦、烤地瓜與毛豆仁，撒上義式乾燥香草即可上桌。',
      },
    ],
  },
  {
    id: 'chicken-wrap',
    title: '烤雞胸酪梨全麥捲餅',
    slotLabel: 'QUICK WRAP · 10 分鐘',
    goalTagLabel: '快速備餐 · 10 分鐘',
    mealPeriodLabel: '輕食',
    categories: ['protein', 'quick', 'light'],
    kcal: 385,
    protein: 30,
    carbs: 32,
    fat: 13,
    minutes: 10,
    keywords: '雞胸肉 酪梨 捲餅 全麥 快速 輕盈',
    shortDescription: '舒肥香草雞胸配切片酪梨與綜合嫩葉，外帶通勤也能輕鬆吃得乾淨。',
    detailDescription: '選用低溫舒肥軟嫩雞胸肉搭配高纖全麥餅皮，包入綿密酪梨與爽脆蘿蔓，單手就能完食的高效率乾淨餐。',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDlGXl1jaWW3yeFJgnCH7f0e-JDQg7FONEM7sqIPUnayxkYQ4kGhMBCf2GbzibeTrW88VW9U-U7f3t8_dCr0b5EsXz3lCgumc0-sOHFF9BDdYBMPkmLcllqSJ8fnV9bOy5cEP7UksW26Fl1RdfVpNTSMRe_vwUwzzmSHjvC0W4iuvWLH62cyR-WiUyuOwRDYfflWckUyLSjQkF_28-pxCNGH_t9Ctbru-ZedK3iAJRs1hqCPaV8ZeEGgm3qWoB2Np0LIg',
    idolNote: '「趕通告或出門前只剩十分鐘的話，全麥捲餅是最方便又能補足蛋白質的選擇。」',
    ingredients: [
      { id: 'chicken', name: '舒肥香草雞胸肉切片', baseQty: 120, unit: 'g' },
      { id: 'tortilla', name: '高纖全麥捲餅皮', baseQty: 1, unit: '片' },
      { id: 'avocado-2', name: '熟酪梨切片', baseQty: 0.4, unit: '顆' },
      { id: 'romaine', name: '脆甜蘿蔓與紫高麗菜絲', baseQty: 55, unit: 'g' },
      { id: 'yogurt-sauce', name: '無糖優格芥末籽醬', baseQty: 20, unit: 'g' },
    ],
    steps: [
      {
        code: 'STEP 01',
        title: '乾烙餅皮',
        description: '全麥餅皮放入無油平底鍋小火每面加熱 20 秒至微溫柔韌，避免捲起時破裂。',
      },
      {
        code: 'STEP 02',
        title: '抹上清爽優格醬',
        description: '餅皮中央均勻抹上無糖優格與第戎芥末籽醬，取代傳統高熱量美乃滋。',
      },
      {
        code: 'STEP 03',
        title: '層層疊放餡料',
        description: '依序鋪上瀝乾水分的蘿蔓葉、紫高麗菜絲、舒肥雞胸肉片與新鮮酪梨切片。',
      },
      {
        code: 'STEP 04',
        title: '收口對切享用',
        description: '左右兩側向內折起後緊實捲成圓筒狀，斜切對半即可裝盒帶走或立刻品嚐。',
      },
    ],
  },
  {
    id: 'matcha-smoothie',
    title: '抹茶燕麥高蛋白飲',
    slotLabel: 'BOOST · 5 分鐘',
    goalTagLabel: '快速備餐 · 5 分鐘',
    mealPeriodLabel: '飲品補給',
    categories: ['protein', 'quick', 'light'],
    kcal: 240,
    protein: 26,
    carbs: 18,
    fat: 6,
    minutes: 5,
    keywords: '抹茶 燕麥奶 蛋白飲 奇亞籽 飲品 乳糖減量',
    shortDescription: '宇治抹茶粉融合無糖燕麥奶與植物蛋白，5 分鐘完成午後提神補給。',
    detailDescription: '零乳糖植物性高蛋白配方，將京都抹茶的回甘茶韻結合滑順無糖燕麥奶，午後練後迅速修復不脹氣。',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrC-E1igVDYsvBdTTAplm9L-UPR6EOUXJ2hS8mKVemAED0GkHPEFUg9zc4F6190dmnXSj3KKiElzFR0PD2NG9A7q0Y3ECDkoqKWYhvXqb7CsvDYKun_j7xZjpRSBoajn_ag-FCfeYhyPSOaZsnXgY1U6tsIiWqc3mwfMU2WOujtvmxZCA5l-3XnCGCzpLaquMjcllzirFsN78B-XuHKU18gppFVKarUeGmSaXtnnhzWdMCNHvz3-x1mvlTYvClNOkvlDPqZhpQ',
    idolNote: '「下午容易疲倦的時候，用無糖燕麥奶打一杯冰抹茶蛋白飲，比喝含糖手搖飲舒服很多。」',
    ingredients: [
      { id: 'matcha', name: '無糖純宇治抹茶粉', baseQty: 4, unit: 'g' },
      { id: 'oatmilk', name: '無糖高鈣燕麥奶', baseQty: 260, unit: 'ml' },
      { id: 'protein-powder', name: '原味植物分離蛋白粉', baseQty: 30, unit: 'g' },
      { id: 'banana', name: '冷凍熟香蕉塊（天然微甜）', baseQty: 40, unit: 'g' },
      { id: 'chia-2', name: '白奇亞籽', baseQty: 5, unit: 'g' },
    ],
    steps: [
      {
        code: 'STEP 01',
        title: '溫水刷開抹茶',
        description: '抹茶粉先以 30 ml 溫開水攪拌至完全溶解無結塊，保留細緻茶香與色澤。',
      },
      {
        code: 'STEP 02',
        title: '加入蛋白粉與燕麥奶',
        description: '將冰鎮無糖燕麥奶、植物蛋白粉與冷凍香蕉塊放入果汁機或搖搖杯中。',
      },
      {
        code: 'STEP 03',
        title: '高速打發綿密',
        description: '倒入調好的抹茶液，攪打 25 秒至質地絲滑綿密並呈現自然奶泡。',
      },
      {
        code: 'STEP 04',
        title: '撒上奇亞籽',
        description: '倒入高腳杯後於表面輕撒白奇亞籽即可飲用，建議 15 分鐘內品嚐最佳風味。',
      },
    ],
  },
  {
    id: 'tofu-salad',
    title: '胡麻味噌嫩豆腐蘆筍溫沙拉',
    slotLabel: 'DINNER · 18:30',
    goalTagLabel: '輕盈控卡 · 12 分鐘',
    mealPeriodLabel: '晚餐',
    categories: ['light'],
    kcal: 310,
    protein: 22,
    carbs: 16,
    fat: 14,
    minutes: 12,
    keywords: '豆腐 蘆筍 溫沙拉 晚餐 味噌 溏心蛋 輕盈',
    shortDescription: '低脂植物蛋白搭配溫熱烤蘆筍與溏心蛋，夜間暖胃無負擔。',
    detailDescription: '夜間避免過多生冷蔬菜與高碳水，以溫熱炙烤綠蘆筍搭配滑嫩板豆腐與半熟溏心蛋，輕盈收尾一整天。',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBagyybLwFugMmIrQRG2BAyVs78h6Vlr3iKlJIg4ExDrMLsx1w4jcfqoky4X20HLft4yhS__oe2KRx7gwP2Jy2Tedo5fNe_2miclMlJ-QXO_3IXlyvVhzWY-rK2ZPo5OsGWSE7001RKi5ztPIx3dvtaFQIBmDvF9cYZrQBnNmrn6fI80uieVqfLuyTCJDNSeVLGQpHD5_PwvgUumbJjrufze0UQY0vpgkZLEHTOWFmzCtFCs4WFQYdDrOT94bYQvjE',
    idolNote: '「晚餐想吃得比較清淡但又要有滿足感，把蘆筍煎得微溫配味噌胡麻豆腐很剛好。」',
    ingredients: [
      { id: 'tofu', name: '非基改有機嫩板豆腐', baseQty: 180, unit: 'g' },
      { id: 'asparagus', name: '新鮮綠蘆筍（去老梗）', baseQty: 100, unit: 'g' },
      { id: 'egg', name: '低溫水煮溏心蛋', baseQty: 1, unit: '顆' },
      { id: 'tomato', name: '烤小番茄與芝麻葉', baseQty: 50, unit: 'g' },
      { id: 'miso-sesame', name: '減鹽白味噌胡麻醬', baseQty: 18, unit: 'g' },
    ],
    steps: [
      {
        code: 'STEP 01',
        title: '豆腐壓水切塊',
        description: '嫩板豆腐以廚房紙巾包覆靜置 3 分鐘吸除多餘水分，切成一口大小方塊。',
      },
      {
        code: 'STEP 02',
        title: '乾煎蘆筍與番茄',
        description: '平底鍋中火乾煎綠蘆筍與對半切小番茄 3 分鐘，至表面微焦並散發清甜香氣。',
      },
      {
        code: 'STEP 03',
        title: '調製溫潤胡麻味噌醬',
        description: '將減鹽白味噌、純白芝麻醬與 1 大匙溫開水調勻成滑順淋醬。',
      },
      {
        code: 'STEP 04',
        title: '溫熱組盤上桌',
        description: '深盤底鋪入芝麻葉，放上豆腐、溫熱烤蘆筍與對切溏心蛋，均勻淋醬即可享用。',
      },
    ],
  },
];

export const CHALLENGE_DAYS: ChallengeDayConfig[] = [
  {
    day: 1,
    shortLabel: 'D1',
    title: 'DAY 01 · 已完成同步',
    slots: [
      { slotId: 'd1-b', periodLabel: 'BREAKFAST', mealId: 'yogurt-bowl', title: '希臘優格莓果燕麥碗', kcal: 340, protein: 24 },
      { slotId: 'd1-l', periodLabel: 'LUNCH', mealId: 'salmon-poke', title: '香煎鮭魚酪梨藜麥碗', kcal: 490, protein: 36 },
      { slotId: 'd1-d', periodLabel: 'DINNER', mealId: 'tofu-salad', title: '胡麻味噌嫩豆腐蘆筍溫沙拉', kcal: 610, protein: 34 },
    ],
  },
  {
    day: 2,
    shortLabel: 'D2',
    title: 'DAY 02 · 已完成同步',
    slots: [
      { slotId: 'd2-b', periodLabel: 'BREAKFAST', mealId: 'chicken-wrap', title: '烤雞胸酪梨全麥捲餅', kcal: 385, protein: 30 },
      { slotId: 'd2-l', periodLabel: 'LUNCH', mealId: 'shrimp-bowl', title: '嫩煎蒜香鮮蝦毛豆碗', kcal: 685, protein: 40 },
      { slotId: 'd2-d', periodLabel: 'DINNER', mealId: 'tofu-salad', title: '胡麻味噌嫩豆腐蘆筍溫沙拉', kcal: 410, protein: 26 },
    ],
  },
  {
    day: 3,
    shortLabel: 'D3',
    title: 'DAY 03 · 已完成同步',
    slots: [
      { slotId: 'd3-b', periodLabel: 'BREAKFAST', mealId: 'yogurt-bowl', title: '希臘優格莓果燕麥碗', kcal: 340, protein: 24 },
      { slotId: 'd3-l', periodLabel: 'LUNCH', mealId: 'salmon-poke', title: '香煎鮭魚酪梨藜麥碗', kcal: 490, protein: 36 },
      { slotId: 'd3-d', periodLabel: 'DINNER', mealId: 'matcha-smoothie', title: '抹茶燕麥高蛋白飲', kcal: 560, protein: 30 },
    ],
  },
  {
    day: 4,
    shortLabel: 'D4',
    title: 'DAY 04 · 今日紀錄',
    slots: [
      { slotId: 'd4-b', periodLabel: 'BREAKFAST', mealId: 'yogurt-bowl', title: '希臘優格莓果燕麥碗', kcal: 340, protein: 24 },
      { slotId: 'd4-l', periodLabel: 'LUNCH', mealId: 'salmon-poke', title: '香煎鮭魚酪梨藜麥碗', kcal: 490, protein: 36 },
      { slotId: 'd4-d', periodLabel: 'DINNER', mealId: 'tofu-salad', title: '胡麻味噌嫩豆腐蘆筍溫沙拉', kcal: 310, protein: 22 },
    ],
  },
  {
    day: 5,
    shortLabel: 'D5',
    title: 'DAY 05 · 明日預定菜單',
    slots: [
      { slotId: 'd5-b', periodLabel: 'BREAKFAST', mealId: 'matcha-smoothie', title: '抹茶燕麥高蛋白飲', kcal: 240, protein: 26 },
      { slotId: 'd5-l', periodLabel: 'LUNCH', mealId: 'shrimp-bowl', title: '嫩煎蒜香鮮蝦毛豆碗', kcal: 410, protein: 32 },
      { slotId: 'd5-d', periodLabel: 'DINNER', mealId: 'tofu-salad', title: '胡麻味噌嫩豆腐蘆筍溫沙拉', kcal: 310, protein: 22 },
    ],
  },
  {
    day: 6,
    shortLabel: 'D6',
    title: 'DAY 06 · 週末輕盈計畫',
    slots: [
      { slotId: 'd6-b', periodLabel: 'BREAKFAST', mealId: 'yogurt-bowl', title: '希臘優格莓果燕麥碗', kcal: 340, protein: 24 },
      { slotId: 'd6-l', periodLabel: 'LUNCH', mealId: 'chicken-wrap', title: '烤雞胸酪梨全麥捲餅', kcal: 385, protein: 30 },
      { slotId: 'd6-d', periodLabel: 'DINNER', mealId: 'salmon-poke', title: '香煎鮭魚酪梨藜麥碗', kcal: 490, protein: 36 },
    ],
  },
  {
    day: 7,
    shortLabel: 'D7',
    title: 'DAY 07 · 週期達成日',
    slots: [
      { slotId: 'd7-b', periodLabel: 'BREAKFAST', mealId: 'yogurt-bowl', title: '希臘優格莓果燕麥碗', kcal: 340, protein: 24 },
      { slotId: 'd7-l', periodLabel: 'LUNCH', mealId: 'salmon-poke', title: '香煎鮭魚酪梨藜麥碗', kcal: 490, protein: 36 },
      { slotId: 'd7-d', periodLabel: 'DINNER', mealId: 'tofu-salad', title: '胡麻味噌嫩豆腐蘆筍溫沙拉', kcal: 310, protein: 22 },
    ],
  },
];

export const BODY_GOALS: BodyGoalOption[] = [
  {
    id: 'slim',
    title: '輕盈減脂',
    subtitle: '建議 1,350 kcal · 高纖低脂、夜間輕食',
    recommendedKcal: 1350,
    recommendedProtein: 85,
  },
  {
    id: 'tone',
    title: '舞台緊實（恩奭同步推薦）',
    subtitle: '建議 1,500 kcal · 95g 蛋白、均衡代謝',
    recommendedKcal: 1500,
    recommendedProtein: 95,
  },
  {
    id: 'maintain',
    title: '健康維持',
    subtitle: '建議 1,700 kcal · 原型食物、穩定能量',
    recommendedKcal: 1700,
    recommendedProtein: 90,
  },
];

export const DIETARY_PREFERENCES: PreferenceOption[] = [
  { id: 'no_sugar', label: '不加精緻糖' },
  { id: 'seafood', label: '偏好海鮮' },
  { id: 'low_lactose', label: '乳糖減量' },
  { id: 'high_protein', label: '高蛋白優先' },
  { id: 'no_beef', label: '不吃牛肉' },
  { id: 'if_168', label: '168 輕斷食' },
];

export const REMINDER_OPTIONS: ReminderOption[] = [
  { id: 'morning', title: '早安晨間食譜推播', subtitle: '每日 08:00 準時提醒' },
  { id: 'afternoon', title: '午後飲水與蛋白補給', subtitle: '每日 15:00 溫柔提醒' },
  { id: 'bedtime', title: '睡前 3 小時停食提醒', subtitle: '每日 20:30 協助調整作息' },
];
