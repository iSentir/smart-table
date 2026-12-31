import { createComparison, defaultRules } from '../lib/compare.js';

// @todo: #4.3 — настроить компаратор
const compare = createComparison(defaultRules);

export function initFiltering(elements, indexes) {
  // @todo: #4.1 — заполнить выпадающие списки опциями

  Object.keys(indexes) // Получаем ключи из объекта
    .forEach((elementName) => {
      // Перебираем по именам
      elements[elementName].append(
        // в каждый элемент добавляем опции
        ...Object.values(indexes[elementName]) // формируем массив имён, значений опций
          .map((name) => {
            console.log(name, '--------name');

            // используйте name как значение и текстовое содержимое
            // @todo: создать и вернуть тег опции
            const option = document.createElement('option');

            option.value = name;
            option.textContent = name;

            return option;
          })
      );
    });

  return (data, state, action) => {
    // @todo: #4.2 — обработать очистку поля
    if (action?.name === 'clear') {
      const parentAction = action.parentElement;
      const input = parentAction.querySelector('input');

      if (input) {
        input.value = '';
      }
      const actionField = action.dataset.field;

      if (actionField) {
        state[actionField] = '';
      }
    }

    const { rowsPerPage, page, sortByDate, sortByTotal, search, ...filters } =
      state;

    // Склеиваем границы суммы в один диапазон [от, до]
    if ('totalFrom' in filters || 'totalTo' in filters) {
      filters.total = [filters.totalFrom ?? '', filters.totalTo ?? ''];
    }
    delete filters.totalFrom;
    delete filters.totalTo;

    // Приводим имя поля формы к полю данных
    if (filters.searchBySeller) {
      filters.seller = filters.searchBySeller;
    }
    delete filters.searchBySeller;
console.log('filters:', filters);
    // @todo: #4.5 — отфильтровать данные используя компаратор
    return data.filter((item) => compare(item, filters));
  };
}
