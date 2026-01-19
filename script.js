const currencies = {
    "USD": { name: "دولار أمريكي", country: "us" },
    "EUR": { name: "يورو", country: "eu" },
    "EGP": { name: "جنيه مصري", country: "eg" },
    "SAR": { name: "ريال سعودي", country: "sa" },
    "AED": { name: "درهم إماراتي", country: "ae" },
    "KWD": { name: "دينار كويتي", country: "kw" },
    "GBP": { name: "جنيه إسترليني", country: "gb" },
    "TRY": { name: "ليرة تركية", country: "tr" },
    "QAR": { name: "ريال قطري", country: "qa" },
    "DZD": { name: "دينار جزائري", country: "dz" },
    "MAD": { name: "درهم مغربي", country: "ma" }
};

const fromSelect = document.getElementById("from-currency");
const toSelect = document.getElementById("to-currency");
const amountInput = document.getElementById("amount");

function init() {
    Object.keys(currencies).forEach(code => {
        let optionText = `${code} - ${currencies[code].name}`;
        fromSelect.add(new Option(optionText, code));
        toSelect.add(new Option(optionText, code));
    });
    fromSelect.value = "USD";
    toSelect.value = "EGP";
    getExchangeRate();
}

function updateUI() {
    document.getElementById("from-flag").src = `https://flagcdn.com/w40/${currencies[fromSelect.value].country}.png`;
    document.getElementById("to-flag").src = `https://flagcdn.com/w40/${currencies[toSelect.value].country}.png`;
    getExchangeRate();
}

async function getExchangeRate() {
    const amount = amountInput.value;
    const valDisplay = document.getElementById("result-value");
    const curDisplay = document.getElementById("result-currency");
    
    if (!amount || amount <= 0) {
        valDisplay.innerText = "0.00";
        curDisplay.innerText = "أدخل مبلغاً";
        return;
    }

    try {
        const response = await fetch(`https://api.exchangerate-api.com/v4/latest/${fromSelect.value}`);
        const data = await response.json();
        const rate = data.rates[toSelect.value];
        const total = (amount * rate).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2});
        
        // عرض الرقم فقط في الخانة الكبيرة واسم العملة تحتها
        valDisplay.innerText = total;
        curDisplay.innerText = currencies[toSelect.value].name;
    } catch (error) {
        valDisplay.innerText = "Error";
    }
}

function swapCurrencies() {
    const temp = fromSelect.value;
    fromSelect.value = toSelect.value;
    toSelect.value = temp;
    updateUI();
}

init();
