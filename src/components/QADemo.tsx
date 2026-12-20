import { useState } from 'react';
const amounts = [599, 600, 601];
export function QADemo() {
  const [amount, setAmount] = useState(600),
    [bug, setBug] = useState(false),
    [ran, setRan] = useState(false);
  const charge = (x: number) => ((bug ? x > 600 : x >= 600) ? 0 : 150);
  const cost = charge(amount),
    err = bug && amount === 600;
  return (
    <section className="block" id="qa">
      <h2>QA-лаборатория</h2>
      <div>
        <h3>Бесплатная доставка от 600 ₽</h3>
        <p>
          В учебном примере доставка стоит 150 ₽ при заказе дешевле 600 ₽.
          Включите ошибку и проверьте, на какой сумме покупатель переплатит.
        </p>
        <div className="demo">
          <b>Сумма заказа</b>
          <div className="choices">
            {amounts.map((x) => (
              <button
                key={x}
                className={amount === x ? 'selected' : ''}
                aria-pressed={amount === x}
                onClick={() => {
                  setAmount(x);
                  setRan(false);
                }}
              >
                {x} ₽
              </button>
            ))}
          </div>
          <label>
            <input
              id="bug"
              type="checkbox"
              checked={bug}
              onChange={(e) => {
                setBug(e.target.checked);
                setRan(false);
              }}
            />
            Включить ошибку в расчёте
          </label>
          <output aria-live="polite" id="price" className={err ? 'bad' : ''}>
            {`Доставка — ${cost} ₽. Итого — ${cost + amount} ₽.${err ? ' Ошибка! Ожидалось 0 ₽ за доставку.' : ' Расчёт верный.'}`}
          </output>
          <button className="btn" id="run" onClick={() => setRan(true)}>
            Проверить все три суммы
          </button>
          <output aria-live="polite" id="results">
            {ran &&
              amounts
                .map((x, i) => {
                  const expected = [150, 0, 0][i];
                  return (
                    x +
                    ' ₽ · ' +
                    (charge(x) === expected ? 'Пройдено' : 'Ошибка') +
                    ' · ожидалось ' +
                    expected +
                    ' ₽, получено ' +
                    charge(x) +
                    ' ₽'
                  );
                })
                .join('\n')}
          </output>
        </div>
        <details>
          <summary>Тест-кейс и пример баг-репорта</summary>
          <p>
            Проверка границы. Для заказов на 599, 600 и 601 ₽ ожидаю стоимость
            доставки 150, 0 и 0 ₽ соответственно.
          </p>
          <p>
            Дефект в учебной версии. Добавить товары ровно на 600 ₽ и открыть
            оформление заказа. Доставка стоит 150 ₽ вместо 0 ₽. Причина —
            строгое сравнение суммы с порогом. После исправления повторить все
            три проверки.
          </p>
        </details>
        <details data-s="automation">
          <summary>ИИ и автоматизация процессов</summary>
          <p>
            В Codex и Claude разбираю требования и анализирую ошибки. Формулирую
            критерии приёмки, проверяю изменения кода и результаты тестов. Через
            GitHub Actions автоматизирую сборку, проверки и публикацию на
            REG.RU.
          </p>
        </details>
        <details>
          <summary>API · пример запроса в Postman</summary>
          <p>
            Учебный контракт расчёта доставки. Проверяю статус ответа и
            стоимость доставки в JSON для граничной суммы.
          </p>
          <pre>{`POST /api/delivery/quote
Content-Type: application/json

{"subtotal": 600}

HTTP 200
{"delivery": 0, "total": 600}`}</pre>
        </details>
        <details>
          <summary>SQL · поиск ошибочных начислений</summary>
          <p>
            В учебной таблице заказов ищу платную доставку при достижении
            порога.
          </p>
          <pre>{`SELECT id, subtotal, delivery
FROM orders
WHERE subtotal >= 600 AND delivery > 0;`}</pre>
          <p>
            Для заказов №1 (599 ₽, доставка 150 ₽), №2 (600 ₽, 150 ₽) и №3 (601
            ₽, 0 ₽) запрос вернёт только №2.
          </p>
        </details>
      </div>
    </section>
  );
}
