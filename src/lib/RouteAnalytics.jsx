import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

// Счётчики подключены в index.html. Яндекс.Метрика сама видит переходы
// внутри сайта (History API), а Top.Mail.ru — нет: отправляем ему просмотр
// страницы при каждой смене адреса, кроме первой загрузки (её он считает сам).
export default function RouteAnalytics() {
  const { pathname, search } = useLocation();
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const tmr = (window._tmr = window._tmr || []);
    tmr.push({ id: "3765428", type: "pageView", start: Date.now(), url: window.location.href });
  }, [pathname, search]);

  return null;
}
