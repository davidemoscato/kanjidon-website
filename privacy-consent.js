(function () {
    'use strict';

    var PIXEL_ID = 'a2_ift9317orjdh';
    var GOOGLE_TAG_ID = 'AW-17488655629';
    var OPENAI_PIXEL_ID = '32S2k9iNzxgaoNo257nPqg';
    var CONSENT_KEY = 'kanjidon_privacy_consent';
    var CONSENT_VERSION = 3;
    var pixelLoaded = false;
    var googleTagLoaded = false;
    var openaiPixelLoaded = false;

    window.kanjidonAdvertisingConsentGranted = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
        analytics_storage: 'denied'
    });
    window.gtag('set', 'ads_data_redaction', true);

    var copy = {
        ja: {
            title: 'プライバシー',
            message: '同意いただいた場合、広告ツールを使用してキャンペーンの効果を測定し、オーディエンスを分類します。同意するまで、これらのツールは無効のままです。',
            reject: '拒否する',
            accept: '同意する',
            policy: 'プライバシーポリシー（英語）',
            choices: 'プライバシー設定',
            close: '閉じて拒否する'
        },
        en: {
            title: 'Privacy',
            message: 'With your permission, we use advertising tools to measure campaign performance and create audience segments. They stay off until you accept.',
            reject: 'Reject',
            accept: 'Accept',
            policy: 'Privacy Policy',
            choices: 'Privacy choices',
            close: 'Close and reject'
        },
        it: {
            title: 'Cookie e privacy',
            message: 'Con il tuo consenso usiamo cookie e strumenti simili di Google Ads, Reddit e OpenAI per misurare le campagne pubblicitarie e creare segmenti di pubblico. Puoi accettare, rifiutare o modificare la tua scelta in qualsiasi momento.',
            reject: 'Rifiuta',
            accept: 'Accetta',
            policy: 'Privacy Policy',
            choices: 'Preferenze cookie',
            close: 'Chiudi e rifiuta'
        },
        fr: {
            title: 'Confidentialité',
            message: 'Avec ton accord, nous utilisons des outils publicitaires pour mesurer les résultats des campagnes et créer des segments d’audience. Ils restent désactivés tant que tu n’acceptes pas.',
            reject: 'Refuser',
            accept: 'Accepter',
            policy: 'Politique de confidentialité',
            choices: 'Choix de confidentialité',
            close: 'Fermer et refuser'
        },
        es: {
            title: 'Privacidad',
            message: 'Con tu permiso, usamos herramientas publicitarias para medir los resultados de las campañas y crear segmentos de audiencia. Permanecen desactivadas hasta que aceptes.',
            reject: 'Rechazar',
            accept: 'Aceptar',
            policy: 'Política de privacidad',
            choices: 'Opciones de privacidad',
            close: 'Cerrar y rechazar'
        },
        de: {
            title: 'Datenschutz',
            message: 'Mit deiner Einwilligung verwenden wir Werbetools, um Kampagnenergebnisse zu messen und Zielgruppen zu erstellen. Sie bleiben deaktiviert, bis du zustimmst.',
            reject: 'Ablehnen',
            accept: 'Akzeptieren',
            policy: 'Datenschutzerklärung',
            choices: 'Datenschutzauswahl',
            close: 'Schließen und ablehnen'
        },
        pt: {
            title: 'Privacidade',
            message: 'Com a tua autorização, usamos ferramentas de publicidade para medir os resultados das campanhas e criar segmentos de público. Ficam desativadas até aceitares.',
            reject: 'Recusar',
            accept: 'Aceitar',
            policy: 'Política de Privacidade',
            choices: 'Opções de privacidade',
            close: 'Fechar e recusar'
        },
        ru: {
            title: 'Конфиденциальность',
            message: 'С вашего согласия мы используем рекламные инструменты для измерения результатов кампаний и создания сегментов аудитории. Они отключены, пока вы не согласитесь.',
            reject: 'Отклонить',
            accept: 'Принять',
            policy: 'Политика конфиденциальности',
            choices: 'Настройки конфиденциальности',
            close: 'Закрыть и отклонить'
        },
        ko: {
            title: '개인정보 보호',
            message: '동의하면 캠페인 성과를 측정하고 잠재고객 세그먼트를 만들기 위해 광고 도구를 사용합니다. 동의하기 전까지 비활성화됩니다.',
            reject: '거부',
            accept: '동의',
            policy: '개인정보 처리방침',
            choices: '개인정보 선택',
            close: '닫고 거부'
        },
        zh: {
            title: '隐私',
            message: '经你同意后，我们会使用广告工具衡量广告活动效果并创建受众群体。在你接受之前，这些工具会保持关闭。',
            reject: '拒绝',
            accept: '接受',
            policy: '隐私政策',
            choices: '隐私选择',
            close: '关闭并拒绝'
        },
        'zh-tw': {
            title: '隱私',
            message: '經你同意後，我們會使用廣告工具衡量廣告活動成效並建立受眾群體。在你接受之前，這些工具會保持關閉。',
            reject: '拒絕',
            accept: '接受',
            policy: '隱私權政策',
            choices: '隱私選擇',
            close: '關閉並拒絕'
        },
        ar: {
            title: 'الخصوصية',
            message: 'بموافقتك، نستخدم أدوات إعلانية لقياس نتائج الحملات وإنشاء شرائح جمهور. تظل هذه الأدوات متوقفة حتى توافق.',
            reject: 'رفض',
            accept: 'موافقة',
            policy: 'سياسة الخصوصية',
            choices: 'خيارات الخصوصية',
            close: 'إغلاق ورفض'
        },
        hi: {
            title: 'गोपनीयता',
            message: 'आपकी अनुमति से हम अभियान के परिणाम मापने और ऑडियंस समूह बनाने के लिए विज्ञापन टूल का उपयोग करते हैं। आपकी सहमति तक ये बंद रहते हैं।',
            reject: 'अस्वीकार करें',
            accept: 'स्वीकार करें',
            policy: 'गोपनीयता नीति',
            choices: 'गोपनीयता विकल्प',
            close: 'बंद करें और अस्वीकार करें'
        },
        th: {
            title: 'ความเป็นส่วนตัว',
            message: 'เมื่อคุณยินยอม เราจะใช้เครื่องมือโฆษณาเพื่อวัดผลแคมเปญและสร้างกลุ่มเป้าหมาย เครื่องมือเหล่านี้จะปิดอยู่จนกว่าคุณจะยอมรับ',
            reject: 'ปฏิเสธ',
            accept: 'ยอมรับ',
            policy: 'นโยบายความเป็นส่วนตัว',
            choices: 'ตัวเลือกความเป็นส่วนตัว',
            close: 'ปิดและปฏิเสธ'
        },
        vi: {
            title: 'Quyền riêng tư',
            message: 'Khi bạn đồng ý, chúng tôi dùng công cụ quảng cáo để đo hiệu quả chiến dịch và tạo nhóm đối tượng. Các công cụ này sẽ tắt cho đến khi bạn chấp nhận.',
            reject: 'Từ chối',
            accept: 'Chấp nhận',
            policy: 'Chính sách quyền riêng tư',
            choices: 'Lựa chọn quyền riêng tư',
            close: 'Đóng và từ chối'
        },
        id: {
            title: 'Privasi',
            message: 'Dengan izinmu, kami menggunakan alat periklanan untuk mengukur hasil kampanye dan membuat segmen audiens. Alat ini tetap nonaktif sampai kamu menyetujuinya.',
            reject: 'Tolak',
            accept: 'Setuju',
            policy: 'Kebijakan Privasi',
            choices: 'Pilihan privasi',
            close: 'Tutup dan tolak'
        },
        ms: {
            title: 'Privasi',
            message: 'Dengan kebenaran anda, kami menggunakan alat pengiklanan untuk mengukur hasil kempen dan membina segmen khalayak. Alat ini kekal dimatikan sehingga anda bersetuju.',
            reject: 'Tolak',
            accept: 'Terima',
            policy: 'Dasar Privasi',
            choices: 'Pilihan privasi',
            close: 'Tutup dan tolak'
        },
        tr: {
            title: 'Gizlilik',
            message: 'İzninle kampanya sonuçlarını ölçmek ve kitle segmentleri oluşturmak için reklam araçları kullanırız. Sen kabul edene kadar kapalı kalırlar.',
            reject: 'Reddet',
            accept: 'Kabul et',
            policy: 'Gizlilik Politikası',
            choices: 'Gizlilik tercihleri',
            close: 'Kapat ve reddet'
        },
        pl: {
            title: 'Prywatność',
            message: 'Za Twoją zgodą używamy narzędzi reklamowych do mierzenia wyników kampanii i tworzenia segmentów odbiorców. Pozostają wyłączone, dopóki nie wyrazisz zgody.',
            reject: 'Odrzuć',
            accept: 'Akceptuj',
            policy: 'Polityka prywatności',
            choices: 'Ustawienia prywatności',
            close: 'Zamknij i odrzuć'
        },
        fa: {
            title: 'حریم خصوصی',
            message: 'با اجازه شما، از ابزارهای تبلیغاتی برای سنجش نتایج کمپین‌ها و ساخت بخش‌های مخاطبان استفاده می‌کنیم. این ابزارها تا زمان پذیرش شما خاموش می‌مانند.',
            reject: 'رد کردن',
            accept: 'پذیرفتن',
            policy: 'سیاست حریم خصوصی',
            choices: 'انتخاب‌های حریم خصوصی',
            close: 'بستن و رد کردن'
        },
        fil: {
            title: 'Privacy',
            message: 'Kapag pumayag ka, gumagamit kami ng mga advertising tool para sukatin ang resulta ng campaign at gumawa ng mga audience segment. Naka-off ang mga ito hanggang tanggapin mo.',
            reject: 'Tanggihan',
            accept: 'Tanggapin',
            policy: 'Patakaran sa Privacy',
            choices: 'Mga pagpilian sa privacy',
            close: 'Isara at tanggihan'
        },
        mn: {
            title: 'Нууцлал',
            message: 'Таны зөвшөөрлөөр бид кампанит ажлын үр дүнг хэмжиж, үзэгчдийн сегмент үүсгэхийн тулд сурталчилгааны хэрэгсэл ашиглана. Таныг зөвшөөрөх хүртэл эдгээр нь идэвхгүй байна.',
            reject: 'Татгалзах',
            accept: 'Зөвшөөрөх',
            policy: 'Нууцлалын бодлого',
            choices: 'Нууцлалын сонголт',
            close: 'Хааж татгалзах'
        },
        ro: {
            title: 'Confidențialitate',
            message: 'Cu acordul tău, folosim instrumente publicitare pentru a măsura rezultatele campaniilor și a crea segmente de audiență. Rămân dezactivate până când accepți.',
            reject: 'Refuză',
            accept: 'Acceptă',
            policy: 'Politica de confidențialitate',
            choices: 'Opțiuni de confidențialitate',
            close: 'Închide și refuză'
        },
        bg: {
            title: 'Поверителност',
            message: 'С ваше съгласие използваме рекламни инструменти, за да измерваме резултатите от кампаниите и да създаваме сегменти от аудитории. Те остават изключени, докато не приемете.',
            reject: 'Отказ',
            accept: 'Приемам',
            policy: 'Политика за поверителност',
            choices: 'Настройки за поверителност',
            close: 'Затваряне и отказ'
        },
        ne: {
            title: 'गोपनीयता',
            message: 'तपाईंको अनुमतिमा हामी अभियानको नतिजा मापन गर्न र दर्शक समूह बनाउन विज्ञापन उपकरण प्रयोग गर्छौं। तपाईंले स्वीकार नगरेसम्म यी बन्द रहन्छन्।',
            reject: 'अस्वीकार',
            accept: 'स्वीकार',
            policy: 'गोपनीयता नीति',
            choices: 'गोपनीयता विकल्प',
            close: 'बन्द गरी अस्वीकार'
        },
        my: {
            title: 'ကိုယ်ရေးလုံခြုံမှု',
            message: 'သင်၏ခွင့်ပြုချက်ဖြင့် ကမ်ပိန်းရလဒ်များကို တိုင်းတာရန်နှင့် ပရိသတ်အုပ်စုများ ဖန်တီးရန် ကြော်ငြာကိရိယာများကို အသုံးပြုပါသည်။ သင်လက်မခံမချင်း ၎င်းတို့ကို ပိတ်ထားပါသည်။',
            reject: 'ငြင်းပယ်မည်',
            accept: 'လက်ခံမည်',
            policy: 'ကိုယ်ရေးလုံခြုံမှု မူဝါဒ',
            choices: 'ကိုယ်ရေးလုံခြုံမှု ရွေးချယ်မှုများ',
            close: 'ပိတ်ပြီး ငြင်းပယ်မည်'
        },
        bn: {
            title: 'গোপনীয়তা',
            message: 'আপনার অনুমতিতে আমরা প্রচারের ফলাফল পরিমাপ এবং দর্শকগোষ্ঠী তৈরির জন্য বিজ্ঞাপন সরঞ্জাম ব্যবহার করি। আপনি গ্রহণ না করা পর্যন্ত এগুলো বন্ধ থাকে।',
            reject: 'প্রত্যাখ্যান',
            accept: 'গ্রহণ',
            policy: 'গোপনীয়তা নীতি',
            choices: 'গোপনীয়তার পছন্দ',
            close: 'বন্ধ ও প্রত্যাখ্যান'
        },
        uk: {
            title: 'Конфіденційність',
            message: 'За вашою згодою ми використовуємо рекламні інструменти для вимірювання результатів кампаній і створення сегментів аудиторії. Вони залишаються вимкненими, доки ви не погодитеся.',
            reject: 'Відхилити',
            accept: 'Прийняти',
            policy: 'Політика конфіденційності',
            choices: 'Налаштування конфіденційності',
            close: 'Закрити й відхилити'
        },
        uz: {
            title: 'Maxfiylik',
            message: 'Ruxsatingiz bilan kampaniya natijalarini o‘lchash va auditoriya segmentlarini yaratish uchun reklama vositalaridan foydalanamiz. Siz rozilik bermaguningizcha ular o‘chiq qoladi.',
            reject: 'Rad etish',
            accept: 'Qabul qilish',
            policy: 'Maxfiylik siyosati',
            choices: 'Maxfiylik tanlovlari',
            close: 'Yopish va rad etish'
        },
        si: {
            title: 'රහස්‍යතාව',
            message: 'ඔබගේ අවසරය ඇතිව ප්‍රචාරණ ප්‍රතිඵල මැනීමට සහ ප්‍රේක්ෂක කණ්ඩායම් සෑදීමට අපි වෙළඳ දැන්වීම් මෙවලම් භාවිත කරමු. ඔබ පිළිගන්නා තෙක් ඒවා අක්‍රියව පවතී.',
            reject: 'ප්‍රතික්ෂේප කරන්න',
            accept: 'පිළිගන්න',
            policy: 'රහස්‍යතා ප්‍රතිපත්තිය',
            choices: 'රහස්‍යතා තේරීම්',
            close: 'වසා ප්‍රතික්ෂේප කරන්න'
        },
        ta: {
            title: 'தனியுரிமை',
            message: 'உங்கள் அனுமதியுடன், பிரச்சார முடிவுகளை அளவிடவும் பார்வையாளர் பிரிவுகளை உருவாக்கவும் விளம்பரக் கருவிகளைப் பயன்படுத்துகிறோம். நீங்கள் ஏற்கும் வரை அவை முடக்கப்பட்டிருக்கும்.',
            reject: 'நிராகரி',
            accept: 'ஏற்கவும்',
            policy: 'தனியுரிமைக் கொள்கை',
            choices: 'தனியுரிமைத் தேர்வுகள்',
            close: 'மூடி நிராகரி'
        },
        ur: {
            title: 'رازداری',
            message: 'آپ کی اجازت سے ہم مہم کے نتائج ناپنے اور سامعین کے حصے بنانے کے لیے اشتہاری ٹولز استعمال کرتے ہیں۔ آپ کے قبول کرنے تک یہ بند رہتے ہیں۔',
            reject: 'مسترد کریں',
            accept: 'قبول کریں',
            policy: 'رازداری کی پالیسی',
            choices: 'رازداری کے اختیارات',
            close: 'بند اور مسترد کریں'
        },
        hu: {
            title: 'Adatvédelem',
            message: 'Az engedélyeddel hirdetési eszközöket használunk a kampányeredmények mérésére és közönségszegmensek létrehozására. Kikapcsolva maradnak, amíg el nem fogadod.',
            reject: 'Elutasítás',
            accept: 'Elfogadás',
            policy: 'Adatvédelmi irányelvek',
            choices: 'Adatvédelmi beállítások',
            close: 'Bezárás és elutasítás'
        },
        he: {
            title: 'פרטיות',
            message: 'בהסכמתך נשתמש בכלי פרסום כדי למדוד את תוצאות הקמפיינים וליצור פלחי קהל. הכלים יישארו כבויים עד לאישור.',
            reject: 'דחייה',
            accept: 'אישור',
            policy: 'מדיניות פרטיות',
            choices: 'אפשרויות פרטיות',
            close: 'סגירה ודחייה'
        },
        km: {
            title: 'ឯកជនភាព',
            message: 'ដោយមានការអនុញ្ញាតពីអ្នក យើងប្រើឧបករណ៍ផ្សាយពាណិជ្ជកម្មដើម្បីវាស់លទ្ធផលយុទ្ធនាការ និងបង្កើតក្រុមអ្នកទស្សនា។ ឧបករណ៍ទាំងនេះនឹងបិទរហូតដល់អ្នកយល់ព្រម។',
            reject: 'បដិសេធ',
            accept: 'យល់ព្រម',
            policy: 'គោលការណ៍ឯកជនភាព',
            choices: 'ជម្រើសឯកជនភាព',
            close: 'បិទ និងបដិសេធ'
        },
        kn: {
            title: 'ಗೌಪ್ಯತೆ',
            message: 'ನಿಮ್ಮ ಅನುಮತಿಯೊಂದಿಗೆ ಅಭಿಯಾನದ ಫಲಿತಾಂಶಗಳನ್ನು ಅಳೆಯಲು ಮತ್ತು ಪ್ರೇಕ್ಷಕರ ವಿಭಾಗಗಳನ್ನು ರಚಿಸಲು ಜಾಹೀರಾತು ಸಾಧನಗಳನ್ನು ಬಳಸುತ್ತೇವೆ. ನೀವು ಒಪ್ಪುವವರೆಗೆ ಅವು ಆಫ್ ಆಗಿರುತ್ತವೆ.',
            reject: 'ನಿರಾಕರಿಸಿ',
            accept: 'ಒಪ್ಪಿಕೊಳ್ಳಿ',
            policy: 'ಗೌಪ್ಯತಾ ನೀತಿ',
            choices: 'ಗೌಪ್ಯತಾ ಆಯ್ಕೆಗಳು',
            close: 'ಮುಚ್ಚಿ ಮತ್ತು ನಿರಾಕರಿಸಿ'
        },
        mr: {
            title: 'गोपनीयता',
            message: 'तुमच्या परवानगीने आम्ही मोहिमेचे परिणाम मोजण्यासाठी आणि प्रेक्षक गट तयार करण्यासाठी जाहिरात साधने वापरतो. तुम्ही स्वीकारेपर्यंत ती बंद राहतात.',
            reject: 'नकार द्या',
            accept: 'स्वीकारा',
            policy: 'गोपनीयता धोरण',
            choices: 'गोपनीयता पर्याय',
            close: 'बंद करा आणि नकार द्या'
        },
        te: {
            title: 'గోప్యత',
            message: 'మీ అనుమతితో ప్రచార ఫలితాలను కొలవడానికి మరియు ప్రేక్షకుల విభాగాలను రూపొందించడానికి ప్రకటన సాధనాలను ఉపయోగిస్తాము. మీరు అంగీకరించే వరకు అవి ఆఫ్‌లో ఉంటాయి.',
            reject: 'తిరస్కరించండి',
            accept: 'అంగీకరించండి',
            policy: 'గోప్యతా విధానం',
            choices: 'గోప్యతా ఎంపికలు',
            close: 'మూసి తిరస్కరించండి'
        },
        nl: {
            title: 'Privacy',
            message: 'Met jouw toestemming gebruiken we advertentietools om campagneresultaten te meten en doelgroepsegmenten te maken. Ze blijven uit totdat je akkoord gaat.',
            reject: 'Weigeren',
            accept: 'Accepteren',
            policy: 'Privacybeleid',
            choices: 'Privacykeuzes',
            close: 'Sluiten en weigeren'
        },
        fi: {
            title: 'Tietosuoja',
            message: 'Luvallasi käytämme mainostyökaluja kampanjatulosten mittaamiseen ja yleisösegmenttien luomiseen. Ne pysyvät pois käytöstä, kunnes hyväksyt.',
            reject: 'Hylkää',
            accept: 'Hyväksy',
            policy: 'Tietosuojakäytäntö',
            choices: 'Tietosuojavalinnat',
            close: 'Sulje ja hylkää'
        },
        cs: {
            title: 'Soukromí',
            message: 'S vaším souhlasem používáme reklamní nástroje k měření výsledků kampaní a vytváření segmentů publika. Zůstávají vypnuté, dokud je nepřijmete.',
            reject: 'Odmítnout',
            accept: 'Přijmout',
            policy: 'Zásady ochrany soukromí',
            choices: 'Nastavení soukromí',
            close: 'Zavřít a odmítnout'
        }
    };

    function language() {
        var value = (document.documentElement.lang || 'en').toLowerCase();
        if (value === 'zh-tw' || value === 'zh-hant') return 'zh-tw';
        value = value.split('-')[0];
        return copy[value] ? value : 'en';
    }

    function readConsent() {
        try {
            var value = JSON.parse(localStorage.getItem(CONSENT_KEY));
            // Retain prior refusals; an older acceptance needs a new choice for OpenAI.
            if (value && value.choice === 'rejected' && value.version < CONSENT_VERSION) return 'rejected';
            return value && value.version === CONSENT_VERSION ? value.choice : null;
        } catch (error) {
            return null;
        }
    }

    function writeConsent(choice) {
        try {
            localStorage.setItem(CONSENT_KEY, JSON.stringify({
                version: CONSENT_VERSION,
                choice: choice,
                updatedAt: new Date().toISOString()
            }));
        } catch (error) {
            // If storage is unavailable, the choice still applies to this page.
        }
    }

    function expireAdvertisingCookies() {
        var names = ['_rdt_cid', 'rdt_cid', '__oppref'];
        document.cookie.split(';').forEach(function (part) {
            var name = part.split('=')[0].trim();
            if (/^_gcl_|^_gac_/i.test(name)) names.push(name);
        });
        names.filter(function (name, index) { return names.indexOf(name) === index; }).forEach(function (name) {
            document.cookie = name + '=; Max-Age=0; Path=/; SameSite=Lax';
            document.cookie = name + '=; Max-Age=0; Path=/; Domain=.kanjidon.com; SameSite=Lax';
        });
    }

    function updateGoogleConsent(granted) {
        var state = granted ? 'granted' : 'denied';
        window.gtag('consent', 'update', {
            ad_storage: state,
            ad_user_data: state,
            ad_personalization: state,
            analytics_storage: state
        });
    }

    function loadGoogleTag() {
        if (googleTagLoaded) return;
        googleTagLoaded = true;

        updateGoogleConsent(true);
        var script = document.createElement('script');
        script.async = true;
        script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GOOGLE_TAG_ID);
        document.head.appendChild(script);

        window.gtag('js', new Date());
        window.gtag('config', GOOGLE_TAG_ID);
    }

    function loadPixel() {
        if (pixelLoaded) return;
        pixelLoaded = true;

        !function (w, d) {
            if (!w.rdt) {
                var p = w.rdt = function () {
                    p.sendEvent ? p.sendEvent.apply(p, arguments) : p.callQueue.push(arguments);
                };
                p.callQueue = [];
                var script = d.createElement('script');
                script.src = 'https://www.redditstatic.com/ads/pixel.js?pixel_id=' + encodeURIComponent(PIXEL_ID);
                script.async = true;
                var firstScript = d.getElementsByTagName('script')[0];
                firstScript.parentNode.insertBefore(script, firstScript);
            }
        }(window, document);

        window.rdt('init', PIXEL_ID);
        window.rdt('track', 'PageVisit');
    }

    function openaiMeasurementAllowed() {
        if (window.kanjidonAdvertisingConsentGranted !== true) return false;
        if (navigator.globalPrivacyControl === true || navigator.doNotTrack === '1' || window.doNotTrack === '1') return false;
        if (!/^(www\.)?kanjidon\.com$/.test(window.location.hostname)) return false;
        if (navigator.webdriver || /KanjidonEditorialQA/i.test(navigator.userAgent || '')) return false;
        var robots = document.querySelector('meta[name="robots"]');
        return !!document.querySelector('link[rel="canonical"]') && !(robots && /noindex/i.test(robots.content));
    }

    window.kanjidonMeasureOpenAI = function (eventName, placement) {
        if (!openaiPixelLoaded || !openaiMeasurementAllowed() || typeof window.oaiq !== 'function') return;
        var options = { opt_out: true };
        var data = { type: eventName === 'page_viewed' ? 'contents' : 'custom' };
        if (eventName !== 'page_viewed') {
            if (!/^(download_click|store_click_ios|store_click_android)$/.test(eventName)) return;
            options.custom_event_name = eventName;
            if (/^(header|hero|download|sticky)$/.test(placement)) {
                data.contents = [{ id: placement, content_type: 'button' }];
            }
        }
        try {
            window.oaiq('measure', eventName === 'page_viewed' ? eventName : 'custom', data, options);
        } catch (_) { /* Advertising must never interrupt navigation. */ }
    };

    function loadOpenAIPixel() {
        if (openaiPixelLoaded || !openaiMeasurementAllowed()) return;
        openaiPixelLoaded = true;
        if (!window.oaiq) {
            var queue = function () { queue.q.push(arguments); };
            queue.q = [];
            window.oaiq = queue;
            var script = document.createElement('script');
            script.async = true;
            script.src = 'https://bzrcdn.openai.com/sdk/oaiq.min.js';
            document.head.appendChild(script);
        }
        window.oaiq('consent', false);
        window.oaiq('init', { pixelId: OPENAI_PIXEL_ID });
        window.oaiq('consent', true);
        window.kanjidonMeasureOpenAI('page_viewed');
    }

    function loadAdvertisingTools() {
        if (navigator.globalPrivacyControl === true) return;
        window.kanjidonAdvertisingConsentGranted = true;
        loadGoogleTag();
        loadPixel();
        loadOpenAIPixel();
    }

    function removeBanner() {
        var banner = document.getElementById('privacy-consent-banner');
        if (banner) banner.remove();
    }

    var preferencesButton;
    var openedFromFooter = false;

    function decide(choice) {
        var wasLoaded = pixelLoaded || googleTagLoaded || openaiPixelLoaded;
        writeConsent(choice);
        removeBanner();
        if (openedFromFooter) preferencesButton.focus();
        openedFromFooter = false;

        if (choice === 'accepted') {
            loadAdvertisingTools();
        } else {
            window.kanjidonAdvertisingConsentGranted = false;
            if (openaiPixelLoaded) window.oaiq('consent', false);
            updateGoogleConsent(false);
            expireAdvertisingCookies();
            if (wasLoaded) window.location.reload();
        }
    }

    function injectStyles() {
        if (document.getElementById('privacy-consent-styles')) return;
        var style = document.createElement('style');
        style.id = 'privacy-consent-styles';
        style.textContent = `
            #privacy-consent-banner {
                box-sizing: border-box; position: fixed; z-index: 10000; inset-inline: 12px;
                bottom: max(12px, env(safe-area-inset-bottom)); max-width: 880px; margin: 0 auto;
                max-height: 80vh; max-height: 80dvh; overflow-y: auto;
                display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 16px 24px;
                padding: 20px 48px 20px 24px; border: 1px solid var(--theme-line, #565659);
                border-radius: 16px; background: var(--theme-raised, #2c2c2e); color: var(--theme-text, #faf9f6);
                font: 600 15px/1.45 Nunito, system-ui, sans-serif; text-align: start;
            }
            #privacy-consent-banner h2 { margin: 0 0 6px; font: 800 20px/1.2 Nunito, system-ui, sans-serif; color: inherit; }
            #privacy-consent-banner p { margin: 0 0 6px; color: var(--theme-muted, #d7d7dc); font: inherit; }
            #privacy-consent-banner a { color: var(--theme-on-soft, #f29669); font-weight: 800; text-decoration: none; }
            .privacy-consent-actions { display: flex; gap: 8px; }
            .privacy-consent-button { min-width: 94px; min-height: 44px; padding: 9px 14px; border: 0; border-radius: 12px;
                background: var(--theme-surface, #252527); color: inherit; font: 800 15px/1.2 Nunito, system-ui, sans-serif; cursor: pointer; }
            .privacy-consent-accept { background: #b94a20; color: white; }
            .privacy-consent-button:disabled { opacity: .55; cursor: default; }
            #privacy-consent-banner :focus-visible, footer .cookie-preferences:focus-visible { outline: 3px solid var(--theme-on-soft, #f29669); outline-offset: 2px; }
            .privacy-consent-close { position: absolute; inset-block-start: 2px; inset-inline-end: 2px;
                width: 44px; height: 44px; border: 0; background: transparent; color: inherit; font: 22px/1 system-ui; cursor: pointer; }
            footer .cookie-preferences { display: inline-flex; align-items: center; gap: 6px; padding: 0; min-height: 32px;
                border: 0; background: transparent; color: inherit; text-align: start; font: inherit; cursor: pointer; }
            .privacy-preferences-footer { display: flex; justify-content: center; align-items: center; gap: 20px;
                padding: 16px; background: var(--theme-bg); color: var(--theme-text); }
            .privacy-preferences-footer a, .privacy-preferences-footer .cookie-preferences { min-height: 44px; display: inline-flex; align-items: center; }
            footer .cookie-preferences svg { flex: none; color: #252525; --icon-mid: #c3c3c3; }
            :root[data-theme="dark"] footer .cookie-preferences svg { color: #eee; --icon-mid: #707070; }
            @media (max-width: 650px) {
                #privacy-consent-banner { grid-template-columns: 1fr; gap: 12px; padding: 16px; }
                #privacy-consent-banner h2 { padding-inline-end: 32px; }
                .privacy-consent-actions > button { flex: 1; min-width: 0; }
            }
        `;
        document.head.appendChild(style);
    }

    function showBanner(fromFooter) {
        openedFromFooter = fromFooter === true;
        removeBanner();
        injectStyles();

        var text = copy[language()];
        var banner = document.createElement('section');
        banner.id = 'privacy-consent-banner';
        banner.setAttribute('role', 'dialog');
        banner.setAttribute('aria-modal', 'false');
        banner.setAttribute('aria-labelledby', 'privacy-consent-title');
        banner.setAttribute('aria-describedby', 'privacy-consent-description');
        banner.innerHTML =
            '<button class="privacy-consent-close" type="button" aria-label="' + text.close + '">&times;</button>' +
            '<div><h2 tabindex="-1" id="privacy-consent-title">' + text.title + '</h2>' +
            '<p id="privacy-consent-description">' + text.message + '</p><a href="/privacy.html">' + text.policy + '</a></div>' +
            '<div class="privacy-consent-actions">' +
            '<button class="privacy-consent-button privacy-consent-reject" type="button">' + text.reject + '</button>' +
            '<button class="privacy-consent-button privacy-consent-accept" type="button">' + text.accept + '</button>' +
            '</div>';

        document.body.appendChild(banner);
        if (openedFromFooter) banner.querySelector('h2').focus({ preventScroll: true });
        banner.addEventListener('keydown', function (event) {
            if (event.key === 'Escape') decide('rejected');
        });
        if (navigator.globalPrivacyControl === true) banner.querySelector('.privacy-consent-accept').disabled = true;
        banner.querySelector('.privacy-consent-close').addEventListener('click', function () { decide('rejected'); });
        banner.querySelector('.privacy-consent-reject').addEventListener('click', function () { decide('rejected'); });
        banner.querySelector('.privacy-consent-accept').addEventListener('click', function () { decide('accepted'); });
    }

    function addPreferencesButton() {
        var policy = document.querySelector('footer a[href$="privacy.html"]');
        var text = copy[language()];
        if (!policy) {
            var footer = document.querySelector('footer');
            if (!footer) {
                footer = document.createElement('footer');
                footer.className = 'privacy-preferences-footer';
                document.body.appendChild(footer);
            }
            policy = document.createElement('a');
            policy.href = '/privacy.html';
            policy.textContent = text.policy;
            footer.appendChild(policy);
        }
        preferencesButton = document.createElement('button');
        preferencesButton.type = 'button';
        preferencesButton.className = 'cookie-preferences';
        preferencesButton.setAttribute('aria-haspopup', 'dialog');
        preferencesButton.setAttribute('aria-label', text.choices);
        preferencesButton.innerHTML = (language() === 'it' ? 'Cookie' : text.choices) + '<svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 64 64" fill="none"><g stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M34 7c-2 5 0 11 6 13-1 6 4 11 10 10 1 3 4 5 7 5-1 13-11 22-24 23C18 59 6 47 6 33 6 18 18 6 32 7Z" fill="var(--icon-mid)" /><g fill="currentColor" stroke="none"><path d="m18 20 6-2 3 5-5 4-5-2Zm13 16 4-5 6 3-1 6-6 1Zm-14 4 5-2 4 5-3 5-6-2Z" /><circle cx="40" cy="48" r="2.8" /></g></g></svg>';
        preferencesButton.addEventListener('click', function () { showBanner(true); });
        if (policy.parentElement.tagName === 'LI') {
            var item = document.createElement('li');
            item.appendChild(preferencesButton);
            policy.parentElement.after(item);
        } else {
            policy.after(preferencesButton);
        }
    }

    function start() {
        injectStyles();
        addPreferencesButton();

        if (navigator.globalPrivacyControl === true) {
            writeConsent('rejected');
            updateGoogleConsent(false);
            expireAdvertisingCookies();
            return;
        }

        var consent = readConsent();
        if (consent === 'accepted') loadAdvertisingTools();
        else if (consent !== 'rejected') showBanner();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start);
    } else {
        start();
    }
})();

(function(){if(location.hostname!=="kanjidon.com")return;var s=document.createElement("script");s.src="/website-analytics.js?v=20260906-v1";s.defer=true;document.head.appendChild(s);}());
