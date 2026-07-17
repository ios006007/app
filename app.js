let rates = { USD: 0.14, JPY: 20.3, KRW: 194.7, HKD: 1.09 };

async function init() {
    const input = document.querySelector('#rmbInput');
    
    // 1. 自动获取实时汇率 (0元白嫖接口)
    try {
        const res = await fetch('https://open.er-api.com/v6/latest/CNY');
        const data = await res.json();
        rates = data.rates;
        document.querySelector('#updatedAt').textContent = '刚刚更新';
    } catch(e) {
        document.querySelector('#updatedAt').textContent = '使用本地汇率';
    }

    // 2. 渲染函数
    function update() {
        const amount = Number(input.value) || 0;
        document.querySelectorAll('[data-rate]').forEach(el => {
            const code = el.dataset.rate;
            const val = amount * rates[code];
            el.textContent = val.toFixed(2);
            el.closest('.rate-card').querySelector('.rate-meta').textContent = `1 CNY ≈ ${rates[code].toFixed(3)} ${code}`;
        });
        
        // 动态省钱计算
        const phoneCny = 8599 / rates.HKD;
        document.querySelector('#phoneCny').textContent = '¥' + phoneCny.toFixed(0);
        const saving = Math.round((rates.HKD - 1.06) * 8599 / rates.HKD);
        document.querySelector('#saving').textContent = `可省约 ¥${Math.max(0, saving)}`;
    }

    input.addEventListener('input', update);
    update();
}

init();