
export async function GET() {
  const rssFeed = `<?xml version="1.0" encoding="UTF-8"?>
<rss xmlns:yandex="http://news.yandex.ru"
     xmlns:media="http://search.yahoo.com/mrss/"
     xmlns:turbo="http://turbo.yandex.ru"
     version="2.0">
    <channel>
        <title>ООО «КАДВА СПЕЦТЕХ» - Запчасти для спецтехники</title>
        <link>https://kadva-spectech.ru</link>
        <description>Надежные запчасти для дорожно-строительной и сельскохозяйственной техники. Оригинальные и аналоговые детали для экскаваторов, тракторов, комбайнов и других видов спецтехники.</description>
        <language>ru</language>
        <turbo:analytics>98829607</turbo:analytics>

        <item turbo="true">
            <turbo:extendedHtml>true</turbo:extendedHtml>
            <link>https://kadva-spectech.ru/shop</link>
            <turbo:source>Каталог запчастей</turbo:source>
            <turbo:topic>Запчасти для спецтехники</turbo:topic>
            <pubDate>Mon, 20 Nov 2024 10:00:00 +0300</pubDate>
            <author>КАДВА СПЕЦТЕХ</author>
            <metrics>
                <yandex schema_identifier="catalog">
                    <breadcrumblist>
                        <breadcrumb url="https://kadva-spectech.ru" text="Главная"/>
                        <breadcrumb url="https://kadva-spectech.ru/shop" text="Каталог"/>
                    </breadcrumblist>
                </yandex>
            </metrics>
            <turbo:content>
                <![CDATA[
                <h1>Каталог запчастей для спецтехники</h1>
                <p>Широкий выбор оригинальных и аналоговых запчастей для различных видов техники:</p>
                <ul>
                    <li>Дорожно-строительная техника</li>
                    <li>Сельскохозяйственная техника</li>
                    <li>Экскаваторы и погрузчики</li>
                    <li>Тракторы и комбайны</li>
                </ul>
                <p>Гарантия качества. Оперативная доставка по всей России.</p>
                ]]>
            </turbo:content>
        </item>

        <item turbo="true">
            <turbo:extendedHtml>true</turbo:extendedHtml>
            <link>https://kadva-spectech.ru/service</link>
            <turbo:source>Сервисное обслуживание</turbo:source>
            <turbo:topic>Техническая поддержка спецтехники</turbo:topic>
            <pubDate>Mon, 20 Nov 2024 11:00:00 +0300</pubDate>
            <author>КАДВА СПЕЦТЕХ</author>
            <metrics>
                <yandex schema_identifier="service">
                    <breadcrumblist>
                        <breadcrumb url="https://kadva-spectech.ru" text="Главная"/>
                        <breadcrumb url="https://kadva-spectech.ru/service" text="Сервис"/>
                    </breadcrumblist>
                </yandex>
            </metrics>
            <turbo:content>
                <![CDATA[
                <h1>Сервисное обслуживание спецтехники</h1>
                <p>Профессиональная техническая поддержка вашей спецтехники:</p>
                <ul>
                    <li>Консультации экспертов</li>
                    <li>Подбор запчастей</li>
                    <li>Гарантийное обслуживание</li>
                    <li>Техническая диагностика</li>
                </ul>
                <p>Надежность и качество — наши приоритеты!</p>
                ]]>
            </turbo:content>
        </item>
    </channel>
</rss>`;

  return new Response(rssFeed, {
    headers: {
      'Content-Type': 'application/xml'
    }
  });
}