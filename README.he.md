<p align="center"><img src="icon-512.png" width="120" alt=""></p>

# homebridge-tuya-ceiling-fan

[![certified-by-homebridge](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/homebridge/plugins/latest/assets/badges/homebridge-tuya-ceiling-fan.json&style=flat&logo=homebridge&logoColor=white&label=)](https://github.com/homebridge/plugins/wiki/Certified-by-Homebridge) [![npm](https://img.shields.io/npm/v/homebridge-tuya-ceiling-fan)](https://www.npmjs.com/package/homebridge-tuya-ceiling-fan) [![downloads](https://img.shields.io/npm/dt/homebridge-tuya-ceiling-fan)](https://www.npmjs.com/package/homebridge-tuya-ceiling-fan) [![Donate](https://img.shields.io/badge/Donate-PayPal-blue?logo=paypal)](https://paypal.me/orenasher)

[English](README.md) | עברית

פלאגין ל-Homebridge למאווררי תקרה של Tuya עם Wi-Fi, בשליטה **מקומית** ברשת הבית (בלי ענן בזמן שהוא רץ).

- **אשף הגדרה בתוך הפלאגין.** מזינים פעם אחת את מפתחות המפתחים של Tuya, והפלאגין מוצא את כל המאווררים באפליקציית Smart Life / Tuya Smart וממלא לבד את מזהה המכשיר, המפתח המקומי ונקודות הנתונים. עובד עם כל מאוורר תקרה של Tuya.
- **מהירות שמתאימה למהירויות האמיתיות של המאוורר.** הסליידר זז ב-N צעדים מדויקים (למאוורר עם 6 מהירויות: 17, 33, 50, 67, 83, 100 אחוז). האפשרות `speedDisplay: "levels"` הופכת אותו לסליידר 0 עד N בקפיצות של 1.
- **עוצמת תאורה באחוזים**, ו**מצבי אור** (גוון אור, או מצבים קבועים כמו חם / רגיל / קר).
- כיוון סיבוב (קדימה / אחורה) ונדנוד אופציונלי.
- מוצא את המאוורר ברשת לבד ועוקב אחריו אם כתובת ה-IP שלו משתנה.
- **עברית ואנגלית** (אשף ההגדרה והודעות היומן). אנגלית היא ברירת המחדל.

<!-- community-links:start -->
<div align="center">

<a href="https://whatsapp.com/channel/0029VaLzt1m77qVO7DFHaY2M"><img alt="Follow the WhatsApp channel" src="https://img.shields.io/badge/Follow%20the%20WhatsApp%20channel-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" height="64"></a>

<h3>Apple Home Israel · בית חכם</h3>

<b>New plugins, updates and smart-home tips – first on the WhatsApp channel</b><br>
<b>פלאגינים חדשים, עדכונים וטיפים לבית החכם – קודם כל בערוץ הוואטסאפ</b>

<a href="https://whatsapp.com/channel/0029VaLzt1m77qVO7DFHaY2M"><b>👈 לחצו כאן ועקבו אחרי הערוץ בוואטסאפ 👉</b></a>

<a href="https://chat.whatsapp.com/CeHGsakbDbu6c12ygPSpp5"><img alt="WhatsApp community" src="https://img.shields.io/badge/WhatsApp%20community-128C7E?style=for-the-badge&logo=whatsapp&logoColor=white"></a>
<a href="https://www.facebook.com/share/g/1DbzBW7MWB/"><img alt="Facebook group" src="https://img.shields.io/badge/Facebook%20group-1877F2?style=for-the-badge&logo=facebook&logoColor=white"></a>
<a href="https://www.facebook.com/share/18DkzAx47R/"><img alt="Facebook page" src="https://img.shields.io/badge/Facebook%20page-0866FF?style=for-the-badge&logo=facebook&logoColor=white"></a>
<a href="https://t.me/homekitisrael"><img alt="Telegram" src="https://img.shields.io/badge/Telegram-229ED9?style=for-the-badge&logo=telegram&logoColor=white"></a>
<a href="https://www.instagram.com/homekitisrael"><img alt="Instagram" src="https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white"></a>
<a href="https://www.tiktok.com/@homekitisrael"><img alt="TikTok" src="https://img.shields.io/badge/TikTok-000000?style=for-the-badge&logo=tiktok&logoColor=white"></a>

</div>
<!-- community-links:end -->

## התקנה

חפש `Tuya Ceiling Fan` ב-Homebridge Config UI X, או הרץ:

    sudo npm install -g homebridge-tuya-ceiling-fan

דורש Homebridge 1.6 ומעלה ו-Node.js 18.15 ומעלה.


> 📢 **רוצים להתעדכן?** [עקבו אחרי ערוץ הוואטסאפ](https://whatsapp.com/channel/0029VaLzt1m77qVO7DFHaY2M) – פלאגינים חדשים ועדכונים קודם כל שם. צריכים עזרה? שאלו ב[קהילת הוואטסאפ](https://chat.whatsapp.com/CeHGsakbDbu6c12ygPSpp5), ב[קבוצת הפייסבוק](https://www.facebook.com/share/g/1DbzBW7MWB/) או ב[טלגרם](https://t.me/homekitisrael). עקבו גם ב[אינסטגרם](https://www.instagram.com/homekitisrael) וב[טיקטוק](https://www.tiktok.com/@homekitisrael).

## הוספת המאווררים (כ-10 דקות, פעם אחת)

פתח את הגדרות הפלאגין. אותו מדריך מובנה גם באשף, בעברית ובאנגלית.

1. היכנס ל-[iot.tuya.com](https://iot.tuya.com) והתחבר או פתח חשבון חינמי.
2. לך אל Cloud, Development, Create Cloud Project. Industry: Smart Home. Development Method: Smart Home. Data Center: האזור של חשבון האפליקציה (ישראל ואירופה: Central Europe). אם לא בטוח, האשף יודע לזהות לבד.
3. השאר את ה-APIs כברירת מחדל. ודא ש-**IoT Core** ו-**Authorization Token Management** ברשימת Service API של הפרויקט. שניהם חינמיים.
4. בפרויקט פתח Devices, Link App Account, Add App Account. יופיע קוד QR. באפליקציית Smart Life / Tuya Smart לחץ על Me, אחר כך על סמל הסריקה למעלה, סרוק את הקוד ואשר.
5. פתח את לשונית Overview של הפרויקט והעתק את **Access ID** ואת **Access Secret** לאשף.
6. לחץ **מצא את המאווררים שלי**, סמן את המאווררים, לחץ **הוסף את המסומנים** והפעל מחדש את Homebridge.

ה-Access Secret משמש רק באותו רגע כדי לקרוא את רשימת המכשירים. הוא לא נשמר. אחרי ההגדרה הפלאגין לא משתמש באינטרנט: השליטה במאווררים היא ברשת המקומית. המאוורר ו-Homebridge חייבים להיות באותה רשת.

אם חשבון האפליקציה נמחק מ-Tuya, או שמסירים ומוסיפים מחדש את המאוורר באפליקציה, המפתח המקומי שלו משתנה. הרץ את האשף שוב.

## הגדרה ידנית

אפשר גם לערוך את `config.json` בעצמך. ראה את הדוגמה והטבלאות ב-[README באנגלית](README.md). אפשרויות עיקריות: `language` (‏`en` או `he`), `name`, `id`, `key`, `maxSpeed`, `useLight`, `lightModes`, `useDirection`, ומספרי נקודות נתונים כמו `dpFanOn` ו-`dpFanSpeed`.

כשמאוורר מתחבר, הפלאגין כותב ליומן של Homebridge את נקודות הנתונים שהוא מדווח עליהן, ומזהיר אם אחד המספרים שהוגדרו חסר. כך קל לאתר מספר שגוי.

### מצבי אור

- גוון אור חלק (רוב התאורות): השאר את `lightModes` ריק.
- כמה מצבים קבועים: כתוב ב-`lightModes` את הערכים שהמאוורר מצפה להם, מהחם לקר. הם מתפרשים באופן שווה על הטווח, כך שהגוונים המוכנים של אפל הום פוגעים במצבים אמיתיים.

## הערות

- אפל הום עלולה לזכור הגדרות סליידר ישנות. אם שינית `maxSpeed` והסליידר נראה שגוי, הסר את האביזר ב-Homebridge UI (Settings, Remove Single Cached Accessory) והפעל מחדש.
- אם הראוטר נותן למאוורר כתובת IP חדשה, הפלאגין מוצא אותו שוב לבד, בדרך כלל תוך דקה או שתיים ובלי הפעלה מחדש. אם הגדרת `ip` בעצמך, הפלאגין תמיד ישתמש בכתובת הזאת, ולכן כדאי לשמור אותה בראוטר.
- טעות בהגדרות של מאוורר (למשל מפתח שגוי) לא מוחקת אותו מאפליקציית הבית. בלוג של Homebridge כתוב מה צריך לתקן.
- אם המאוורר לא מחובר, הפקדים באפליקציית הבית יציגו "אין תגובה".
- אם השתמשת בפלאגין Tuya אחר לאותו מאוורר, הסר אותו משם קודם, אחרת המאוורר יופיע פעמיים.

## קרדיט

שכבת הפרוטוקול המקומי של Tuya (`lib/TuyaAccessory.js`, `lib/TuyaDiscovery.js`) מגיעה מ-[homebridge-tuya-plus](https://github.com/adrianjagielak/homebridge-tuya-plus), שמבוסס על homebridge-tuya, homebridge-tuya-lan ו-TuyAPI. הכול ברישיון MIT.

## תמיכה

אם התוסף חוסך לך זמן, אפשר לקנות לי קפה: [paypal.me/orenasher](https://paypal.me/orenasher). תודה!

## רישיון

MIT

<!-- community-links-footer:start -->
## 📢 Community · קהילה

<div align="center">

<a href="https://whatsapp.com/channel/0029VaLzt1m77qVO7DFHaY2M"><img alt="Follow the WhatsApp channel" src="https://img.shields.io/badge/Follow%20the%20WhatsApp%20channel-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" height="64"></a>

</div>

**English** – Join **Apple Home Israel**, Israel's Apple Home community. The best way to stay in the loop is the **WhatsApp channel**: new plugins, updates and smart-home tips are posted there first.

| | Where | |
|:--:|---|---|
| ![](https://img.shields.io/badge/WhatsApp-25D366?style=flat-square&logo=whatsapp&logoColor=white) | **WhatsApp channel** – news first ⭐ | **[Follow](https://whatsapp.com/channel/0029VaLzt1m77qVO7DFHaY2M)** |
| ![](https://img.shields.io/badge/WhatsApp-128C7E?style=flat-square&logo=whatsapp&logoColor=white) | WhatsApp community – questions and help | [Join](https://chat.whatsapp.com/CeHGsakbDbu6c12ygPSpp5) |
| ![](https://img.shields.io/badge/Facebook-1877F2?style=flat-square&logo=facebook&logoColor=white) | Facebook group – Apple HomeKit Israel | [Join](https://www.facebook.com/share/g/1DbzBW7MWB/) |
| ![](https://img.shields.io/badge/Facebook-0866FF?style=flat-square&logo=facebook&logoColor=white) | Facebook page | [Like](https://www.facebook.com/share/18DkzAx47R/) |
| ![](https://img.shields.io/badge/Telegram-229ED9?style=flat-square&logo=telegram&logoColor=white) | Telegram channel | [Join](https://t.me/homekitisrael) |
| ![](https://img.shields.io/badge/Instagram-E4405F?style=flat-square&logo=instagram&logoColor=white) | Instagram | [Follow](https://www.instagram.com/homekitisrael) |
| ![](https://img.shields.io/badge/TikTok-000000?style=flat-square&logo=tiktok&logoColor=white) | TikTok | [Follow](https://www.tiktok.com/@homekitisrael) |

**עברית** – הצטרפו ל‑**בית חכם – Apple Home Israel**, קהילת הבית החכם של אפל בישראל. הדרך הכי טובה להתעדכן היא **ערוץ הוואטסאפ**: פלאגינים חדשים, עדכונים וטיפים מתפרסמים שם קודם.

| | איפה | |
|:--:|---|---|
| ![](https://img.shields.io/badge/WhatsApp-25D366?style=flat-square&logo=whatsapp&logoColor=white) | **ערוץ הוואטסאפ** – החדשות קודם כל ⭐ | **[עקבו](https://whatsapp.com/channel/0029VaLzt1m77qVO7DFHaY2M)** |
| ![](https://img.shields.io/badge/WhatsApp-128C7E?style=flat-square&logo=whatsapp&logoColor=white) | הקהילה בוואטסאפ – שאלות ועזרה | [הצטרפו](https://chat.whatsapp.com/CeHGsakbDbu6c12ygPSpp5) |
| ![](https://img.shields.io/badge/Facebook-1877F2?style=flat-square&logo=facebook&logoColor=white) | הקבוצה בפייסבוק – Apple HomeKit ישראל | [הצטרפו](https://www.facebook.com/share/g/1DbzBW7MWB/) |
| ![](https://img.shields.io/badge/Facebook-0866FF?style=flat-square&logo=facebook&logoColor=white) | הדף בפייסבוק | [לייק](https://www.facebook.com/share/18DkzAx47R/) |
| ![](https://img.shields.io/badge/Telegram-229ED9?style=flat-square&logo=telegram&logoColor=white) | ערוץ הטלגרם | [הצטרפו](https://t.me/homekitisrael) |
| ![](https://img.shields.io/badge/Instagram-E4405F?style=flat-square&logo=instagram&logoColor=white) | אינסטגרם | [עקבו](https://www.instagram.com/homekitisrael) |
| ![](https://img.shields.io/badge/TikTok-000000?style=flat-square&logo=tiktok&logoColor=white) | טיקטוק | [עקבו](https://www.tiktok.com/@homekitisrael) |
<!-- community-links-footer:end -->
