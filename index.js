'use strict';

const { printReport } = require('./reporter');

/**
 * Константы для конфигурации матрицы.
 */
const ROWS = 10;
const COLS = 10;
const MIN_VALUE = -100;
const MAX_VALUE = 100;

/**
 * Генерирует случайное целое число в заданном диапазоне (включительно).
 * @param {number} min - Минимальное значение.
 * @param {number} max - Максимальное значение.
 * @returns {number} Случайное целое число.
 */
function getRandomInt(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Создает и заполняет двумерный массив случайными числами.
 * @param {number} rows - Количество строк.
 * @param {number} cols - Количество столбцов.
 * @param {number} min - Минимальное значение для генерации.
 * @param {number} max - Максимальное значение для генерации.
 * @returns {number[][]} Сгенерированный двумерный массив.
 */
function createMatrix(rows, cols, min, max) {
    const matrix = [];
    for (let i = 0; i < rows; i++) {
        const row = [];
        for (let j = 0; j < cols; j++) {
            row.push(getRandomInt(min, max));
        }
        matrix.push(row);
    }
    return matrix;
}

/**
 * Находит индекс строки с минимальным элементом во всей матрице.
 * @param {number[][]} matrix - Двумерный массив.
 * @returns {number} Индекс строки с минимальным элементом.
 */
function findRowIndexOfMinElement(matrix) {
    let minElement = Infinity;
    let rowIndexWithMin = -1;

    for (let i = 0; i < matrix.length; i++) {
        for (let j = 0; j < matrix[i].length; j++) {
            if (matrix[i][j] < minElement) {
                minElement = matrix[i][j];
                rowIndexWithMin = i;
            }
        }
    }
    return rowIndexWithMin;
}

/**
 * Находит наименьшее положительное число в строке.
 * @param {number[]} row - Массив чисел (строка).
 * @returns {number | null} Наименьшее положительное число или null, если таких нет.
 */
function findSmallestPositive(row) {
    let smallestPositive = Infinity;
    for (const num of row) {
        if (num > 0 && num < smallestPositive) {
            smallestPositive = num;
        }
    }
    return smallestPositive === Infinity ? null : smallestPositive;
}

/**
 * Рассчитывает минимальное количество замен, чтобы избежать
 * последовательностей из трех положительных или трех отрицательных чисел.
 * @param {number[]} row - Массив чисел (строка).
 * @returns {number} Минимальное количество замен.
 */
function calculateMinReplacements(row) {
    if (row.length < 3) {
        return 0;
    }

    let replacements = 0;
    let consecutiveCount = 0;
    let lastSign = 0;

    for (const num of row) {
        const currentSign = Math.sign(num);

        if (currentSign !== 0 && currentSign === lastSign) {
            consecutiveCount++;
        } else {
            consecutiveCount = 1;
            lastSign = currentSign;
        }

        if (consecutiveCount === 3) {
            replacements++;
            // Сбрасываем счетчик, так как мы "заменили" элемент,
            // и последовательность прервалась.
            consecutiveCount = 0;
            lastSign = 0; // Нейтральный знак, чтобы следующе число начало новую последовательность.
        }
    }
    return replacements;
}

/**
 * Подготавливает данные для отчета.
 * @param {number[][]} matrix - Двумерный массив.
 * @returns {object} Объект с данными для отчета.
 */
function prepareReportData(matrix) {
    const rowIndexWithMin = findRowIndexOfMinElement(matrix);
    const smallestPositives = matrix.map(findSmallestPositive);
    const replacements = matrix.map(calculateMinReplacements);
    const colWidth = String(MIN_VALUE).length + 1;

    return {
        matrix,
        rowIndexWithMin,
        smallestPositives,
        replacements,
        colWidth,
        cols: COLS
    };
}

/**
 * Основная функция для запуска скрипта.
 */
function main() {
    const matrix = createMatrix(ROWS, COLS, MIN_VALUE, MAX_VALUE);
    const reportData = prepareReportData(matrix);
    printReport(reportData);
}

main();
