import { useState, useEffect, useMemo } from "react";
// @ts-ignore - lunar-javascript 没有类型定义
import { Lunar, Solar } from "lunar-javascript";

export function useTime() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = time.getHours();
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();
  const formattedTime = `${hours.toString().padStart(2, "0")}:${minutes
    .toString()
    .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;

  const greeting = useMemo(() => {
    // 有趣又有人情味的问候语
    const greetings = {
      early: [ // 0-6点
        "夜深了，该休息啦",
        "熬夜对身体不好哦",
        "星光伴你入眠",
        "好梦",
      ],
      morning: [ // 6-9点
        "早安！新的一天开始啦",
        "早上好！喝杯咖啡吧",
        "早起的鸟儿有虫吃",
        "早安！今天也要加油",
      ],
      forenoon: [ // 9-12点
        "上午好！工作顺利吗",
        "上午好呀",
        "继续保持",
      ],
      noon: [ // 12-14点
        "午休时间到",
        "中午好！该吃饭啦",
        "午餐时间到",
      ],
      afternoon: [ // 14-17点
        "下午好！来杯下午茶",
        "下午好！继续加油",
        "下午的时光要愉快",
      ],
      evening: [ // 17-19点
        "傍晚好！下班了吗",
        "傍晚好！回家路上注意安全",
        "一天辛苦了",
      ],
      night: [ // 19-22点
        "晚上好！今天过得怎么样",
        "晚上好！放松一下吧",
        "夜幕降临",
      ],
      late: [ // 22-24点
        "夜深了",
        "该睡觉啦",
        "晚安",
      ],
    }

    let list: string[]
    if (hours < 6) list = greetings.early
    else if (hours < 9) list = greetings.morning
    else if (hours < 12) list = greetings.forenoon
    else if (hours < 14) list = greetings.noon
    else if (hours < 17) list = greetings.afternoon
    else if (hours < 19) list = greetings.evening
    else if (hours < 22) list = greetings.night
    else list = greetings.late

    // 随机选择一条
    return list[Math.floor(Math.random() * list.length)]
  }, [hours]);

  const formattedDate = time.toLocaleDateString("zh-CN", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  // 农历日期
  const lunarDate = useMemo(() => {
    try {
      const solar = Solar.fromDate(time);
      const lunar = solar.getLunar() as Lunar;
      const monthName = lunar.getMonthInChinese();
      const dayName = lunar.getDayInChinese();
      // 获取节气（如果当天是节气的话）
      const jieQi = lunar.getJieQi();
      // 获取节日
      const festivals = lunar.getFestivals() as string[];
      const festival = festivals.length > 0 ? festivals[0] : null;

      return {
        month: monthName,
        day: dayName,
        fullDate: `${monthName}月${dayName}`,
        jieQi: jieQi || null,
        festival: festival,
        // 显示优先级：节日 > 节气 > 普通日期
        display: festival || jieQi || `${monthName}月${dayName}`,
      };
    } catch (e) {
      return {
        month: "",
        day: "",
        fullDate: "",
        jieQi: null,
        festival: null,
        display: "",
      };
    }
  }, [time.getFullYear(), time.getMonth(), time.getDate()]);

  return {
    time,
    hours,
    minutes,
    formattedTime,
    formattedDate,
    lunarDate,
    greeting,
    isNight: hours < 6 || hours >= 19,
  };
}
