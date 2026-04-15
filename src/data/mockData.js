export const generateNews = (limit = 20, startIndex = 0) => {
  return Array.from({ length: limit }).map((_, index) => {
    const actualIndex = startIndex + index;
    return {
      id: String(actualIndex),
      title: `Новина #${actualIndex + 1}: Актуальні події`,
      description: `Детальний опис для новини номер ${actualIndex + 1}. Використовуємо FlatList для оптимізації`,
      image: `https://loremflickr.com/400/200/tech?lock=${actualIndex}` 
    };
  });
};

export const INITIAL_NEWS = generateNews(15);