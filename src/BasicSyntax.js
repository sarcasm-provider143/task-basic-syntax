export function romanToInteger(str) {
    /*
    Напишите код, преобразующий число из римской записи в арабскую.
    На вход вы получите строку, ответом должно быть число.
     */
    let result = 0;
    const dictionary = {
        I: 1,
        V: 5,
        X: 10,
        L: 50,
        C: 100,
        D: 500,
        M: 1000,
    };

    let i = 0;
    for (i; i < str.length; i++) {
        let cur = dictionary[str[i]];
        let next;
        if (i + 1 < str.length) {
            next = dictionary[str[i + 1]];
        } else {
            next = 0;
        }

        if (cur < next) {
            result = result - cur;
        } else {
            result = result + cur;
        }
    }
    return result;
}
