'use strict';

/**
 * Выводит матрицу и сопутствующую информацию в консоль в виде таблицы.
 * @param {object} reportData - Данные для отчета.
 * @param {number[][]} reportData.matrix - Двумерный массив.
 * @param {number} reportData.rowIndexWithMin - Индекс строки с минимальным элементом.
 * @param {(number|null)[]} reportData.smallestPositives - Массив наименьших положительных чисел для каждой строки.
 * @param {number[]} reportData.replacements - Массив кол-ва замен для каждой строки.
 * @param {number} reportData.colWidth - Ширина одного числа в матрице.
 * @param {number} reportData.cols - Количество колонок в матрице.
 */
function printReport({ matrix, rowIndexWithMin, smallestPositives, replacements, colWidth, cols }) {
    
    // Определяем ширину колонок для консистентного выравнивания
    const ROWNUM_WIDTH = 3;
    const MATRIX_CONTENT_WIDTH = cols * colWidth;
    // Учитываем скобки и отступы: "[ " + контент + " ]"
    const MATRIX_TOTAL_WIDTH = MATRIX_CONTENT_WIDTH + 4;
    const INFO_WIDTH = 15;
    const SEPARATOR = ' | ';

    // Собираем заголовок таблицы
    const headerParts = [
        ' '.padStart(1), // Место для маркера '*'
        '№'.padStart(ROWNUM_WIDTH),
        'Массив'.padEnd(MATRIX_TOTAL_WIDTH),
        'Мин. положит.'.padStart(INFO_WIDTH),
        'Кол-во замен'.padStart(INFO_WIDTH)
    ];
    const header = headerParts.join(SEPARATOR);
    const separatorLine = '-'.repeat(header.length);

    // Выводим заголовок
    console.log('Сгенерированный массив и анализ данных:');
    console.log(separatorLine);
    console.log(header);
    console.log(separatorLine);

    // Выводим строки с данными
    matrix.forEach((row, index) => {
        const marker = (index === rowIndexWithMin) ? '*' : ' ';
        const rowNum = String(index + 1).padStart(ROWNUM_WIDTH, ' ');
        
        const matrixContent = row.map(num => String(num).padStart(colWidth, ' ')).join('');
        const matrixCell = `[ ${matrixContent} ]`.padEnd(MATRIX_TOTAL_WIDTH);

        const smallestPositiveStr = (smallestPositives[index] !== null ? String(smallestPositives[index]) : 'нет').padStart(INFO_WIDTH);
        const replacementsStr = String(replacements[index]).padStart(INFO_WIDTH);
        
        const rowParts = [
            marker,
            rowNum,
            matrixCell,
            smallestPositiveStr,
            replacementsStr
        ];
        
        console.log(rowParts.join(SEPARATOR));
    });

    // Выводим футер
    console.log(separatorLine);
    console.log('* - строка, содержащая минимальный элемент во всем массиве.');
}

module.exports = { printReport };
