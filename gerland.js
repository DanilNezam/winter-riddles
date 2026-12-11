(function() {
    var riddles = [
        "Колобково-африканский новогодний витамин",
        "Одну нарядили, из другой дома полка",
        "Мерцает огнями большая веранда",
        "В темноте не видно негра, а в НЕМ потерян белый человек",
        "Морковь с картошкой обожает, но ненавидит пуховик",
        "Дед мороз без нее сто пудов дал бы дуба",
        "На балконе круглый год подпирают банки",
        "В шубке, с «папиком», на шпильках молодая дурочка",
        "Обещали снег и вьюгу, в этот раз правдив прогноз",
        "Висит стеклянный, преломляя солнце, порою кажется, что в комнате пожар",
        "Свети, мигай, забудь на ночь про провода",
        "Под елкой в мешке, в детском саде Бавлов, окружён хороводом татарок",
        "Вместо свёклы — редька, не шуба — а халат",
        "Вспышка слева, вспышка справа, красота, хлопок, уют",
        "Здесь спектакль с волками и Бабой Ягой диссонанс разжигают мой внутренний",
        "Посох дед потерял, не колдует теперь. Без НЕГО в новый год будет худо",
        "Конфетти покрывают весь дом. Страдают даже кровать и подушка",
        "Не берет ни стакан, ни бутылка. Ни французское и ни испанское.",
        "За ним первый тост в новогодний момент",
        "Не шест, не кий. Причем тут рюмка на дорогу на подносах?",
        "у кого с собой картон, у кого от ставней створка",
        "Здесь зимой был лед с разметкой, летом — сквозь асфальт росток",
        "Смертоносная стрела — серебряная пулька",
        "Затянула я шнурочки, в сторис вижу огоньки",
        "На горбу тащу на гору, будут скоро грыжи",
        "Облизнул солёный пень",
        "За ночь под окошком вырос белый гроб",
        "В новой модненькой обувке выхожу из сталинки",
        "Теплые, как шанежки",
        "Когда в санях — он этой частью заслоняет города",
        "Чуть вяжет хвостик и сластит корма",
        "Его зимой не надевает дварф",
        "Монолыжа снежный сорт",
        "Если неправильно надеть, то прикрывают пятки",
        "Снаряд мне бросил в голову дружок",
        "В морозы моя дорогая служанка",
        "Зимой короткие, как на ногтях кутикулы"
    ];
    var colors = ['#7FB5D4', '#F5C6A5', '#7BC47F', '#E57373', '#F2C94C', '#B39DDB'];

    var wrapper = document.getElementById('wr-garland-wrapper');
    if (!wrapper) {
        wrapper = document.createElement('div');
        wrapper.id = 'wr-garland-wrapper';
        document.body.appendChild(wrapper);
    }

    var html = '<div style="font-family: Arial, sans-serif; background: #fff; border: 2px solid #D6ECF7; border-radius: 16px; padding: 20px; max-width: 600px; margin: 0 auto; text-align: center;">';
    html += '<div style="font-size: 22px; font-weight: bold; color: #4A90B8; margin-bottom: 15px;">✦ 37 СТИХУЁВ ✦</div>';
    html += '<div id="wr-bulbs" style="margin-bottom: 20px;"></div>';
    html += '<div id="wr-panel" style="background: #F8FCFF; border: 1px dashed #A8D8EA; border-radius: 12px; padding: 15px; min-height: 80px; color: #2C5F7C;">';
    html += '<div id="wr-hint" style="color: #7FB5D4; font-style: italic;">Нажми на лампочку — и здесь появится загадка</div>';
    html += '<div id="wr-content" style="display: none;"></div>';
    html += '</div></div>';
    wrapper.innerHTML = html;

    var bulbsContainer = document.getElementById('wr-bulbs');
    for (var i = 0; i < 37; i++) {
        var color = colors[i % colors.length];
        var bulb = document.createElement('span');
        bulb.style.cssText = 'display: inline-block; width: 24px; height: 24px; margin: 0 4px 8px 4px; border-radius: 50%; background: ' + color + '; cursor: pointer; box-shadow: 0 0 5px ' + color + '; transition: transform 0.2s;';
        bulb.setAttribute('data-index', i);
        bulb.onmouseover = function() { this.style.transform = 'scale(1.2)'; };
        bulb.onmouseout = function() { this.style.transform = 'scale(1)'; };
        bulb.onclick = function() {
            var idx = parseInt(this.getAttribute('data-index'));
            var allBulbs = bulbsContainer.children;
            for (var j = 0; j < allBulbs.length; j++) {
                allBulbs[j].style.boxShadow = '0 0 5px ' + colors[j % colors.length];
                allBulbs[j].style.border = 'none';
            }
            this.style.boxShadow = '0 0 15px ' + colors[idx % colors.length] + ', 0 0 25px ' + colors[idx % colors.length];
            this.style.border = '2px solid #fff';
            
            document.getElementById('wr-hint').style.display = 'none';
            var content = document.getElementById('wr-content');
            content.style.display = 'block';
            content.innerHTML = '<div style="font-size: 12px; color: #7FB5D4; font-weight: bold; margin-bottom: 5px;">Загадка № ' + (idx + 1) + '</div><div style="font-size: 16px; color: #1F4A63;">' + riddles[idx] + '</div>';
        };
        bulbsContainer.appendChild(bulb);
    }
})();