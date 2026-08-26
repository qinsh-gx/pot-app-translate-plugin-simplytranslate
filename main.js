// main.js
async function translate(text, from, to, options) {
    // 1. 从options中解构出需要的工具
    const { config, detect, setResult, utils } = options;
    const { http } = utils;
    const { fetch } = http;

    // 2. 构造请求URL和Body
    const url = 'https://api.simplytranslate.ai/translate';
    const body = {
        text: text,
        from: from,
        to: to
    };

    try {
        // 3. 发起POST请求
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body)
        });

        // 4. 解析响应
        const result = await response.json();

        // 5. 检查是否有错误
        if (result.error) {
            // 如果API返回了错误信息，可以在这里处理
            console.error('SimplyTranslate API Error:', result.error);
            // 可以选择抛出错误或返回错误信息
            throw new Error(result.error);
        }

        // 6. 返回翻译结果
        // API返回格式: { "result": "翻译后的文本", ... }
        return result.result;

    } catch (error) {
        // 7. 捕获并处理网络请求等错误
        console.error('Translation failed:', error);
        // 直接返回错误信息，或将其包装后返回
        return `翻译失败: ${error.message}`;
    }
}async function translate(text, from, to, options) {
    const { config, utils } = options;
    const { tauriFetch: fetch } = utils;
    let { requestPath: url } = config;
    let plain_text = text.replaceAll("/", "@@");
    let encode_text = encodeURIComponent(plain_text);
    if (url === undefined || url.length === 0) {
        url = "lingva.pot-app.com"
    }
    if (!url.startsWith("http")) {
        url = `https://${url}`;
    }
    const res = await fetch(`${url}/api/v1/${from}/${to}/${encode_text}`, {
        method: 'GET',
    });

    if (res.ok) {
        let result = res.data;
        const { translation } = result;
        if (translation) {
            return translation.replaceAll("@@", "/");;
        } else {
            throw JSON.stringify(result.trim());
        }
    } else {
        throw `Http Request Error\nHttp Status: ${res.status}\n${JSON.stringify(res.data)}`;
    }
}
