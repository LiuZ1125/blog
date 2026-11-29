export interface Movie {
  /** 中文片名 */
  title: string;
  /** 英文原名 */
  en: string;
  /** 上映/首播年份 */
  year: number;
  universe: 'MCU' | 'DC';
  /** movie=电影，series=剧集/特别篇 */
  kind: 'movie' | 'series';
  /** IMDb 评分（2026-11 查询；多季剧集为整剧评分，故各季相同） */
  imdb: number;
  /** 我的短评：想写就在对应条目后面加一行 note: '...' */
  note?: string;
  /** 我的评分（0-10，可选） */
  myRating?: number;
}

export const movies: Movie[] = [
  // ---------- MCU · 电影 ----------
  { title: '钢铁侠', en: 'Iron Man', year: 2008, universe: 'MCU', kind: 'movie', imdb: 7.9 },
  { title: '无敌浩克', en: 'The Incredible Hulk', year: 2008, universe: 'MCU', kind: 'movie', imdb: 6.6 },
  { title: '钢铁侠2', en: 'Iron Man 2', year: 2010, universe: 'MCU', kind: 'movie', imdb: 6.9 },
  { title: '雷神', en: 'Thor', year: 2011, universe: 'MCU', kind: 'movie', imdb: 7.0 },
  { title: '美国队长', en: 'Captain America: The First Avenger', year: 2011, universe: 'MCU', kind: 'movie', imdb: 6.9 },
  { title: '复仇者联盟', en: 'The Avengers', year: 2012, universe: 'MCU', kind: 'movie', imdb: 8.0 },
  { title: '钢铁侠3', en: 'Iron Man 3', year: 2013, universe: 'MCU', kind: 'movie', imdb: 7.1 },
  { title: '雷神2：黑暗世界', en: 'Thor: The Dark World', year: 2013, universe: 'MCU', kind: 'movie', imdb: 6.7 },
  { title: '美国队长2：冬日战士', en: 'Captain America: The Winter Soldier', year: 2014, universe: 'MCU', kind: 'movie', imdb: 7.7 },
  { title: '银河护卫队', en: 'Guardians of the Galaxy', year: 2014, universe: 'MCU', kind: 'movie', imdb: 8.0 },
  { title: '复仇者联盟2：奥创纪元', en: 'Avengers: Age of Ultron', year: 2015, universe: 'MCU', kind: 'movie', imdb: 7.3 },
  { title: '蚁人', en: 'Ant-Man', year: 2015, universe: 'MCU', kind: 'movie', imdb: 7.2 },
  { title: '美国队长3：内战', en: 'Captain America: Civil War', year: 2016, universe: 'MCU', kind: 'movie', imdb: 7.8 },
  { title: '奇异博士', en: 'Doctor Strange', year: 2016, universe: 'MCU', kind: 'movie', imdb: 7.5 },
  { title: '银河护卫队2', en: 'Guardians of the Galaxy Vol. 2', year: 2017, universe: 'MCU', kind: 'movie', imdb: 7.6 },
  { title: '蜘蛛侠：英雄归来', en: 'Spider-Man: Homecoming', year: 2017, universe: 'MCU', kind: 'movie', imdb: 7.4 },
  { title: '雷神3：诸神黄昏', en: 'Thor: Ragnarok', year: 2017, universe: 'MCU', kind: 'movie', imdb: 7.9 },
  { title: '黑豹', en: 'Black Panther', year: 2018, universe: 'MCU', kind: 'movie', imdb: 7.3 },
  { title: '复仇者联盟3：无限战争', en: 'Avengers: Infinity War', year: 2018, universe: 'MCU', kind: 'movie', imdb: 8.4 },
  { title: '蚁人2：黄蜂女现身', en: 'Ant-Man and the Wasp', year: 2018, universe: 'MCU', kind: 'movie', imdb: 7.0 },
  { title: '惊奇队长', en: 'Captain Marvel', year: 2019, universe: 'MCU', kind: 'movie', imdb: 6.7 },
  { title: '复仇者联盟4：终局之战', en: 'Avengers: Endgame', year: 2019, universe: 'MCU', kind: 'movie', imdb: 8.4 },
  { title: '蜘蛛侠：英雄远征', en: 'Spider-Man: Far from Home', year: 2019, universe: 'MCU', kind: 'movie', imdb: 7.3 },
  { title: '黑寡妇', en: 'Black Widow', year: 2021, universe: 'MCU', kind: 'movie', imdb: 6.6 },
  { title: '尚气与十环传奇', en: 'Shang-Chi and the Legend of the Ten Rings', year: 2021, universe: 'MCU', kind: 'movie', imdb: 7.3 },
  { title: '永恒族', en: 'Eternals', year: 2021, universe: 'MCU', kind: 'movie', imdb: 6.2 },
  { title: '蜘蛛侠：英雄无归', en: 'Spider-Man: No Way Home', year: 2021, universe: 'MCU', kind: 'movie', imdb: 8.1 },
  { title: '奇异博士2：疯狂多元宇宙', en: 'Doctor Strange in the Multiverse of Madness', year: 2022, universe: 'MCU', kind: 'movie', imdb: 6.8 },
  { title: '雷神4：爱与雷霆', en: 'Thor: Love and Thunder', year: 2022, universe: 'MCU', kind: 'movie', imdb: 6.1 },
  { title: '黑豹2：瓦坎达万岁', en: 'Black Panther: Wakanda Forever', year: 2022, universe: 'MCU', kind: 'movie', imdb: 6.6 },
  { title: '蚁人与黄蜂女：量子狂潮', en: 'Ant-Man and the Wasp: Quantumania', year: 2023, universe: 'MCU', kind: 'movie', imdb: 6.0 },
  { title: '银河护卫队3', en: 'Guardians of the Galaxy Vol. 3', year: 2023, universe: 'MCU', kind: 'movie', imdb: 7.9 },
  { title: '惊奇队长2', en: 'The Marvels', year: 2023, universe: 'MCU', kind: 'movie', imdb: 5.4 },
  { title: '死侍与金刚狼', en: 'Deadpool & Wolverine', year: 2024, universe: 'MCU', kind: 'movie', imdb: 7.5 },
  { title: '美国队长4', en: 'Captain America: Brave New World', year: 2025, universe: 'MCU', kind: 'movie', imdb: 5.6 },
  { title: '雷霆特攻队', en: 'Thunderbolts*', year: 2025, universe: 'MCU', kind: 'movie', imdb: 7.1 },
  { title: '神奇四侠：初露锋芒', en: 'The Fantastic Four: First Steps', year: 2025, universe: 'MCU', kind: 'movie', imdb: 6.8 },
  { title: '蜘蛛侠：崭新之日', en: 'Spider-Man: Brand New Day', year: 2026, universe: 'MCU', kind: 'movie', imdb: 7.9 },

  // ---------- MCU · 剧集 ----------
  { title: '旺达幻视', en: 'WandaVision', year: 2021, universe: 'MCU', kind: 'series', imdb: 7.9 },
  { title: '猎鹰与冬兵', en: 'The Falcon and the Winter Soldier', year: 2021, universe: 'MCU', kind: 'series', imdb: 7.1 },
  { title: '洛基 第一季', en: 'Loki (Season 1)', year: 2021, universe: 'MCU', kind: 'series', imdb: 8.2 },
  { title: '假如…？ 第一季', en: 'What If...? (Season 1)', year: 2021, universe: 'MCU', kind: 'series', imdb: 7.3 },
  { title: '鹰眼', en: 'Hawkeye', year: 2021, universe: 'MCU', kind: 'series', imdb: 7.4 },
  { title: '月光骑士', en: 'Moon Knight', year: 2022, universe: 'MCU', kind: 'series', imdb: 7.3 },
  { title: '惊奇少女', en: 'Ms. Marvel', year: 2022, universe: 'MCU', kind: 'series', imdb: 6.2 },
  { title: '我是格鲁特 第一季', en: 'I Am Groot (Season 1)', year: 2022, universe: 'MCU', kind: 'series', imdb: 6.7 },
  { title: '女浩克', en: 'She-Hulk: Attorney at Law', year: 2022, universe: 'MCU', kind: 'series', imdb: 5.2 },
  { title: '暗夜狼人', en: 'Werewolf by Night', year: 2022, universe: 'MCU', kind: 'series', imdb: 7.1 },
  { title: '银河护卫队：假日特辑', en: 'The Guardians of the Galaxy Holiday Special', year: 2022, universe: 'MCU', kind: 'series', imdb: 6.9 },
  { title: '秘密入侵', en: 'Secret Invasion', year: 2023, universe: 'MCU', kind: 'series', imdb: 5.8 },
  { title: '我是格鲁特 第二季', en: 'I Am Groot (Season 2)', year: 2023, universe: 'MCU', kind: 'series', imdb: 6.7 },
  { title: '洛基 第二季', en: 'Loki (Season 2)', year: 2023, universe: 'MCU', kind: 'series', imdb: 8.2 },
  { title: '假如…？ 第二季', en: 'What If...? (Season 2)', year: 2023, universe: 'MCU', kind: 'series', imdb: 7.3 },
  { title: '回声', en: 'Echo', year: 2024, universe: 'MCU', kind: 'series', imdb: 5.9 },
  { title: 'X战警97 第一季', en: "X-Men '97 (Season 1)", year: 2024, universe: 'MCU', kind: 'series', imdb: 8.7 },
  { title: '女巫阿加莎', en: 'Agatha All Along', year: 2024, universe: 'MCU', kind: 'series', imdb: 7.2 },
  { title: '假如…？ 第三季', en: 'What If...? (Season 3)', year: 2024, universe: 'MCU', kind: 'series', imdb: 7.3 },
  { title: '你的友好邻居蜘蛛侠 第一季', en: 'Your Friendly Neighborhood Spider-Man (Season 1)', year: 2025, universe: 'MCU', kind: 'series', imdb: 7.5 },
  { title: '夜魔侠：重生 第一季', en: 'Daredevil: Born Again (Season 1)', year: 2025, universe: 'MCU', kind: 'series', imdb: 8.1 },
  { title: '钢铁之心', en: 'Ironheart', year: 2025, universe: 'MCU', kind: 'series', imdb: 4.5 },
  { title: '瓦坎达之眼', en: 'Eyes of Wakanda', year: 2025, universe: 'MCU', kind: 'series', imdb: 6.2 },
  { title: '漫威丧尸', en: 'Marvel Zombies', year: 2025, universe: 'MCU', kind: 'series', imdb: 7.0 },
  { title: '奇迹人', en: 'Wonder Man', year: 2026, universe: 'MCU', kind: 'series', imdb: 7.4 },
  { title: '夜魔侠：重生 第二季', en: 'Daredevil: Born Again (Season 2)', year: 2026, universe: 'MCU', kind: 'series', imdb: 8.1 },
  { title: '惩罚者：最后一击', en: 'The Punisher: One Last Kill', year: 2026, universe: 'MCU', kind: 'series', imdb: 7.0 },
  { title: 'X战警97 第二季', en: "X-Men '97 (Season 2)", year: 2026, universe: 'MCU', kind: 'series', imdb: 8.7 },
  { title: '幻视探寻', en: 'VisionQuest', year: 2026, universe: 'MCU', kind: 'series', imdb: 7.7 },

  // ---------- DCU · 新宇宙（电影 + 剧集，老 DCEU 不收） ----------
  { title: '生物突击队 第一季', en: 'Creature Commandos (Season 1)', year: 2024, universe: 'DC', kind: 'series', imdb: 7.8 },
  { title: '超人', en: 'Superman', year: 2025, universe: 'DC', kind: 'movie', imdb: 7.0 },
  { title: '和平使者 第二季', en: 'Peacemaker (Season 2)', year: 2025, universe: 'DC', kind: 'series', imdb: 8.2 },
  { title: '超级少女', en: 'Supergirl', year: 2026, universe: 'DC', kind: 'movie', imdb: 5.8 },
  { title: '绿灯军团 第一季', en: 'Lanterns (Season 1)', year: 2026, universe: 'DC', kind: 'series', imdb: 7.7 },
  { title: '泥脸', en: 'Clayface', year: 2026, universe: 'DC', kind: 'movie', imdb: 7.5 },
];
