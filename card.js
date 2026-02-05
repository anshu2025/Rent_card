 let balance = 0;

    // Load balance from localStorage
    function loadBalance() {
      const storedBalance = localStorage.getItem("balance");
      balance = storedBalance ? parseFloat(storedBalance) : 0;
      updateBalanceDisplay();
    }

    function saveBalance() {
      localStorage.setItem("balance", balance.toString());
    }

    function updateBalanceDisplay() {
      document.getElementById("balance").textContent = `Balance: ₹${balance}`;
    }

    function increaseBalance() {
      balance += 25;
      saveBalance();
      updateBalanceDisplay();
      document.getElementById("message").textContent = "";
    }

    function showThankYou() {
      document.getElementById("message").textContent = "Thank you!";
    }

    function handlePaymentAndMessage() {
      const paymentValue = parseFloat(document.getElementById("payment").value);
      const dateValue = document.getElementById("currentDate").textContent;

      if (isNaN(paymentValue) || paymentValue <= 0) {
        document.getElementById("message").textContent = "Enter a valid payment amount.";
        return;
      }

      if (paymentValue > balance) {
        document.getElementById("message").textContent = "Insufficient balance.";
        return;
      }

      balance -= paymentValue;
      saveBalance();
      updateBalanceDisplay();

      const message = `Payment of ₹${paymentValue} made on ${dateValue}. Remaining balance: ₹${balance}`;
      document.getElementById("message").textContent = message;
      document.getElementById("payment").value = "";

      const confirmSend = confirm("Do you want to send this message via WhatsApp?");
      if (confirmSend) {
        const phoneNumber = "917678827237";
        const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        window.open(whatsappURL, "_blank");
      }
    }

    function setCurrentDate() {
      const today = new Date();
      const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
      const formattedDate = today.toLocaleDateString('en-IN', options);
      document.getElementById("currentDate").textContent = formattedDate;
    }

    // Initialize on page load
    setCurrentDate();
    loadBalance();