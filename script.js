let cardHistory = [];

function generateCard() {
    const network = document.getElementById('network').value;
    const amount = document.getElementById('amount').value;

    if (!network) {
        alert('Please select a network');
        return;
    }

    if (!amount || amount === '') {
        alert('Please enter an amount');
        return;
    }

    const numAmount = Number(amount);

    if (numAmount < 10) {
        alert('Amount must be at least ₦10');
        return;
    }

    if (numAmount % 10 !== 0) {
        alert('Amount must be in whole numbers (10, 20, 30, etc.)');
        return;
    }

    const pin = generatePin();

    const card = {
        id: Date.now(),
        network: network,
        amount: numAmount,
        pin: pin,
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        date: new Date().toLocaleDateString('en-US')
    };

    cardHistory.unshift(card);

    displayCard(card);


    addToHistory(card);

    document.getElementById('amount').value = '';
}

function generatePin() {
    let pin = '';
    for (let i = 0; i < 16; i++) {
        pin += Math.floor(Math.random() * 10);
    }
    return pin;
}

function displayCard(card) {
    const cardDisplay = document.getElementById('cardDisplay');
    const displayNetwork = document.getElementById('displayNetwork');
    const displayAmount = document.getElementById('displayAmount');
    const displayPin = document.getElementById('displayPin');
    const displayTime = document.getElementById('displayTime');

    displayNetwork.textContent = card.network;
    displayAmount.textContent = '₦' + card.amount;
    displayPin.textContent = formatPin(card.pin);
    displayTime.textContent = card.date + ' ' + card.time;

    cardDisplay.classList.remove('hidden');
}

function formatPin(pin) {
    return pin.substring(0, 4) + '-' + 
           pin.substring(4, 8) + '-' + 
           pin.substring(8, 12) + '-' + 
           pin.substring(12, 16);
}

function addToHistory(card) {
    const historyList = document.getElementById('historyList');

    const emptyMsg = historyList.querySelector('.empty-msg');
    if (emptyMsg) {
        emptyMsg.remove();
    }

    const historyItem = document.createElement('div');
    historyItem.className = 'history-item';
    historyItem.id = 'card-' + card.id;
    historyItem.innerHTML = `
        <div class="history-info">
            <div class="history-network">${card.network}</div>
            <div class="history-amount">₦${card.amount}</div>
            <div class="history-pin">${formatPin(card.pin)}</div>
            <div class="history-time">${card.date} ${card.time}</div>
        </div>
        <button class="delete-btn" onclick="deleteCard(${card.id})">Delete</button>
    `;

    historyList.insertBefore(historyItem, historyList.firstChild);
}

function deleteCard(cardId) {
    cardHistory = cardHistory.filter(card => card.id !== cardId);

    const cardElement = document.getElementById('card-' + cardId);
    if (cardElement) {
        cardElement.remove();
    }

    if (cardHistory.length === 0) {
        const historyList = document.getElementById('historyList');
        historyList.innerHTML = '<p class="empty-msg">No cards generated yet.</p>';
    }
}

function clearAllHistory() {
    if (cardHistory.length === 0) {
        alert('No cards to clear');
        return;
    }

    if (confirm('Are you sure you want to clear all history? This cannot be undone.')) {
        cardHistory = [];
        const historyList = document.getElementById('historyList');
        historyList.innerHTML = '<p class="empty-msg">No cards generated yet.</p>';
    }
}

window.addEventListener('load', function() {
    alert('Note: This is not a real recharge card. It is for educational purposes only.');
});
