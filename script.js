const url = 'https://api.coingecko.com/api/v3/simple/price?vs_currencies=usd,jpy&ids=bitcoin,ethereum,ripple,cardano,dogecoin&x_cg_demo_api_key=CG-kYsFaYhDupeNrkEvswuRxsw8';

async function fetchData() {
    const container = document.getElementById('container');
    container.innerHTML = '<p>読み込み中...</p>';

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        console.log('API Response:', data);
        let html = '';
        html += '<h2>暗号通貨価格</h2>';
        html += '<p>CoinGecko APIからのリアルタイム価格</p>';
        html += '<table border="1">';
        html += '<thead><tr><th>暗号通貨</th><th>米ドル価格</th><th>日本円価格</th></tr></thead>';
        html += '<tbody>';

        const cryptoNames = {
            'bitcoin': 'ビットコイン',
            'ethereum': 'イーサリアム',
            'ripple': 'リップル',
            'cardano': 'カルダノ',
            'dogecoin': 'ドージコイン'
        };
        
        for (const cryptoId of Object.keys(data)) {
            const prices = data[cryptoId];
            const usdPrice = prices.usd;
            const jpyPrice = prices.jpy;
            const displayName = cryptoNames[cryptoId] || cryptoId.charAt(0).toUpperCase() + cryptoId.slice(1);
            const formattedUsd = '$' + usdPrice.toLocaleString();
            const formattedJpy = '¥' + jpyPrice.toLocaleString();
            html += `<tr><td>${displayName}</td><td>${formattedUsd}</td><td>${formattedJpy}</td></tr>`;
        }

        html += '</tbody>';
        html += '</table>';
        html += '<div class="info-grid">';
        html += '    <div class="info-card">';
        html += '        <div class="info-number">01</div>';
        html += '        <h4>リアルタイム更新</h4>';
        html += '        <p>価格は常に変動しています。ページを更新すると最新の相場を表示します。</p>';
        html += '    </div>';
        html += '    <div class="info-card">';
        html += '        <div class="info-number">02</div>';
        html += '        <h4>複数通貨対応</h4>';
        html += '        <p>米ドル・日本円の両方で価格を確認できます。</p>';
        html += '    </div>';
        html += '    <div class="info-card">';
        html += '        <div class="info-number">03</div>';
        html += '        <h4>CoinGecko API</h4>';
        html += '        <p>信頼性の高い価格情報を提供しています。</p>';
        html += '    </div>';
        html += '</div>';
        html += '<div class="update-badge">LAST UPDATE: ' + new Date().toLocaleString('ja-JP', {hour: '2-digit', minute: '2-digit', second: '2-digit'}) + '</div>';
        container.innerHTML = html;

    } catch (error) {
        console.error('詳細エラー:', error);
        container.innerHTML = '<p>エラー: 暗号通貨データを取得できませんでした。</p><p>詳細はブラウザのコンソールを確認してください。</p>';
    }
}
fetchData();