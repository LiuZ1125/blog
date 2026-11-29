export interface Movie {
  /** 中文片名 */
  title: string;
  /** 英文原名 */
  en: string;
  /** 上映年份 */
  year: number;
  universe: 'MCU' | 'DC';
  /** IMDb 评分（2026-11 查询，来源 IMDb 数据集及榜单页交叉核验） */
  imdb: number;
  /** 我的短评：想写就在对应电影后面加一行 note: '...' */
  note?: string;
  /** 我的评分（0-10，可选） */
  myRating?: number;
}

export const movies: Movie[] = [
  { title: '钢铁侠', en: 'Iron Man', year: 2008, universe: 'MCU', imdb: 7.9 },
  { title: '无敌浩克', en: 'The Incredible Hulk', year: 2008, universe: 'MCU', imdb: 6.6 },
  { title: '钢铁侠2', en: 'Iron Man 2', year: 2010, universe: 'MCU', imdb: 6.9 },
  { title: '雷神', en: 'Thor', year: 2011, universe: 'MCU', imdb: 7.0 },
  { title: '美国队长', en: 'Captain America: The First Avenger', year: 2011, universe: 'MCU', imdb: 6.9 },
  { title: '复仇者联盟', en: 'The Avengers', year: 2012, universe: 'MCU', imdb: 8.0 },
  { title: '钢铁侠3', en: 'Iron Man 3', year: 2013, universe: 'MCU', imdb: 7.1 },
  { title: '雷神2：黑暗世界', en: 'Thor: The Dark World', year: 2013, universe: 'MCU', imdb: 6.7 },
  { title: '美国队长2：冬日战士', en: 'Captain America: The Winter Soldier', year: 2014, universe: 'MCU', imdb: 7.7 },
  { title: '银河护卫队', en: 'Guardians of the Galaxy', year: 2014, universe: 'MCU', imdb: 8.0 },
  { title: '复仇者联盟2：奥创纪元', en: 'Avengers: Age of Ultron', year: 2015, universe: 'MCU', imdb: 7.3 },
  { title: '蚁人', en: 'Ant-Man', year: 2015, universe: 'MCU', imdb: 7.2 },
  { title: '美国队长3：内战', en: 'Captain America: Civil War', year: 2016, universe: 'MCU', imdb: 7.8 },
  { title: '奇异博士', en: 'Doctor Strange', year: 2016, universe: 'MCU', imdb: 7.5 },
  { title: '银河护卫队2', en: 'Guardians of the Galaxy Vol. 2', year: 2017, universe: 'MCU', imdb: 7.6 },
  { title: '蜘蛛侠：英雄归来', en: 'Spider-Man: Homecoming', year: 2017, universe: 'MCU', imdb: 7.4 },
  { title: '雷神3：诸神黄昏', en: 'Thor: Ragnarok', year: 2017, universe: 'MCU', imdb: 7.9 },
  { title: '黑豹', en: 'Black Panther', year: 2018, universe: 'MCU', imdb: 7.3 },
  { title: '复仇者联盟3：无限战争', en: 'Avengers: Infinity War', year: 2018, universe: 'MCU', imdb: 8.4 },
  { title: '蚁人2：黄蜂女现身', en: 'Ant-Man and the Wasp', year: 2018, universe: 'MCU', imdb: 7.0 },
  { title: '惊奇队长', en: 'Captain Marvel', year: 2019, universe: 'MCU', imdb: 6.7 },
  { title: '复仇者联盟4：终局之战', en: 'Avengers: Endgame', year: 2019, universe: 'MCU', imdb: 8.4 },
  { title: '蜘蛛侠：英雄远征', en: 'Spider-Man: Far from Home', year: 2019, universe: 'MCU', imdb: 7.3 },
  { title: '黑寡妇', en: 'Black Widow', year: 2021, universe: 'MCU', imdb: 6.6 },
  { title: '尚气与十环传奇', en: 'Shang-Chi and the Legend of the Ten Rings', year: 2021, universe: 'MCU', imdb: 7.3 },
  { title: '永恒族', en: 'Eternals', year: 2021, universe: 'MCU', imdb: 6.2 },
  { title: '蜘蛛侠：英雄无归', en: 'Spider-Man: No Way Home', year: 2021, universe: 'MCU', imdb: 8.1 },
  { title: '奇异博士2：疯狂多元宇宙', en: 'Doctor Strange in the Multiverse of Madness', year: 2022, universe: 'MCU', imdb: 6.8 },
  { title: '雷神4：爱与雷霆', en: 'Thor: Love and Thunder', year: 2022, universe: 'MCU', imdb: 6.1 },
  { title: '黑豹2：瓦坎达万岁', en: 'Black Panther: Wakanda Forever', year: 2022, universe: 'MCU', imdb: 6.6 },
  { title: '蚁人与黄蜂女：量子狂潮', en: 'Ant-Man and the Wasp: Quantumania', year: 2023, universe: 'MCU', imdb: 6.0 },
  { title: '银河护卫队3', en: 'Guardians of the Galaxy Vol. 3', year: 2023, universe: 'MCU', imdb: 7.9 },
  { title: '惊奇队长2', en: 'The Marvels', year: 2023, universe: 'MCU', imdb: 5.4 },
  { title: '死侍与金刚狼', en: 'Deadpool & Wolverine', year: 2024, universe: 'MCU', imdb: 7.5 },
  { title: '美国队长4', en: 'Captain America: Brave New World', year: 2025, universe: 'MCU', imdb: 5.6 },
  { title: '雷霆特攻队', en: 'Thunderbolts*', year: 2025, universe: 'MCU', imdb: 7.1 },
  { title: '神奇四侠：初露锋芒', en: 'The Fantastic Four: First Steps', year: 2025, universe: 'MCU', imdb: 6.8 },

  { title: '超人：钢铁之躯', en: 'Man of Steel', year: 2013, universe: 'DC', imdb: 7.1 },
  { title: '蝙蝠侠大战超人：正义黎明', en: 'Batman v Superman: Dawn of Justice', year: 2016, universe: 'DC', imdb: 6.4 },
  { title: '自杀小队', en: 'Suicide Squad', year: 2016, universe: 'DC', imdb: 5.9 },
  { title: '神奇女侠', en: 'Wonder Woman', year: 2017, universe: 'DC', imdb: 7.3 },
  { title: '正义联盟', en: 'Justice League', year: 2017, universe: 'DC', imdb: 6.0 },
  { title: '海王', en: 'Aquaman', year: 2018, universe: 'DC', imdb: 6.8 },
  { title: '雷霆沙赞！', en: 'Shazam!', year: 2019, universe: 'DC', imdb: 7.0 },
  { title: '猛禽小队和哈莉·奎茵', en: 'Birds of Prey', year: 2020, universe: 'DC', imdb: 6.0 },
  { title: '神奇女侠1984', en: 'Wonder Woman 1984', year: 2020, universe: 'DC', imdb: 5.3 },
  { title: 'X特遣队：全员集结', en: 'The Suicide Squad', year: 2021, universe: 'DC', imdb: 7.2 },
  { title: '新蝙蝠侠', en: 'The Batman', year: 2022, universe: 'DC', imdb: 7.8 },
  { title: '黑亚当', en: 'Black Adam', year: 2022, universe: 'DC', imdb: 6.1 },
  { title: '雷霆沙赞！众神之怒', en: 'Shazam! Fury of the Gods', year: 2023, universe: 'DC', imdb: 5.9 },
  { title: '闪电侠', en: 'The Flash', year: 2023, universe: 'DC', imdb: 6.6 },
  { title: '蓝甲虫', en: 'Blue Beetle', year: 2023, universe: 'DC', imdb: 5.9 },
  { title: '海王2：失落的王国', en: 'Aquaman and the Lost Kingdom', year: 2023, universe: 'DC', imdb: 5.6 },
  { title: '超人', en: 'Superman', year: 2025, universe: 'DC', imdb: 7.0 },
];
